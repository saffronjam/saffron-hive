import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { flushSync, mount, tick, unmount } from "svelte";
import { CapabilityCategory, EffectKind, type Device } from "$lib/gql/graphql";
import { defaultPattern } from "$lib/pattern";
import { effectsStore } from "$lib/stores/effects.svelte";
import SceneLightControls from "$lib/components/scene-light-controls.svelte";
import SceneEditor from "$lib/components/scene-editor.svelte";
import VibeSourcePicker from "$lib/components/vibe-source-picker.svelte";
import { createMockClient } from "../helpers/mock-client";
import type { EditorState, SceneLightOverride, ScenePreview } from "$lib/scene-editable";

let instance: ReturnType<typeof mount> | null = null;
let host: HTMLDivElement;

const preview: ScenePreview = {
  width: 1,
  height: 1,
  pixels: [{ r: 120, g: 80, b: 200 }],
  swatches: [{ x: 0.5, y: 0.5, color: { r: 120, g: 80, b: 200 } }],
};

const editor: EditorState = {
  targets: [],
  dynamicSource: {
    domain: "full_color",
    sourceKind: "preset",
    presetId: "night-sky",
    guidedSelectedIds: [],
    seed: "19",
    brightness: 0.8,
    movement: 0.4,
    cycleSeconds: 720,
    gridWidth: 1,
    gridHeight: 1,
    samples: [{ lightness: 0.6, chroma: 0.2, hue: 280 }],
  },
  overrides: new Map(),
  excludedDeviceIds: new Set(),
  supportingStates: new Map(),
};

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(async () => {
  if (instance) await unmount(instance);
  instance = null;
  host.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("scene light controls", () => {
  function renderLight(capabilities: string[], override?: SceneLightOverride) {
    const mock = createMockClient();
    const onchange = vi.fn();
    const device: Device = {
      id: "lamp",
      type: "light",
      friendlyName: "Lamp",
      revision: 1,
      source: "lifx",
      roles: {},
      available: true,
      disabled: false,
      detached: false,
      seen: true,
      attributes: [],
      capabilities: capabilities.map((name) => ({
        name,
        category: CapabilityCategory.State,
        type: "numeric",
        canSet: true,
        canGet: true,
        reportsValue: true,
        valueMax: name === "multizone" ? 24 : undefined,
      })),
    };
    instance = mount(SceneLightControls, {
      target: host,
      props: {
        device,
        override,
        live: false,
        onchange,
        defaultBrightness: async () => 200,
      },
      context: new Map([["$$_urql", mock.client]]),
    });
    flushSync();
    return { mock, onchange };
  }

  it("shows inherited power as On and switches it Off with one click", () => {
    const { onchange } = renderLight(["on_off"]);
    const power = host.querySelector<HTMLButtonElement>('[role="switch"]');
    expect(power?.getAttribute("aria-checked")).toBe("true");
    expect(host.querySelector('[aria-label="Off"], [aria-label="On"]')).toBeNull();
    expect(host.querySelector('[aria-label="Adjust Lamp"]')).toBeNull();
    expect(host.querySelector('[aria-label="Choose effect for Lamp"]')).toBeNull();
    expect(onchange).not.toHaveBeenCalled();
    power!.click();
    expect(onchange).toHaveBeenCalledWith({
      kind: "state",
      deviceId: "lamp",
      state: { on: false },
    });
  });

  it("defaults a temperature-only light to On and keeps its temperature when switching Off", () => {
    const { onchange } = renderLight(["on_off", "color_temp"], {
      kind: "state",
      deviceId: "lamp",
      state: { on: null, colorTemp: 370 },
    });
    const power = host.querySelector<HTMLButtonElement>('[role="switch"]');
    expect(power?.getAttribute("aria-checked")).toBe("true");
    power!.click();
    expect(onchange).toHaveBeenLastCalledWith({
      kind: "state",
      deviceId: "lamp",
      state: { on: false, colorTemp: 370 },
    });
  });

  it("scales the swatch by scene brightness without darkening the picker color", () => {
    const { onchange } = renderLight(["on_off", "color", "brightness"], {
      kind: "state",
      deviceId: "lamp",
      state: { on: true, brightness: 127, color: { r: 255, g: 140, b: 44 } },
    });
    const swatch = host.querySelector<HTMLElement>('[aria-label="Adjust Lamp"] span')!;
    expect(swatch.style.background).toBe("rgb(128, 70, 22)");
    host.querySelector<HTMLButtonElement>('[role="switch"]')!.click();
    expect(onchange.mock.lastCall![0].state.color).toMatchObject({ r: 255, g: 140, b: 44 });
  });

  it("dims a warm white swatch even when the light has no power control", () => {
    renderLight(["color_temp", "brightness"], {
      kind: "state",
      deviceId: "lamp",
      state: { brightness: 127, colorTemp: 500 },
    });
    expect(host.querySelector('[role="switch"]')).toBeNull();
    const swatch = host.querySelector<HTMLElement>('[aria-label="Adjust Lamp"] span')!;
    expect(swatch.style.background).toBe("rgb(128, 69, 7)");
  });

  it("clears the appearance without changing scene power or removing the light", () => {
    const { onchange } = renderLight(["on_off", "color_temp", "brightness"], {
      kind: "state",
      deviceId: "lamp",
      state: { on: false, brightness: 128, colorTemp: 370 },
    });
    host.querySelector<HTMLButtonElement>('[aria-label="Adjust Lamp"]')!.click();
    flushSync();
    const picker = document.querySelector("[data-popover-content]")!;
    expect(picker.textContent).not.toContain("Power");
    const clear = Array.from(picker.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Clear",
    );
    clear!.click();
    expect(onchange).toHaveBeenLastCalledWith({
      kind: "state",
      deviceId: "lamp",
      state: { on: false },
    });
  });

  it("opens the color picker directly from the scene swatch", () => {
    const { onchange } = renderLight(["on_off", "color"], {
      kind: "state",
      deviceId: "lamp",
      state: { on: true, color: { r: 255, g: 136, b: 0 } },
    });
    const trigger = host.querySelector<HTMLButtonElement>('[aria-label="Adjust Lamp"]')!;
    expect(trigger.querySelector("svg")).toBeNull();
    const swatch = trigger.querySelector("span")!;
    expect(swatch.style.background).toContain("rgb(255, 136, 0)");
    swatch.click();
    flushSync();
    expect(document.querySelector("[data-popover-content] canvas")).not.toBeNull();
    expect(onchange).not.toHaveBeenCalled();
  });

  it("offers a compatible effect alone on a switch-only light", async () => {
    const mock = createMockClient();
    mock.queueResult({ data: { effects: [] } });
    mock.queueResult({
      data: {
        nativeEffectOptions: [{ name: "blink", displayName: "Blink", eligibleDeviceIds: ["lamp"] }],
      },
    });
    await effectsStore.start(mock.client);
    try {
      const { onchange } = renderLight(["on_off"], {
        kind: "state",
        deviceId: "lamp",
        state: { on: false },
      });
      expect(host.querySelector('[role="switch"]')?.getAttribute("aria-checked")).toBe("false");
      expect(host.querySelector('[aria-label="Adjust Lamp"]')).toBeNull();
      host.querySelector<HTMLButtonElement>('[aria-label="Choose effect for Lamp"]')!.click();
      flushSync();
      const picker = document.querySelector("[data-popover-content]")!;
      expect(picker.querySelector("canvas")).toBeNull();
      picker.querySelector<HTMLButtonElement>('[aria-label="Blink"]')!.click();
      expect(onchange).toHaveBeenCalledWith({
        kind: "native_effect",
        deviceId: "lamp",
        nativeEffectName: "blink",
        state: { on: false },
      });
    } finally {
      effectsStore.stop();
      effectsStore.clear();
    }
  });

  it("can turn off a selected effect without losing it", () => {
    const { onchange } = renderLight(["on_off"], {
      kind: "native_effect",
      deviceId: "lamp",
      nativeEffectName: "blink",
    });
    const power = host.querySelector<HTMLButtonElement>('[role="switch"]');
    expect(power?.getAttribute("aria-checked")).toBe("true");
    power!.click();
    expect(onchange).toHaveBeenLastCalledWith({
      kind: "native_effect",
      deviceId: "lamp",
      nativeEffectName: "blink",
      state: { on: false },
    });
  });

  it("edits zones and effects inside the picker without sending any live commands", async () => {
    effectsStore.upsert({
      id: "lake",
      name: "Lake",
      revision: 1,
      source: "hive",
      kind: EffectKind.Pattern,
      pattern: defaultPattern(),
      loop: false,
      durationMs: 0,
      requiredCapabilities: [],
      tracks: [],
    });
    try {
      const { mock, onchange } = renderLight(["on_off", "color", "brightness", "multizone"], {
        kind: "state",
        deviceId: "lamp",
        state: { on: false, brightness: 112 },
      });
      host.querySelector<HTMLButtonElement>('[aria-label="Adjust Lamp"]')!.click();
      flushSync();
      const picker = document.querySelector("[data-popover-content]")!;
      const buttons = Array.from(
        picker.querySelectorAll<HTMLButtonElement>('[role="group"] button'),
      );
      expect(buttons.map((b) => b.textContent?.trim())).toEqual(["Solid", "Zones", "Effects"]);
      buttons[1].click();
      flushSync();
      expect(onchange).not.toHaveBeenCalled();
      expect(picker.textContent).toContain("24 zones");
      picker.querySelector<HTMLButtonElement>('[aria-label="Ocean"]')!.click();
      const { state } = onchange.mock.calls[0][0];
      expect(state.on).toBe(false);
      expect(state.zones).toHaveLength(24);
      expect(state.brightness).toBeUndefined();
      buttons[2].click();
      flushSync();
      picker.querySelector<HTMLButtonElement>('[aria-label="Lake"]')!.click();
      expect(onchange).toHaveBeenLastCalledWith({
        kind: "effect",
        deviceId: "lamp",
        effectId: "lake",
        state: { on: false },
      });
      expect(mock.mutations).toHaveLength(0);
    } finally {
      effectsStore.clear();
    }
  });
});

describe("SceneEditor", () => {
  it("does not emit an edit while mounting a saved Vibe", async () => {
    const mock = createMockClient();
    const onchange = vi.fn();
    instance = mount(SceneEditor, {
      target: host,
      props: { editor, preview, devices: [], groups: [], rooms: [], onchange },
      context: new Map([["$$_urql", mock.client]]),
    });

    flushSync();
    await tick();
    expect(host.textContent).toContain("Night Sky");
    expect(onchange).not.toHaveBeenCalled();
    expect(host.textContent).not.toContain("Fallback");
    expect(host.textContent).not.toContain("Used by lights without an override");
  });

  it("shows the linked pattern and lets the user clear it without editing the effect", async () => {
    const mock = createMockClient();
    const onchange = vi.fn();
    effectsStore.upsert({
      id: "sunset",
      name: "Sunset",
      revision: 1,
      source: "hive",
      kind: EffectKind.Pattern,
      pattern: defaultPattern(),
      loop: false,
      durationMs: 0,
      requiredCapabilities: [],
      tracks: [],
    });
    try {
      instance = mount(SceneEditor, {
        target: host,
        props: {
          editor: { ...editor, dynamicSource: null, patternId: "sunset" },
          preview,
          devices: [],
          groups: [],
          rooms: [],
          onchange,
        },
        context: new Map([["$$_urql", mock.client]]),
      });
      flushSync();
      const trigger = host.querySelector<HTMLElement>('[aria-label="Pattern"]')!;
      expect(trigger.textContent?.trim()).toBe("Sunset");
      expect(onchange).not.toHaveBeenCalled();
      trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await tick();
      const clear = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]')).find(
        (item) => item.textContent?.trim() === "No pattern",
      );
      expect(clear).toBeDefined();
      clear!.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerType: "mouse" }));
      await tick();
      expect(onchange).toHaveBeenCalledWith(expect.objectContaining({ patternId: null }));
      expect(effectsStore.byId.get("sunset")?.name).toBe("Sunset");
    } finally {
      effectsStore.clear();
    }
  });

  function renderSources(
    dynamicSource: EditorState["dynamicSource"],
    excludedDeviceIds = new Set<string>(),
    mock = createMockClient(),
  ) {
    const onchange = vi.fn();
    const devices: Device[] = ["Cloud", "Fan"].map((id) => ({
      id,
      friendlyName: id,
      type: id === "Cloud" ? "light" : "plug",
      revision: 1,
      source: "zigbee2mqtt",
      roles: {},
      available: true,
      disabled: false,
      detached: false,
      seen: true,
      attributes: [],
      capabilities: [
        {
          name: "on_off",
          category: CapabilityCategory.State,
          type: "binary",
          canSet: true,
          canGet: true,
          reportsValue: true,
        },
      ],
      state: { on: true },
    }));
    instance = mount(SceneEditor, {
      target: host,
      props: {
        editor: {
          ...editor,
          dynamicSource,
          excludedDeviceIds,
          targets: [
            { uid: "1", type: "room", id: "room", name: "Gaming room" },
            { uid: "2", type: "group", id: "desk", name: "Desk lights" },
            { uid: "3", type: "expression", id: "", name: "Flori", expression: [] },
          ],
          overrides: new Map<string, SceneLightOverride>([
            ["Cloud", { kind: "state", deviceId: "Cloud", state: { on: false } }],
          ]),
          supportingStates: new Map([["Fan", { deviceId: "Fan", state: { on: false } }]]),
        },
        preview,
        devices,
        groups: [
          {
            id: "desk",
            name: "Desk lights",
            members: [{ memberType: "device", memberId: "Cloud" }],
          },
        ],
        rooms: [
          {
            id: "room",
            name: "Gaming room",
            members: devices.map(({ id }) => ({ memberType: "device", memberId: id })),
          },
        ],
        onchange,
      },
      context: new Map([["$$_urql", mock.client]]),
    });
    flushSync();
    return onchange;
  }

  it("shows each device once across sources and preserves shared edits on removal", () => {
    const onchange = renderSources(null);
    expect(Array.from(host.querySelectorAll("h2"), (h) => h.textContent?.trim())).toEqual([
      "Sources",
      "Devices",
    ]);
    expect(host.querySelectorAll('[aria-label="Set Cloud power"]')).toHaveLength(1);
    expect(host.textContent).toContain("Gaming room, Desk lights");
    expect(host.querySelector('[aria-label="Edit Flori"]')).not.toBeNull();
    host.querySelector<HTMLButtonElement>('[aria-label="Remove Gaming room"]')!.click();
    const next = onchange.mock.calls[0][0] as EditorState;
    expect(next.targets.map((t) => t.id)).toEqual(["desk", ""]);
    expect(next.overrides.get("Cloud")).toMatchObject({ state: { on: false } });
    expect(next.supportingStates.get("Fan")?.state.on).toBe(false);
  });

  it("excludes a shared light from a Vibe and keeps its settings", () => {
    const onchange = renderSources(editor.dynamicSource);
    expect(host.textContent).not.toMatch(/Added directly|Power ·/);
    host.querySelector<HTMLButtonElement>('[aria-label="Exclude Cloud from scene"]')!.click();
    const next = onchange.mock.calls[0][0] as EditorState;
    expect(next.excludedDeviceIds.has("Cloud")).toBe(true);
    expect(next.overrides.get("Cloud")).toMatchObject({ state: { on: false } });
  });

  it("offers only add actions for excluded lights and appliances", () => {
    const onchange = renderSources(null, new Set(["Cloud", "Fan"]));
    for (const name of ["Cloud", "Fan"]) {
      expect(host.querySelector(`[aria-label="Set ${name} power"]`)).toBeNull();
      expect(host.querySelector(`[aria-label="Adjust ${name}"]`)).toBeNull();
      host.querySelector<HTMLButtonElement>(`[aria-label="Add ${name} to scene"]`)!.click();
      const next = onchange.mock.lastCall![0] as EditorState;
      expect(next.excludedDeviceIds.has(name)).toBe(false);
    }
  });

  it("edits a direct appliance in the same list without a light picker", () => {
    const onchange = renderSources(null);
    expect(host.querySelector('[aria-label="Adjust Fan"]')).toBeNull();
    const power = host.querySelector<HTMLButtonElement>('[aria-label="Set Fan power"]')!;
    expect(power.getAttribute("aria-checked")).toBe("false");
    power.click();
    flushSync();
    const next = onchange.mock.calls[0][0] as EditorState;
    expect(next.supportingStates.get("Fan")?.state.on).toBe(true);
    expect(next.overrides.has("Fan")).toBe(false);
  });

  it("shows sources beside a Vibe and switches the entire device list to Live", () => {
    renderSources(editor.dynamicSource);
    expect(host.textContent).toContain("Night Sky");
    expect(host.textContent).toContain("Add source");
    expect(host.querySelector('[role="tab"]')).toBeNull();
    host.querySelector<HTMLButtonElement>('[aria-label="Live"]')!.click();
    flushSync();
    const captures = Array.from(host.querySelectorAll("button")).filter((button) =>
      button.textContent?.includes("Capture"),
    );
    expect(captures).toHaveLength(1);
    expect(captures[0].textContent).toContain("Capture all");
    for (const name of ["Cloud", "Fan"]) {
      expect(
        host.querySelector(`[aria-label="${name} live power"]`)?.getAttribute("aria-checked"),
      ).toBe("true");
      expect(host.querySelector(`[aria-label="Set ${name} power"]`)).toBeNull();
    }
  });

  it("confirms successful live captures briefly and resets the timer on another capture", async () => {
    vi.useFakeTimers();
    try {
      const mock = createMockClient();
      const onchange = renderSources(null, new Set(), mock);
      host.querySelector<HTMLButtonElement>('[aria-label="Live"]')!.click();
      flushSync();
      const capture = Array.from(host.querySelectorAll("button")).find((button) =>
        button.textContent?.includes("Capture all"),
      )!;
      const label = () => capture.querySelector('[aria-hidden="false"]')?.textContent?.trim();
      expect(label()).toBe("Capture all");
      mock.queueResult({
        data: {
          sceneAuthoring: ["Cloud", "Fan"].map((deviceId) => ({ deviceId, state: { on: true } })),
        },
      });
      capture.click();
      await vi.advanceTimersByTimeAsync(0);
      expect(onchange).toHaveBeenCalledOnce();
      const draft = onchange.mock.calls[0][0] as EditorState;
      expect(draft.overrides.get("Cloud")).toMatchObject({ state: { on: true } });
      expect(draft.supportingStates.get("Fan")?.state.on).toBe(true);
      expect(label()).toBe("Captured");
      await vi.advanceTimersByTimeAsync(1500);
      capture.click();
      await vi.advanceTimersByTimeAsync(600);
      expect(onchange).toHaveBeenCalledTimes(2);
      expect(label()).toBe("Captured");
      await vi.advanceTimersByTimeAsync(1500);
      expect(label()).toBe("Capture all");
      mock.queueResult({ data: { sceneAuthoring: [] } });
      capture.click();
      await vi.advanceTimersByTimeAsync(0);
      expect(label()).toBe("Capture all");
    } finally {
      vi.useRealTimers();
    }
  });

  it("shuffles immediately and omits capability tallies", async () => {
    const mock = createMockClient();
    const onchange = vi.fn();
    instance = mount(SceneEditor, {
      target: host,
      props: { editor, preview, devices: [], groups: [], rooms: [], onchange },
      context: new Map([["$$_urql", mock.client]]),
    });

    const shuffle = Array.from(host.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Shuffle",
    );
    expect(shuffle).toBeDefined();
    shuffle!.click();
    flushSync();
    expect(onchange).toHaveBeenCalledOnce();
    const next = onchange.mock.calls[0][0] as EditorState;
    expect(next.dynamicSource).not.toBeNull();
    expect(next.dynamicSource?.seed).not.toBe("19");
    expect(host.textContent).not.toContain("Tunable white");
    expect(host.textContent).not.toContain("Skipped");
  });

  it("counts a light with a power override when suggesting a Vibe cycle", async () => {
    const mock = createMockClient();
    const devices = ["Desk", "Hall", "Bed"].map((id) => ({
      id,
      friendlyName: id,
      revision: 1,
      source: "zigbee2mqtt",
      type: "light",
      available: true,
      disabled: false,
      detached: false,
      seen: true,
      roles: {},
      capabilities: [],
      attributes: [],
      state: {},
    }));
    const state: EditorState = {
      ...editor,
      dynamicSource: { ...editor.dynamicSource!, cycleSeconds: 5 },
      targets: devices.map(({ id }) => ({ uid: id, type: "device", id, name: id })),
      overrides: new Map([["Desk", { kind: "state", deviceId: "Desk", state: { on: true } }]]),
    };
    instance = mount(SceneEditor, {
      target: host,
      props: { editor: state, preview, devices, groups: [], rooms: [], onchange: vi.fn() },
      context: new Map([["$$_urql", mock.client]]),
    });
    flushSync();
    await tick();
    expect(host.textContent).toContain("Set the cycle to at least 10 sec");
  });

  it("removes a vibe without changing per-device states", async () => {
    const mock = createMockClient();
    const onchange = vi.fn();
    const state: EditorState = {
      ...editor,
      overrides: new Map([
        ["light-1", { kind: "state", deviceId: "light-1", state: { colorTemp: 280 } }],
      ]),
    };
    instance = mount(SceneEditor, {
      target: host,
      props: { editor: state, preview, devices: [], groups: [], rooms: [], onchange },
      context: new Map([["$$_urql", mock.client]]),
    });

    const remove = Array.from(host.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Remove",
    );
    expect(remove).toBeDefined();
    remove!.click();
    flushSync();
    expect(onchange).toHaveBeenCalledOnce();
    const next = onchange.mock.calls[0][0] as EditorState;
    expect(next.dynamicSource).toBeNull();
    expect(next.overrides).toEqual(state.overrides);
  });

  it("offers every dynamic source", async () => {
    const mock = createMockClient();
    instance = mount(VibeSourcePicker, {
      target: host,
      props: { onselect: vi.fn() },
      context: new Map([["$$_urql", mock.client]]),
    });

    flushSync();
    expect(host.textContent).toContain("Gallery");
    expect(host.textContent).toContain("Photo");
    expect(host.textContent).toContain("Guided");
  });
});
