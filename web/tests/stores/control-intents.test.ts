import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { ControlIntents } from "$lib/stores/control-intents.svelte";
import type { Device } from "$lib/stores/devices";

function light(id: string, on: boolean, brightness = 100): Device {
  return {
    revision: 1,
    id,
    name: id,
    friendlyName: id,
    source: "zigbee2mqtt",
    type: "light",
    available: true,
    disabled: false,
    detached: false,
    seen: true,
    capabilities: [],
    attributes: [],
    roles: { controlledLoad: null, contact: null },
    state: { on, brightness },
  };
}

const accepted = async () => ({ data: { setTargetState: "op-1" } });
let power: ControlIntents;
let refresh: ReturnType<typeof vi.fn<() => Promise<boolean>>>;

beforeEach(() => {
  vi.useFakeTimers();
  power = new ControlIntents();
  refresh = vi.fn(async () => true);
});

afterEach(() => {
  power.clear();
  vi.useRealTimers();
});

describe("optimistic power intent", () => {
  it("holds a whole batch off through partial reports without changing confirmed state", async () => {
    const a = light("a", true, 40);
    const b = light("b", true, 220);
    power.reconcile({ a, b });
    await power.toggle([a, b], false, accepted, refresh);
    expect(power.devices([a, b]).map((d) => d.state?.on)).toEqual([false, false]);
    expect(a.state?.on).toBe(true);
    const aOff = light("a", false, 40);
    power.reconcile({ a: aOff, b });
    expect(power.devices([aOff, b]).map((d) => d.state?.on)).toEqual([false, false]);
    expect(power.has([a, b])).toBe(true);
    power.reconcile({ a: aOff, b: light("b", false, 220) });
    expect(power.has([a, b])).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("holds remembered brightness on all members until all on reports arrive", async () => {
    const a = light("a", false, 40);
    const b = light("b", false, 220);
    power.reconcile({ a, b });
    await power.toggle([a, b], true, accepted, refresh);
    const aOn = light("a", true, 80);
    power.reconcile({ a: aOn, b });
    expect(power.devices([aOn, b]).map((d) => d.state)).toEqual([
      { on: true, brightness: 40 },
      { on: true, brightness: 220 },
    ]);
    expect(power.has([a, b])).toBe(true);
    power.reconcile({ a: aOn, b: light("b", true, 220) });
    expect(power.has([a, b])).toBe(false);
    expect(power.device(aOn).state?.brightness).toBe(80);
  });

  it.each(["graphql", "rejected", "network"])(
    "restores live state after a %s failure",
    async (failure) => {
      const a = light("a", true);
      power.reconcile({ a });
      await power.toggle(
        [a],
        false,
        async () => {
          if (failure === "network") throw new Error("Disconnected");
          if (failure === "graphql") return { error: new Error("Rejected") };
          return { data: { setTargetState: "" } };
        },
        refresh,
      );
      expect(power.device(a)).toBe(a);
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it("reconciles to actual device state after a missing confirmation times out", async () => {
    const a = light("a", true);
    power.reconcile({ a });
    await power.toggle([a], false, accepted, refresh);
    await vi.advanceTimersByTimeAsync(9_999);
    expect(power.device(a).state?.on).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(refresh).toHaveBeenCalledOnce();
    expect(power.device(a)).toBe(a);
  });

  it("keeps a successful bulk off visible past the timeout until a fresh snapshot arrives", async () => {
    const a = light("a", true);
    const b = light("b", true);
    power.reconcile({ a, b });
    let finishRefresh!: (value: boolean) => void;
    refresh.mockImplementation(
      () =>
        new Promise((resolve) => {
          finishRefresh = resolve;
        }),
    );
    await power.toggle([a, b], false, accepted, refresh);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(power.devices([a, b]).map((d) => d.state?.on)).toEqual([false, false]);
    expect(power.has([a, b])).toBe(true);
    const confirmed = { a: light("a", false), b: light("b", false) };
    power.reconcile(confirmed);
    finishRefresh(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(power.has([a, b])).toBe(false);
    expect(power.devices(Object.values(confirmed)).map((d) => d.state?.on)).toEqual([false, false]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each([false, new Error("Offline")])(
    "retains pending feedback when refresh fails: %s",
    async (failure) => {
      const a = light("a", true);
      power.reconcile({ a });
      refresh.mockImplementationOnce(async () => {
        if (failure instanceof Error) throw failure;
        return failure;
      });
      await power.toggle([a], false, accepted, refresh);
      await vi.advanceTimersByTimeAsync(10_000);
      expect(power.device(a).state?.on).toBe(false);
      expect(power.has([a])).toBe(true);
      refresh.mockImplementationOnce(async () => {
        power.reconcile({ a: light("a", false) });
        return true;
      });
      await vi.advanceTimersByTimeAsync(3_000);
      expect(power.has([a])).toBe(false);
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it("starts the confirmation deadline after command acceptance", async () => {
    const a = light("a", true);
    power.reconcile({ a });
    let accept!: (value: { data: { setTargetState: string } }) => void;
    const command = power.toggle(
      [a],
      false,
      () =>
        new Promise((resolve) => {
          accept = resolve;
        }),
      refresh,
    );
    await vi.advanceTimersByTimeAsync(15_000);
    expect(power.device(a).state?.on).toBe(false);
    expect(refresh).not.toHaveBeenCalled();
    accept({ data: { setTargetState: "op-1" } });
    await command;
    await vi.advanceTimersByTimeAsync(10_000);
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("does not release a newer command when an older timeout refresh completes", async () => {
    const a = light("a", true);
    power.reconcile({ a });
    let finishRefresh!: (value: boolean) => void;
    refresh.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finishRefresh = resolve;
        }),
    );
    await power.toggle([a], false, accepted, refresh);
    await vi.advanceTimersByTimeAsync(10_000);
    await power.toggle([a], true, accepted, refresh);
    finishRefresh(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(power.has([a])).toBe(true);
    expect(power.device(a).state?.on).toBe(true);
  });

  it("does not restart reconciliation after session teardown", async () => {
    const a = light("a", true);
    power.reconcile({ a });
    let finishRefresh!: (value: boolean) => void;
    refresh.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finishRefresh = resolve;
        }),
    );
    await power.toggle([a], false, accepted, refresh);
    await vi.advanceTimersByTimeAsync(10_000);
    power.clear();
    finishRefresh(false);
    await vi.advanceTimersByTimeAsync(0);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps the latest toggle through an older rejection and stale opposite echo", async () => {
    const a = light("a", true);
    power.reconcile({ a });
    let rejectFirst!: (reason: Error) => void;
    const first = power.toggle(
      [a],
      false,
      () =>
        new Promise((_resolve, reject) => {
          rejectFirst = reject;
        }),
      refresh,
    );
    await power.toggle([a], true, accepted, refresh);
    expect(power.has([a])).toBe(true);
    rejectFirst(new Error("Older request failed"));
    await first;
    const off = light("a", false);
    power.reconcile({ a: off });
    expect(power.device(off).state?.on).toBe(true);
    power.reconcile({ a: light("a", true) });
    expect(power.has([a])).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("lets a member's new intent take precedence over a bulk toggle", async () => {
    const a = light("a", true);
    const b = light("b", true);
    power.reconcile({ a, b });
    await power.toggle([a, b], false, accepted, refresh);
    await power.toggle([a], true, accepted, refresh);
    power.reconcile({ a: light("a", false), b: light("b", false) });
    expect(power.device(a).state?.on).toBe(true);
    expect(power.has([b])).toBe(false);
    power.reconcile({ a: light("a", true), b: light("b", false) });
    expect(power.has([a, b])).toBe(false);
  });

  it("drops intent for removed or disabled members and clears timers on session teardown", async () => {
    const a = light("a", true);
    const b = light("b", true);
    power.reconcile({ a, b });
    await power.toggle([a, b], false, accepted, refresh);
    power.reconcile({ a: { ...a, disabled: true } });
    expect(power.has([a, b])).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
    power.reconcile({ a });
    await power.toggle([a], false, accepted, refresh);
    power.reconcile({});
    expect(power.has([a])).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("pending brightness", () => {
  it("holds the requested brightness through partial and older reports", async () => {
    const a = light("a", true, 40);
    const b = light("b", true, 80);
    power.reconcile({ a, b });
    await power.brightness([a, b], 200, accepted, refresh);
    expect(power.has([a, b], "power")).toBe(false);
    expect(power.has([a, b], "brightness")).toBe(true);
    expect(a.state?.brightness).toBe(40);
    power.reconcile({ a: light("a", true, 200), b: light("b", true, 140) });
    expect(power.devices([a, b]).map((d) => d.state?.brightness)).toEqual([200, 200]);
    power.reconcile({ a: light("a", true, 200), b: light("b", true, 200) });
    expect(power.has([a, b])).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("fetches missed confirmation without releasing brightness to the cached value", async () => {
    const a = light("a", true, 40);
    power.reconcile({ a });
    let finish!: (fresh: boolean) => void;
    refresh.mockImplementation(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    await power.brightness([a], 200, accepted, refresh);
    await vi.advanceTimersByTimeAsync(12_000);
    expect(refresh).toHaveBeenCalledOnce();
    expect(power.device(a).state?.brightness).toBe(200);
    const confirmed = light("a", true, 200);
    power.reconcile({ a: confirmed });
    finish(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(power.has([a])).toBe(false);
    expect(power.device(confirmed).state?.brightness).toBe(200);
  });

  it("keeps a newer drag through an older response and an earlier brightness report", async () => {
    const a = light("a", true, 40);
    power.reconcile({ a });
    let reject!: (reason: Error) => void;
    const first = power.brightness(
      [a],
      100,
      () =>
        new Promise((_resolve, fail) => {
          reject = fail;
        }),
      refresh,
    );
    await power.brightness([a], 200, accepted, refresh);
    reject(new Error("Earlier request failed"));
    await first;
    power.reconcile({ a: light("a", true, 100) });
    expect(power.device(a).state?.brightness).toBe(200);
    power.reconcile({ a: light("a", true, 200) });
    expect(power.has([a])).toBe(false);
  });

  it("does not clear newer brightness when an older refresh finishes", async () => {
    const a = light("a", true, 40);
    power.reconcile({ a });
    let finish!: (fresh: boolean) => void;
    refresh.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    await power.brightness([a], 100, accepted, refresh);
    await vi.advanceTimersByTimeAsync(10_000);
    await power.brightness([a], 200, accepted, refresh);
    power.reconcile({ a: light("a", true, 100) });
    finish(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(power.has([a])).toBe(true);
    expect(power.device(a).state?.brightness).toBe(200);
  });

  it("lets a power toggle supersede a drag without losing its remembered brightness", async () => {
    const a = light("a", true, 40);
    power.reconcile({ a });
    await power.brightness([a], 200, accepted, refresh);
    await power.toggle([a], false, accepted, refresh);
    power.reconcile({ a: light("a", true, 200) });
    expect(power.device(a).state).toEqual({ on: false, brightness: 200 });
    power.reconcile({ a: light("a", false, 200) });
    expect(power.has([a])).toBe(false);
  });

  it("retries a failed snapshot and accepts an authoritative mismatch", async () => {
    const a = light("a", true, 40);
    power.reconcile({ a });
    refresh.mockResolvedValueOnce(false);
    await power.brightness([a], 200, accepted, refresh);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(power.device(a).state?.brightness).toBe(200);
    const actual = light("a", true, 190);
    refresh.mockImplementationOnce(async () => {
      power.reconcile({ a: actual });
      return true;
    });
    await vi.advanceTimersByTimeAsync(3_000);
    expect(power.device(actual).state?.brightness).toBe(190);
    expect(power.has([a])).toBe(false);
  });
});

describe("optimistic strip colors", () => {
  const teal = { hue: 180, saturation: 0.8, brightness: 1, kelvin: 3500 };
  const pink = { ...teal, hue: 320, brightness: 0.5 };
  const strip = light("strip", false);
  const old = { ...strip, state: { on: true, zones: [pink, teal] } };
  it("shows a preset immediately and ignores late reports until its colors are confirmed", async () => {
    power.reconcile({ strip });
    const result = power.zones(strip, [teal, pink], false, accepted, refresh);
    expect(power.device(strip).state).toEqual({ on: true, brightness: 254, zones: [teal, pink] });
    expect(strip.state?.zones).toBeUndefined();
    await result;
    power.reconcile({ strip: old });
    expect(power.device(old).state?.zones).toEqual([teal, pink]);
    power.reconcile({
      strip: { ...strip, state: { on: true, zones: [{ ...teal, hue: 180.003 }, pink] } },
    });
    expect(power.has([strip])).toBe(false);
  });
  it("restores confirmed colors on rejection and follows moving patterns from the first report", async () => {
    power.reconcile({ strip: old });
    await power.zones(
      old,
      [teal, pink],
      false,
      async () => ({ error: new Error("rejected") }),
      refresh,
    );
    expect(power.device(old)).toBe(old);
    await power.zones(
      old,
      [teal, pink],
      true,
      async () => ({ data: { runEffect: { id: "flow" } } }),
      refresh,
    );
    expect(power.device(old).state?.zones).toEqual([teal, pink]);
    const next = { ...strip, state: { on: true, zones: [pink, pink] } };
    power.reconcile({ strip: next });
    expect(power.device(next)).toBe(next);
  });
});
