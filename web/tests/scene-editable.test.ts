import { describe, expect, it, vi } from "bun:test";
import { createSceneTargetEditor } from "$lib/scene-authoring";
import type { Device } from "$lib/stores/devices";
import {
  buildTargetInfo,
  displayedSceneState,
  editorDefinitionInput,
  resolveSceneTargetLights,
  sceneControllableDeviceIds,
  sceneToEditorState,
  type EditableTarget,
  type EditorState,
  type SceneData,
} from "$lib/scene-editable";
import {
  SceneLightOverrideKind,
  SceneTargetType,
  TargetClauseSubject,
  TargetClauseOperator,
} from "$lib/gql/graphql";

vi.stubGlobal("crypto", { randomUUID: () => "uid" });

describe("typed scene editing", () => {
  it("builds direct and capability Selector targets", () => {
    expect(
      buildTargetInfo({
        id: "target-device",
        targetType: "device",
        targetId: "light-1",
        target: {
          __typename: "Device",
          id: "light-1",
          deviceName: "Reading light",
          friendlyName: "light_1",
        },
      }),
    ).toMatchObject({ uid: "target-device", type: "device", id: "light-1", name: "Reading light" });

    expect(
      buildTargetInfo({
        id: "target-expression",
        targetType: "expression",
        targetId: "",
        target: null,
        name: "Colour lights",
        expression: [{ subject: "writable_capability", op: "is", values: ["color"] } as never],
      }),
    ).toMatchObject({ type: "expression", name: "Colour lights" });
  });

  it("restores direct target kinds without a resolved target object", () => {
    expect(
      buildTargetInfo({
        id: "target-room",
        targetType: "room",
        targetId: "gaming",
        name: "Gaming room",
      }),
    ).toMatchObject({ type: "room", id: "gaming", name: "Gaming room" });

    expect(
      buildTargetInfo({
        id: "target-group",
        targetType: "group",
        targetId: "ceiling",
        name: "Ceiling lights",
      }),
    ).toMatchObject({ type: "group", id: "ceiling", name: "Ceiling lights" });
  });

  it("uses resolved room names when stored labels are empty", () => {
    expect(
      buildTargetInfo({
        id: "target-hallway",
        targetType: "room",
        targetId: "ddb95775-a017-402e-bbc5-f2a569ce013a",
        name: "",
        target: {
          __typename: "Room",
          id: "ddb95775-a017-402e-bbc5-f2a569ce013a",
          name: "Hallway",
        },
      }),
    ).toMatchObject({
      type: "room",
      id: "ddb95775-a017-402e-bbc5-f2a569ce013a",
      name: "Hallway",
    });
  });

  it("maps the lighting layers into the editor state", () => {
    const scene: SceneData = {
      revision: 1,
      id: "scene-1",
      name: "Sky",
      targets: [],
      lighting: {
        dynamicSource: {
          domain: "full_color",
          sourceKind: "preset",
          presetId: "night-sky",
          seed: "seed",
          brightness: 0.8,
          movement: 0.4,
          cycleSeconds: 600,
        },
        overrides: [
          { kind: "state", deviceId: "light-1", state: { colorTemp: 320 } },
          { kind: "effect", deviceId: "light-2", effectId: "fireplace" },
        ],
      },
      excludedDeviceIds: ["light-2"],
      supportingStates: [{ deviceId: "plug-1", state: { on: true } }],
      preview: { width: 1, height: 1, pixels: [{ r: 10, g: 20, b: 30 }], swatches: [] },
    };

    const state = sceneToEditorState(scene);
    expect(editorDefinitionInput(state).excludedDeviceIds).toEqual(["light-2"]);
    expect(state.dynamicSource).toMatchObject({
      presetId: "night-sky",
      seed: "seed",
      guidedSelectedIds: [],
      gridWidth: 0,
      gridHeight: 0,
      samples: [],
    });
    expect(state.overrides.get("light-1")).toEqual({
      kind: "state",
      deviceId: "light-1",
      state: { colorTemp: 320 },
    });
    expect(state.supportingStates.get("plug-1")).toEqual({
      deviceId: "plug-1",
      state: { on: true },
    });
  });

  it("serializes light overrides and supporting states", () => {
    const definition = editorDefinitionInput({
      targets: [{ uid: "target", type: "room", id: "living", name: "Living room" }],
      dynamicSource: null,
      overrides: new Map([
        ["light-1", { kind: "state", deviceId: "light-1", state: { color: { r: 1, g: 2, b: 3 } } }],
        [
          "light-2",
          { kind: "effect", deviceId: "light-2", effectId: "fireplace", state: { on: false } },
        ],
        [
          "light-3",
          {
            kind: "native_effect",
            deviceId: "light-3",
            nativeEffectName: "blink",
            state: { on: true },
          },
        ],
      ]),
      excludedDeviceIds: new Set<string>(),
      supportingStates: new Map([["plug-1", { deviceId: "plug-1", state: { on: false } }]]),
    });

    expect(definition.targets[0]).toMatchObject({
      id: "target",
      targetType: SceneTargetType.Room,
      targetId: "living",
    });
    expect(definition.lighting).not.toHaveProperty("fallback");
    expect(definition.lighting.overrides).toEqual([
      {
        deviceId: "light-1",
        kind: SceneLightOverrideKind.State,
        state: { color: { r: 1, g: 2, b: 3, x: 0, y: 0 } },
      },
      {
        deviceId: "light-2",
        kind: SceneLightOverrideKind.Effect,
        effectId: "fireplace",
        state: { on: false },
      },
      {
        deviceId: "light-3",
        kind: SceneLightOverrideKind.NativeEffect,
        nativeEffectName: "blink",
        state: { on: true },
      },
    ]);
    expect(definition.supportingStates).toEqual([{ deviceId: "plug-1", state: { on: false } }]);
  });

  it("sends the visible dynamic seed directly", () => {
    const definition = editorDefinitionInput({
      targets: [],
      dynamicSource: {
        domain: "full_color",
        sourceKind: "preset",
        guidedSelectedIds: [],
        seed: "912",
        brightness: 0.8,
        movement: 0.5,
        cycleSeconds: 600,
        gridWidth: 1,
        gridHeight: 1,
        samples: [],
      },
      overrides: new Map(),
      excludedDeviceIds: new Set<string>(),
      supportingStates: new Map(),
    });

    expect(definition.lighting.dynamicSource?.seed).toBe("912");
    expect(definition.lighting.dynamicSource).not.toHaveProperty("shuffle");
  });

  it("captures only writable fields that a scene can command", () => {
    expect(
      displayedSceneState({
        capabilities: [{ name: "sensitivity", canSet: true }],
        state: { temperature: 21.5 },
      } as never),
    ).toBeNull();

    expect(
      displayedSceneState({
        capabilities: [{ name: "on_off", canSet: true }],
        state: { on: false, power: 12 },
      } as never),
    ).toEqual({ on: false });

    expect(
      displayedSceneState({
        capabilities: [
          { name: "target_temperature", canSet: true },
          { name: "hvac_mode", canSet: true },
          { name: "fan_mode", canSet: false },
        ],
        state: { targetTemperature: 21, hvacMode: "heat", fanMode: "auto" },
      } as never),
    ).toEqual({ targetTemperature: 21, hvacMode: "heat" });
  });

  it("resolves only the devices the Scene runtime can control", () => {
    const light = {
      id: "light-1",
      type: "light",
      roles: {},
      disabled: false,
      detached: false,
      capabilities: [{ name: "color", canSet: true }],
    } as never;
    const plug = {
      id: "plug-1",
      type: "plug",
      roles: {},
      disabled: false,
      detached: false,
      capabilities: [{ name: "on_off", canSet: true }],
    } as never;
    const disabledPlug = {
      id: "plug-1",
      type: "plug",
      roles: {},
      disabled: true,
      detached: false,
      capabilities: [{ name: "on_off", canSet: true }],
    } as never;
    const room = {
      id: "living",
      name: "Living room",
      resolvedDevices: [{ id: "light-1" }],
    };
    const state: EditorState = {
      targets: [{ uid: "target", type: "room" as const, id: "living", name: "Living room" }],
      dynamicSource: null,
      overrides: new Map(),
      excludedDeviceIds: new Set<string>(),
      supportingStates: new Map(),
    };

    expect(sceneControllableDeviceIds(state, [light, plug], [], [room])).toEqual(new Set());
    state.dynamicSource = {
      domain: "full_color",
      sourceKind: "preset",
      guidedSelectedIds: [],
      seed: "1",
      brightness: 1,
      movement: 1,
      cycleSeconds: 60,
      gridWidth: 2,
      gridHeight: 2,
      samples: [],
    };
    expect(sceneControllableDeviceIds(state, [light, plug], [], [room])).toEqual(
      new Set(["light-1"]),
    );

    state.excludedDeviceIds.add("light-1");
    expect(sceneControllableDeviceIds(state, [light, plug], [], [room])).toEqual(new Set());
    state.dynamicSource = null;
    state.supportingStates.set("plug-1", { deviceId: "plug-1", state: { on: true } });
    expect(sceneControllableDeviceIds(state, [light, plug], [], [room])).toEqual(
      new Set(["plug-1"]),
    );
    state.excludedDeviceIds.add("plug-1");
    expect(sceneControllableDeviceIds(state, [light, plug], [], [room])).toEqual(new Set());
    state.excludedDeviceIds.clear();
    expect(sceneControllableDeviceIds(state, [light, disabledPlug], [], [room])).toEqual(new Set());
  });
});

describe("adding lights to a scene", () => {
  const room: EditableTarget = { uid: "r", id: "room", name: "Study", type: "room" };
  const bulb: EditableTarget = { uid: "b", id: "bulb", name: "Desk", type: "device" };
  const selector: EditableTarget = {
    uid: "s",
    id: "",
    name: "Desk",
    type: "expression",
    expression: [
      { subject: TargetClauseSubject.Device, op: TargetClauseOperator.Is, values: ["bulb"] },
    ],
  };

  function setup() {
    const devices: Device[] = ["bulb", "strip", "sensor"].map((id) => ({
      id,
      friendlyName: id,
      type: id === "sensor" ? "sensor" : "light",
      revision: 1,
      source: "lifx",
      roles: {},
      available: true,
      disabled: false,
      detached: false,
      seen: true,
      attributes: [],
      capabilities: [],
    }));
    const groups = [
      { id: "desk", members: devices.map(({ id }) => ({ memberType: "device", memberId: id })) },
    ];
    const rooms = [{ id: "room", members: [{ memberType: "group", memberId: "desk" }] }];
    const draft: EditorState = {
      targets: [],
      overrides: new Map(),
      excludedDeviceIds: new Set<string>(),
      supportingStates: new Map(),
      dynamicSource: null,
    };
    const capture = vi.fn(async (ids: string[]) => new Map(ids.map((id) => [id, { on: false }])));
    const editor = createSceneTargetEditor(
      () => draft,
      (targets) => resolveSceneTargetLights(targets, devices, groups, rooms),
      capture,
      (changes) => Object.assign(draft, changes),
    );
    return { editor, draft, capture };
  }

  it("keeps a shared light's edits until its last source is removed", async () => {
    const { editor, draft, capture } = setup();
    await editor.change([selector]);
    draft.overrides.set("bulb", { kind: "effect", deviceId: "bulb", effectId: "lake" });
    await editor.change([selector, room, bulb]);
    expect(capture.mock.calls.map(([ids]) => ids)).toEqual([["bulb"], ["strip"]]);
    await editor.change([room]);
    expect(editorDefinitionInput(draft).lighting.overrides).toEqual([
      { kind: SceneLightOverrideKind.Effect, deviceId: "bulb", effectId: "lake" },
      { kind: SceneLightOverrideKind.State, deviceId: "strip", state: { on: false } },
    ]);
    await editor.change([]);
    expect(draft.overrides.size).toBe(0);
  });

  it("keeps exclusions across overlapping sources and restores the saved state", async () => {
    const { editor, draft, capture } = setup();
    await editor.change([room, selector]);
    editor.setIncluded("bulb", false);
    await editor.change([selector]);
    await editor.captureCurrent(["bulb"]);
    expect(capture).toHaveBeenCalledOnce();
    expect(editorDefinitionInput(draft).excludedDeviceIds).toEqual(["bulb"]);
    await editor.setIncluded("bulb", true);
    expect(draft.overrides.get("bulb")).toMatchObject({ state: { on: false } });
    expect(draft.excludedDeviceIds.size).toBe(0);
    expect(capture).toHaveBeenCalledOnce();
    editor.setIncluded("bulb", false);
    await editor.change([]);
    expect(draft.excludedDeviceIds.size).toBe(0);
  });

  it("ignores an in-flight capture after exclusion", async () => {
    const { editor, draft } = setup();
    const pending = editor.change([room]);
    editor.setIncluded("bulb", false);
    await pending;
    expect(draft.overrides.has("bulb")).toBe(false);
    await editor.setIncluded("bulb", true);
    expect(draft.overrides.get("bulb")).toMatchObject({ state: { on: false } });
  });

  it("keeps pattern defaults and respects edits while a capture is pending", async () => {
    const { editor, draft, capture } = setup();
    draft.patternId = "sunset";
    await editor.change([room]);
    expect(capture).not.toHaveBeenCalled();
    const pending = editor.captureCurrent(["bulb", "strip"]);
    editor.cancelCapture("bulb");
    await pending;
    expect(draft.overrides.has("bulb")).toBe(false);
    expect(draft.overrides.get("strip")).toMatchObject({ state: { on: false } });
  });

  it("captures lights and appliances together and respects a later edit", async () => {
    const { editor, draft, capture } = setup();
    await editor.change([room]);
    for (const id of ["fan", "plug"]) {
      draft.supportingStates.set(id, { deviceId: id, state: { on: true } });
    }
    const pending = editor.captureCurrent(["bulb", "strip", "fan", "plug"]);
    editor.cancelCapture("plug");
    await pending;
    expect(capture.mock.calls.at(-1)?.[0]).toEqual(["bulb", "strip", "fan", "plug"]);
    expect(draft.supportingStates.get("fan")?.state.on).toBe(false);
    expect(draft.supportingStates.get("plug")?.state.on).toBe(true);
    expect(draft.overrides.size).toBe(2);
  });

  it("ignores an earlier capture when the same light is removed and added again", async () => {
    const { editor, draft, capture } = setup();
    const first = Promise.withResolvers<Map<string, { on: boolean }>>();
    capture.mockImplementationOnce(() => first.promise);
    const pending = editor.change([room]);
    await editor.change([]);
    await editor.change([bulb]);
    first.resolve(
      new Map([
        ["bulb", { on: true }],
        ["strip", { on: true }],
      ]),
    );
    await pending;
    expect(editorDefinitionInput(draft).lighting.overrides).toEqual([
      { kind: SceneLightOverrideKind.State, deviceId: "bulb", state: { on: false } },
    ]);
  });
});
