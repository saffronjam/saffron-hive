import { afterEach, expect, it, vi } from "bun:test";
import { Client, subscriptionExchange } from "@urql/svelte";
import { flushSync, mount, unmount } from "svelte";
import LightControls from "$lib/components/light-controls.svelte";
import FloorplanEditor, { emptySelection } from "$lib/components/floorplan/floorplan-editor.svelte";
import LightEffectControls from "$lib/components/light-effect-controls.svelte";
import { compatibleEffects } from "$lib/effect-controls";
import { CapabilityCategory, EffectKind, type Device } from "$lib/gql/graphql";
import { defaultPattern } from "$lib/pattern";
import { effectsStore } from "$lib/stores/effects.svelte";
import { createMockClient } from "../helpers/mock-client";

const bulb: Device = {
  id: "bulb",
  friendlyName: "Desk",
  revision: 1,
  source: "lifx",
  type: "light",
  roles: {},
  available: true,
  disabled: false,
  detached: false,
  seen: true,
  attributes: [],
  capabilities: [
    {
      name: "color",
      category: CapabilityCategory.State,
      type: "color",
      canSet: true,
      canGet: true,
      reportsValue: true,
    },
  ],
};

afterEach(() => {
  effectsStore.stop();
  effectsStore.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("starts a colour drag immediately and commits the latest colour on release", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 320, 320),
  );
  const target = document.createElement("div");
  const oncommand = vi.fn();
  const instance = mount(LightControls, {
    target,
    props: { device: bulb, lightState: { on: false }, oncommand },
  });
  try {
    flushSync();
    expect(target.textContent).not.toContain("Effects");
    const wheel = target.querySelector("canvas")!;
    wheel.dispatchEvent(new MouseEvent("mousedown", { clientX: 320, clientY: 160, bubbles: true }));
    expect(oncommand).toHaveBeenCalledTimes(1);
    expect(oncommand.mock.calls[0][0]).toMatchObject({ on: true, color: { r: 255, g: 0, b: 0 } });
    window.dispatchEvent(new MouseEvent("mousemove", { clientX: 160, clientY: 80 }));
    window.dispatchEvent(new MouseEvent("mousemove", { clientX: 0, clientY: 160 }));
    expect(oncommand).toHaveBeenCalledTimes(1);
    window.dispatchEvent(new MouseEvent("mouseup"));
    expect(oncommand).toHaveBeenCalledTimes(2);
    expect(oncommand.mock.calls[1][0]).toMatchObject({ on: true, color: { r: 0, g: 255, b: 255 } });
  } finally {
    await unmount(instance);
  }
});

it("offers effects for enabled room lights that can run them, including native clips", async () => {
  const mock = createMockClient();
  const timeline = {
    id: "scroll",
    name: "Scroll",
    kind: EffectKind.Timeline,
    requiredCapabilities: ["color"],
    tracks: [{ clips: [{ config: { nativeEffect: { name: "MOVE" } } }] }],
  };
  mock.queueResult({
    data: {
      effects: [
        { id: "lake", name: "Lake", kind: EffectKind.Pattern, pattern: defaultPattern() },
        timeline,
        { ...timeline, id: "empty", tracks: [] },
        { ...timeline, id: "white", requiredCapabilities: ["color_temp"] },
      ],
    },
  });
  mock.queueResult({
    data: {
      nativeEffectOptions: [{ name: "MOVE", displayName: "Move", eligibleDeviceIds: ["strip"] }],
    },
  });
  await effectsStore.start(mock.client);
  const strip = { ...bulb, id: "strip" };
  const names = (...devices: Device[]) => compatibleEffects(devices).map((e) => e.name);
  expect(names(bulb)).toEqual(["Lake"]);
  expect(names(bulb, { ...strip, disabled: true })).toEqual(["Lake"]);
  expect(names({ ...strip, detached: true })).toEqual([]);
  expect(names(bulb, strip)).toEqual(["Lake", "Scroll", "Move"]);
});

it("keeps effect choices usable and preserves the latest click while a reply is pending", async () => {
  const target = document.createElement("div");
  let reportPlayback: (effectId: string) => void;
  const client = new Client({
    url: "http://localhost/graphql",
    exchanges: [
      subscriptionExchange({
        forwardSubscription: () => ({
          subscribe(sink) {
            reportPlayback = (effectId) => sink.next({ data: { effectPlayback: { effectId } } });
            return { unsubscribe: vi.fn() };
          },
        }),
      }),
    ],
  });
  const requests: { id: string; finish: () => void }[] = [];
  const mutation = (_query: unknown, { effectId }: { effectId: string }) => ({
    toPromise: () =>
      new Promise((resolve) => {
        requests.push({
          id: effectId,
          finish: () => resolve({ data: { runEffect: { id: effectId } } }),
        });
      }),
  });
  const instance = mount(LightEffectControls, {
    target,
    context: new Map([["$$_urql", Object.assign(client, { mutation })]]),
    props: {
      target: { type: "device", id: bulb.id },
      effects: ["Sunset", "Lake"].map((id) => ({
        id,
        name: id,
        kind: EffectKind.Pattern,
        loop: false,
        requiredCapabilities: [],
      })),
    },
  });
  try {
    flushSync();
    await vi.waitFor(() => expect(reportPlayback).toBeDefined());
    const [sunset, lake] = target.querySelectorAll("button");
    sunset.click();
    flushSync();
    expect(sunset.getAttribute("aria-pressed")).toBe("true");
    expect(lake.disabled).toBe(false);
    lake.click();
    flushSync();
    expect(requests.map((request) => request.id)).toEqual(["Sunset", "Lake"]);
    reportPlayback!("Sunset");
    requests[0].finish();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    expect(sunset.disabled).toBe(false);
    expect(lake.getAttribute("aria-pressed")).toBe("true");
    reportPlayback!("Lake");
    requests[1].finish();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    expect(lake.getAttribute("aria-pressed")).toBe("true");
  } finally {
    for (const request of requests) request.finish();
    await unmount(instance);
  }
});

it("opens a single map picker with controls for the selected device or group", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const mock = createMockClient();
  mock.queueResult({
    data: {
      effects: [{ id: "lake", name: "Lake", kind: EffectKind.Pattern, pattern: defaultPattern() }],
    },
  });
  mock.queueResult({ data: { nativeEffectOptions: [] } });
  await effectsStore.start(mock.client);
  const strip = {
    ...bulb,
    id: "strip",
    friendlyName: "Strip",
    capabilities: [
      ...bulb.capabilities,
      { ...bulb.capabilities[0], name: "multizone", valueMax: 24 },
    ],
  };
  const host = document.createElement("div");
  document.body.appendChild(host);
  const instance = mount(FloorplanEditor, {
    target: host,
    context: new Map([["$$_urql", mock.client]]),
    props: {
      live: true,
      graph: { vertices: [], walls: [] },
      faces: [],
      tool: "select",
      selection: emptySelection,
      onselectionchange: vi.fn(),
      onpreview: vi.fn(),
      oncommit: vi.fn(),
      onsnapshot: vi.fn(),
      placements: [
        { kind: "device", device: strip, x: 1, y: 1 },
        {
          kind: "group",
          group: { id: "lamps", name: "Lamps" },
          devices: [bulb, { ...bulb, id: "second" }],
          x: 3,
          y: 1,
        },
      ],
    },
  });
  const tabs = () =>
    [
      ...document.querySelectorAll("[data-popover-content][data-state=open] [role=group] button"),
    ].map((b) => b.textContent?.trim());
  try {
    const svg = host.querySelector("svg")!;
    for (const key of ["width", "height"])
      Object.defineProperty(svg, key, { value: { baseVal: { value: 500 } } });
    flushSync();
    const [device, group] = host.querySelectorAll<HTMLButtonElement>(
      "[data-plan-hit=marker] button",
    );
    device.click();
    flushSync();
    expect(tabs()).toEqual(["Solid", "Zones", "Effects"]);
    group.click();
    flushSync();
    expect(device.getAttribute("aria-expanded")).toBe("false");
    expect(group.getAttribute("aria-expanded")).toBe("true");
    expect(tabs()).toEqual(["Solid", "Effects"]);
    group.click();
    flushSync();
    await new Promise((resolve) => setTimeout(resolve, 40));
    expect(tabs()).toHaveLength(0);
    expect(mock.mutations).toHaveLength(0);
  } finally {
    await unmount(instance);
    host.remove();
  }
});
