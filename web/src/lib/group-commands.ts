import type { Client } from "@urql/svelte";
import { graphql } from "$lib/gql";
import { rgbToXy } from "$lib/color";
import {
  deviceStore,
  deviceSceneCapabilities,
  isResponsiveDevice,
  isLightControlDevice,
  isRuntimeEnabledDevice,
  type Device,
} from "$lib/stores/devices";
import { CommandTargetType, type DeviceStateInput } from "$lib/gql/graphql";
import { controlIntents } from "$lib/stores/control-intents.svelte";

export interface GroupMemberRef {
  memberType: string;
  memberId: string;
}

export interface GroupLite {
  id: string;
  members: GroupMemberRef[];
}

export interface RoomLite {
  id: string;
  resolvedDevices: { id: string }[];
}

const GROUP_COMMANDS_SET_DEVICE_STATE = graphql(`
  mutation GroupCommandsSetTargetState($target: CommandTargetInput!, $state: DeviceStateInput!) {
    setTargetState(target: $target, state: $state)
  }
`);

export interface CommandTarget {
  targetType: CommandTargetType;
  targetId: string;
}

async function commitState(
  client: Client,
  devices: Device[],
  targets: Device[],
  state: DeviceStateInput,
  target?: CommandTarget,
  responsiveOnly = false,
) {
  const active = commandable(devices);
  const commandTarget =
    target && active.length === targets.length
      ? { type: target.targetType, id: target.targetId }
      : { type: CommandTargetType.DeviceSet, deviceIds: targets.map((device) => device.id) };
  return client
    .mutation(GROUP_COMMANDS_SET_DEVICE_STATE, {
      target: responsiveOnly ? { ...commandTarget, responsiveOnly } : commandTarget,
      state,
    })
    .toPromise();
}

/**
 * Recursively walk a group's member list, returning a deduplicated list of
 * devices reachable through nested groups and rooms. Cycles are guarded.
 */
export function flattenGroupDevices(
  group: GroupLite,
  allDevices: readonly Device[],
  allGroups: readonly GroupLite[],
  allRooms: readonly RoomLite[],
): Device[] {
  const deviceById = new Map(allDevices.map((d) => [d.id, d]));
  const groupById = new Map(allGroups.map((g) => [g.id, g]));
  const roomById = new Map(allRooms.map((r) => [r.id, r]));

  const visited = new Set<string>();
  const ids = new Set<string>();

  function walk(g: GroupLite) {
    if (visited.has(g.id)) return;
    visited.add(g.id);
    for (const member of g.members) {
      if (member.memberType === "device") {
        ids.add(member.memberId);
      } else if (member.memberType === "room") {
        const room = roomById.get(member.memberId);
        if (room) for (const d of room.resolvedDevices) ids.add(d.id);
      } else if (member.memberType === "group") {
        const sub = groupById.get(member.memberId);
        if (sub) walk(sub);
      }
    }
  }

  walk(group);

  const out: Device[] = [];
  for (const id of ids) {
    const d = deviceById.get(id);
    if (d) out.push(d);
  }
  return out;
}

/**
 * Commandable subset of a device list. Runtime-disabled devices are dropped
 * here while every fan-out below skips them. The server rejects them too.
 */
function commandable(devices: Device[]): Device[] {
  return devices.filter(isRuntimeEnabledDevice);
}

export async function commitGroupBrightness(
  client: Client,
  devices: Device[],
  brightness: number,
  target?: CommandTarget,
): Promise<void> {
  const lights = commandable(devices).filter(
    (d) => d.type === "light" && d.state?.brightness != null,
  );
  if (lights.length === 0) return;
  const input = { on: true, brightness };
  await controlIntents.brightness(
    lights,
    brightness,
    () => commitState(client, devices, lights, input, target),
    () => deviceStore.refresh(client),
  );
}

export function groupPower(devices: Device[]) {
  const members = devices.filter(
    (d) =>
      isLightControlDevice(d) && isRuntimeEnabledDevice(d) && deviceSceneCapabilities(d).hasOnOff,
  );
  const targets = members.filter(isResponsiveDevice);
  const onLights = controlIntents.devices(targets).filter((d) => d.state?.on);
  return { targets, onLights, supported: members.length > 0, on: onLights.length > 0 };
}

export async function commitGroupToggle(
  client: Client,
  devices: Device[],
  on: boolean,
  target?: CommandTarget,
  scope: "aggregate" | "direct" = "aggregate",
): Promise<void> {
  const targets =
    scope === "aggregate"
      ? groupPower(devices).targets
      : commandable(devices).filter(isLightControlDevice);
  if (targets.length === 0) return;
  await controlIntents.toggle(
    targets,
    on,
    () => commitState(client, devices, targets, { on }, target, scope === "aggregate"),
    () => deviceStore.refresh(client),
  );
}

export async function commitGroupColor(
  client: Client,
  devices: Device[],
  color: { r: number; g: number; b: number },
  target?: CommandTarget,
): Promise<void> {
  const targets = commandable(devices).filter((d) =>
    d.capabilities.some((c) => c.name === "color"),
  );
  if (targets.length === 0) return;
  const xy = rgbToXy(color.r, color.g, color.b);
  const input: {
    on?: true;
    color: { r: number; g: number; b: number; x: number; y: number };
  } = { color: { ...color, x: xy.x, y: xy.y } };
  if (controlIntents.has(targets) || targets.some((d) => !d.state?.on)) input.on = true;
  controlIntents.clear(targets);
  await commitState(client, devices, targets, input, target);
}

export async function commitGroupTemp(
  client: Client,
  devices: Device[],
  mired: number,
  target?: CommandTarget,
): Promise<void> {
  const targets = commandable(devices).filter((d) =>
    d.capabilities.some((c) => c.name === "color_temp"),
  );
  if (targets.length === 0) return;
  const input: { on?: true; colorTemp: number } = { colorTemp: mired };
  if (controlIntents.has(targets) || targets.some((d) => !d.state?.on)) input.on = true;
  controlIntents.clear(targets);
  await commitState(client, devices, targets, input, target);
}
