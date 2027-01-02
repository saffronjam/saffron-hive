import type { Client } from "@urql/svelte";
import { SCENE_AUTHORING } from "$lib/graphql/authoring";
import { SceneStateSource, SceneTargetType } from "$lib/gql/graphql";
import type { DesiredSceneState, EditableTarget, EditorState } from "$lib/scene-editable";
import type { Device } from "$lib/stores/devices";

export function hasSceneOutput(state: EditorState, id: string) {
  return (
    !!state.dynamicSource ||
    !!state.patternId ||
    state.overrides.has(id) ||
    state.supportingStates.has(id)
  );
}

/** Capture each newly included manual light once, across overlapping sources. */
export function createSceneTargetEditor(
  read: () => EditorState,
  resolve: (targets: EditableTarget[]) => Device[],
  capture: (ids: string[], fallback: boolean) => Promise<Map<string, DesiredSceneState>>,
  write: (changes: EditorState) => void,
) {
  const pending = new Map<string, symbol>();
  const ids = (targets: EditableTarget[]) => new Set(resolve(targets).map((d) => d.id));

  function change(targets: EditableTarget[]) {
    const before = read();
    const previous = ids(before.targets);
    const included = ids(targets);
    const overrides = new Map(before.overrides);
    const excludedDeviceIds = new Set(before.excludedDeviceIds);
    for (const id of previous) {
      if (included.has(id)) continue;
      overrides.delete(id);
      excludedDeviceIds.delete(id);
      pending.delete(id);
    }
    write({ ...before, targets, overrides, excludedDeviceIds });
    if (before.dynamicSource || before.patternId) return;
    const added = [...included].filter((id) => !previous.has(id) && !overrides.has(id));
    return captureDevices(added, false);
  }

  async function captureDevices(deviceIds: string[], replace: boolean) {
    const { excludedDeviceIds } = read();
    deviceIds = deviceIds.filter((id) => !excludedDeviceIds.has(id));
    if (!deviceIds.length) return false;
    const request = Symbol();
    for (const id of deviceIds) pending.set(id, request);
    const states = await capture(deviceIds, !replace);
    const current = read();
    const remaining = ids(current.targets);
    const next = new Map(current.overrides);
    const supportingStates = new Map(current.supportingStates);
    let changed = false;
    for (const id of deviceIds) {
      if (pending.get(id) !== request) continue;
      pending.delete(id);
      const state = states.get(id);
      if (!state || current.excludedDeviceIds.has(id)) continue;
      if (replace && supportingStates.has(id)) {
        supportingStates.set(id, { deviceId: id, state });
        changed = true;
        continue;
      }
      if (!remaining.has(id)) continue;
      if (!replace && (current.dynamicSource || current.patternId || next.has(id))) continue;
      next.set(id, { kind: "state", deviceId: id, state });
      changed = true;
    }
    if (changed) write({ ...current, overrides: next, supportingStates });
    return changed;
  }

  function setIncluded(id: string, included: boolean) {
    pending.delete(id);
    const current = read();
    const excludedDeviceIds = new Set(current.excludedDeviceIds);
    if (included) excludedDeviceIds.delete(id);
    else excludedDeviceIds.add(id);
    write({ ...current, excludedDeviceIds });
    if (included && !hasSceneOutput(current, id)) return captureDevices([id], false);
  }

  return {
    change,
    setIncluded,
    captureCurrent: (deviceIds: string[]) => captureDevices(deviceIds, true),
    cancelCapture: (id: string) => pending.delete(id),
  };
}

export async function authorSceneStates(
  client: Client,
  deviceIds: string[],
  source: "current" | "defaults",
  fallback = false,
): Promise<Map<string, DesiredSceneState>> {
  const result = await client
    .query(
      SCENE_AUTHORING,
      {
        input: {
          targets: deviceIds.map((id) => ({ targetType: SceneTargetType.Device, targetId: id })),
          source: source === "current" ? SceneStateSource.Current : SceneStateSource.Defaults,
          fallbackToDefaults: fallback,
        },
      },
      { requestPolicy: "network-only" },
    )
    .toPromise();
  if (result.error) throw result.error;
  if (!result.data) throw new Error("Scene state is unavailable");
  return new Map(
    result.data.sceneAuthoring.map((item) => [
      item.deviceId,
      JSON.parse(
        JSON.stringify(item.state, (key, value: unknown) =>
          key === "__typename" || value === null ? undefined : value,
        ),
      ) as DesiredSceneState,
    ]),
  );
}
