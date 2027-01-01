import { writable } from "svelte/store";
import { clearSnapshot, loadSnapshot, saveSnapshot } from "$lib/entity-cache";
import type { Client } from "@urql/svelte";
import { graphql } from "$lib/gql";
import {
  ControlledLoadRole,
  type Capability,
  type Color,
  type Device,
  type DeviceAttributeValue,
  type DeviceState,
} from "$lib/gql/graphql";

export type { Capability, Device, DeviceAttributeValue, DeviceState };

export function isHiveVisibleDevice(device: Pick<Device, "disabled" | "detached">): boolean {
  return !device.disabled && !device.detached;
}

export function isRuntimeEnabledDevice(device: Pick<Device, "disabled" | "detached">): boolean {
  return !device.disabled && !device.detached;
}

/** A missed poll makes the last power reading uncertain during the offline grace period. */
export function isResponsiveDevice(device: Device): boolean {
  if (!device.available || !isRuntimeEnabledDevice(device)) return false;
  if (!deviceHasCapability(device, "missed_polls")) return true;
  return device.attributes.find((value) => value.capability === "missed_polls")?.numberValue === 0;
}

export function isLightControlDevice(device: Device): boolean {
  return device.type === "light" || device.roles.controlledLoad === ControlledLoadRole.Light;
}

export function isApplianceDevice(device: Device): boolean {
  return device.type === "climate" || device.roles.controlledLoad === ControlledLoadRole.Appliance;
}

/**
 * Whether a device needs a display colour picked for it: it lights a room but
 * reports no colour of its own, so the map has nothing to draw but a default.
 */
export function needsDisplayColor(device: Device): boolean {
  return (
    isLightControlDevice(device) &&
    !deviceHasCapability(device, "color") &&
    !deviceHasCapability(device, "color_temp")
  );
}

function colorsEqual(a: Color | null | undefined, b: Color | null | undefined): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.r === b.r && a.g === b.g && a.b === b.b && a.x === b.x && a.y === b.y;
}

function statesEqual(
  a: DeviceState | null | undefined,
  b: DeviceState | null | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.on === b.on &&
    a.brightness === b.brightness &&
    a.colorTemp === b.colorTemp &&
    JSON.stringify(a.zones) === JSON.stringify(b.zones) &&
    a.targetTemperature === b.targetTemperature &&
    a.hvacMode === b.hvacMode &&
    a.fanMode === b.fanMode &&
    a.swing === b.swing &&
    a.cleaningStatus === b.cleaningStatus &&
    a.transition === b.transition &&
    a.temperature === b.temperature &&
    a.humidity === b.humidity &&
    a.pressure === b.pressure &&
    a.illuminance === b.illuminance &&
    a.occupancy === b.occupancy &&
    a.presence === b.presence &&
    a.contact === b.contact &&
    a.orientation === b.orientation &&
    a.devicePosture === b.devicePosture &&
    a.linkQuality === b.linkQuality &&
    a.battery === b.battery &&
    a.power === b.power &&
    a.voltage === b.voltage &&
    a.current === b.current &&
    a.energy === b.energy &&
    colorsEqual(a.color, b.color)
  );
}

interface DeviceMap {
  [id: string]: Device;
}

const DEVICES_QUERY = graphql(`
  query DevicesInit {
    devices {
      revision
      id
      name
      icon
      displayColor
      displayBrightness
      source
      type
      roles {
        controlledLoad
        contact
      }
      capabilities {
        name
        type
        label
        description
        category
        values
        valueMin
        valueMax
        unit
        reportsValue
        canSet
        canGet
      }
      available
      disabled
      detached
      friendlyName
      seen
      lastSeen
      state {
        on
        brightness
        colorTemp
        zones {
          hue
          saturation
          brightness
          kelvin
        }
        targetTemperature
        hvacMode
        fanMode
        swing
        cleaningStatus
        color {
          r
          g
          b
          x
          y
        }
        transition
        temperature
        humidity
        pressure
        illuminance
        occupancy
        presence
        contact
        orientation
        devicePosture
        linkQuality
        battery
        power
        voltage
        current
        energy
      }
      attributes {
        capability
        booleanValue
        numberValue
        stringValue
        sampledAt
      }
    }
  }
`);

const DEVICE_STATE_CHANGED = graphql(`
  subscription DeviceStoreStateChanged {
    deviceStateChanged {
      deviceId
      state {
        on
        brightness
        colorTemp
        zones {
          hue
          saturation
          brightness
          kelvin
        }
        targetTemperature
        hvacMode
        fanMode
        swing
        cleaningStatus
        color {
          r
          g
          b
          x
          y
        }
        transition
        temperature
        humidity
        pressure
        illuminance
        occupancy
        presence
        contact
        orientation
        devicePosture
        linkQuality
        battery
        power
        voltage
        current
        energy
      }
    }
  }
`);

const DEVICE_ATTRIBUTES_CHANGED = graphql(`
  subscription DeviceStoreAttributesChanged {
    deviceAttributesChanged {
      deviceId
      values {
        capability
        booleanValue
        numberValue
        stringValue
        sampledAt
      }
    }
  }
`);

const DEVICE_AVAILABILITY_CHANGED = graphql(`
  subscription DeviceAvailabilityChanged {
    deviceAvailabilityChanged {
      deviceId
      available
    }
  }
`);

const DEVICE_ADDED = graphql(`
  subscription DeviceAdded {
    deviceAdded {
      revision
      id
      name
      friendlyName
      seen
      disabled
      detached
      source
      type
      roles {
        controlledLoad
        contact
      }
      capabilities {
        name
        type
        label
        description
        category
        values
        valueMin
        valueMax
        unit
        reportsValue
        canSet
        canGet
      }
      available
      lastSeen
      state {
        on
        brightness
        colorTemp
        zones {
          hue
          saturation
          brightness
          kelvin
        }
        targetTemperature
        hvacMode
        fanMode
        swing
        cleaningStatus
        color {
          r
          g
          b
          x
          y
        }
        transition
        temperature
        humidity
        pressure
        illuminance
        occupancy
        presence
        contact
        orientation
        devicePosture
        linkQuality
        battery
        power
        voltage
        current
        energy
      }
      attributes {
        capability
        booleanValue
        numberValue
        stringValue
        sampledAt
      }
    }
  }
`);

const DEVICE_REMOVED = graphql(`
  subscription DeviceRemoved {
    deviceRemoved
  }
`);

const DEVICE_UPDATED = graphql(`
  subscription DeviceStoreUpdated {
    deviceUpdated {
      revision
      id
      name
      icon
      displayColor
      displayBrightness
      source
      type
      roles {
        controlledLoad
        contact
      }
      capabilities {
        name
        type
        label
        description
        category
        values
        valueMin
        valueMax
        unit
        reportsValue
        canSet
        canGet
      }
      available
      disabled
      detached
      friendlyName
      seen
      lastSeen
      state {
        on
        brightness
        colorTemp
        zones {
          hue
          saturation
          brightness
          kelvin
        }
        targetTemperature
        hvacMode
        fanMode
        swing
        cleaningStatus
        color {
          r
          g
          b
          x
          y
        }
        transition
        temperature
        humidity
        pressure
        illuminance
        occupancy
        presence
        contact
        orientation
        devicePosture
        linkQuality
        battery
        power
        voltage
        current
        energy
      }
      attributes {
        capability
        booleanValue
        numberValue
        stringValue
        sampledAt
      }
    }
  }
`);

/** Cache name and schema version for the disk snapshot. Bump on any change to `DEVICES_QUERY`. */
const SNAPSHOT_NAME = "devices";
const SNAPSHOT_VERSION = 7;
const PERSIST_DEBOUNCE_MS = 250;

function storage(): Storage | null {
  return typeof window === "undefined" ? null : window.localStorage;
}

function toMap(devices: Device[]): DeviceMap {
  const map: DeviceMap = {};
  for (const device of devices) {
    map[device.id] = device;
  }
  return map;
}

function preserveDeviceChanges<Field extends keyof Device>(
  snapshot: Device,
  previous: Device,
  live: Device,
  fields: Field[],
): void {
  for (const field of fields) {
    if (live[field] !== previous[field]) snapshot[field] = live[field];
  }
}

/**
 * True once the device list is safe to render. A restored snapshot counts, so
 * the list paints on the first frame after a cold start and the network
 * reconcile corrects it a moment later.
 */
export function createDeviceStore() {
  const restoredDevices = loadSnapshot<Device>(storage(), SNAPSHOT_NAME, SNAPSHOT_VERSION);
  const devicesHydrated = writable(restoredDevices !== null);
  let current: DeviceMap = restoredDevices ? toMap(restoredDevices) : {};
  let started = false;
  let unsubFns: Array<() => void> = [];
  let persistTimer: ReturnType<typeof setTimeout> | null = null;
  let persistSuspended = false;
  let generation = 0;
  let refreshTail: Promise<unknown> = Promise.resolve();
  const stateRevisions = new Map<string, number>();

  const { subscribe, set, update } = writable<DeviceMap>(current);
  // Subscribing emits synchronously, so everything `persist` touches must
  // already be initialized above this line. That first emit carries the value
  // just restored from disk, so it is not worth writing straight back.
  persistSuspended = true;
  subscribe((v) => {
    current = v;
    persist();
  });
  persistSuspended = false;

  function persist() {
    if (persistSuspended || persistTimer !== null) return;
    persistTimer = setTimeout(() => {
      persistTimer = null;
      saveSnapshot(storage(), SNAPSHOT_NAME, SNAPSHOT_VERSION, Object.values(current));
    }, PERSIST_DEBOUNCE_MS);
  }

  function cancelPendingPersist() {
    if (persistTimer === null) return;
    clearTimeout(persistTimer);
    persistTimer = null;
  }

  /** Empties the map without letting the write-through schedule a blank snapshot. */
  function emptyWithoutPersisting() {
    generation++;
    refreshTail = Promise.resolve();
    stateRevisions.clear();
    cancelPendingPersist();
    persistSuspended = true;
    set({});
    persistSuspended = false;
  }

  function hydrate(devices: Device[]) {
    set(toMap(devices));
  }

  function updateState(deviceId: string, state: DeviceState) {
    const device = current[deviceId];
    if (!device) return;
    stateRevisions.set(deviceId, (stateRevisions.get(deviceId) ?? 0) + 1);
    if (statesEqual(device.state, state)) return;
    set({ ...current, [deviceId]: { ...device, state } });
  }

  function updateAvailability(deviceId: string, available: boolean) {
    const device = current[deviceId];
    if (!device) return;
    if (device.available === available) return;
    set({ ...current, [deviceId]: { ...device, available } });
  }

  function updateAttributes(deviceId: string, values: DeviceAttributeValue[]) {
    const device = current[deviceId];
    if (!device || values.length === 0) return;
    const byCapability = new Map(device.attributes.map((value) => [value.capability, value]));
    for (const value of values) byCapability.set(value.capability, value);
    const attributes = [...byCapability.values()].sort((a, b) =>
      a.capability.localeCompare(b.capability),
    );
    const poll = values.find((value) => value.capability === "last_poll")?.stringValue;
    const lastSeen =
      poll && Date.parse(poll) > (device.lastSeen ? Date.parse(device.lastSeen) : 0)
        ? poll
        : device.lastSeen;
    set({ ...current, [deviceId]: { ...device, attributes, lastSeen } });
  }

  function addDevice(device: Device) {
    const existing = current[device.id];
    if (!existing) {
      set({ ...current, [device.id]: device });
      return;
    }
    set({
      ...current,
      [device.id]: {
        ...device,
        name: existing.name,
        icon: existing.icon ?? null,
        displayColor: existing.displayColor ?? null,
        displayBrightness: existing.displayBrightness ?? null,
        roles: existing.roles,
        disabled: existing.disabled,
        seen: existing.seen,
      },
    });
  }

  function markSeen(deviceIds: string[]) {
    if (deviceIds.length === 0) return;
    const next = { ...current };
    for (const id of deviceIds) {
      const device = next[id];
      if (device && !device.seen) next[id] = { ...device, seen: true };
    }
    set(next);
  }

  function updateMetadata(deviceId: string, metadata: Partial<Device> & { revision: number }) {
    update((devices) => {
      const current = devices[deviceId];
      if (!current || metadata.revision < current.revision) return devices;
      return { ...devices, [deviceId]: { ...current, ...metadata } };
    });
  }

  function updateName(deviceId: string, name: string | null) {
    const device = current[deviceId];
    if (!device) return;
    if ((device.name ?? null) === name) return;
    set({ ...current, [deviceId]: { ...device, name } });
  }

  function updateIcon(deviceId: string, icon: string | null) {
    const device = current[deviceId];
    if (!device) return;
    if ((device.icon ?? null) === icon) return;
    set({ ...current, [deviceId]: { ...device, icon } });
  }

  function updateDisplayColor(deviceId: string, displayColor: string | null) {
    const device = current[deviceId];
    if (!device) return;
    if ((device.displayColor ?? null) === displayColor) return;
    set({ ...current, [deviceId]: { ...device, displayColor } });
  }

  function updateDisplayBrightness(deviceId: string, displayBrightness: number | null) {
    const device = current[deviceId];
    if (!device) return;
    if ((device.displayBrightness ?? null) === displayBrightness) return;
    set({ ...current, [deviceId]: { ...device, displayBrightness } });
  }

  function updateRoles(deviceId: string, roles: Device["roles"]) {
    const device = current[deviceId];
    if (!device) return;
    if (
      device.roles.controlledLoad === roles.controlledLoad &&
      device.roles.contact === roles.contact
    )
      return;
    set({ ...current, [deviceId]: { ...device, roles } });
  }

  function updateDisabled(deviceId: string, disabled: boolean) {
    const device = current[deviceId];
    if (!device) return;
    if (device.disabled === disabled) return;
    set({ ...current, [deviceId]: { ...device, disabled } });
  }

  /**
   * Replaces a device outright. Rides the deviceUpdated subscription, whose
   * payload is the authoritative row after a metadata change — including one
   * made in another tab.
   */
  function replaceDevice(device: Device) {
    set({ ...current, [device.id]: device });
  }

  function removeDevice(deviceId: string) {
    if (!(deviceId in current)) return;
    const { [deviceId]: _, ...rest } = current;
    set(rest);
  }

  function refresh(client: Client): Promise<boolean> {
    const requestedGeneration = generation;
    const request = refreshTail.then(async () => {
      if (requestedGeneration !== generation) return false;
      const before = current;
      const revisions = new Map(stateRevisions);
      const result = await client
        .query(DEVICES_QUERY, {}, { requestPolicy: "network-only" })
        .toPromise();
      if (requestedGeneration !== generation || result.error || !result.data?.devices) return false;
      const next = toMap(result.data.devices as Device[]);
      // Live reports and edits received during the request take precedence over its snapshot.
      for (const id of new Set([...Object.keys(before), ...Object.keys(current)])) {
        if (before[id] === current[id] && revisions.get(id) === stateRevisions.get(id)) continue;
        const live = current[id];
        if (!live) {
          delete next[id];
        } else if (!before[id] || !next[id]) {
          next[id] = live;
        } else {
          const merged = { ...next[id] };
          preserveDeviceChanges(merged, before[id], live, Object.keys(live) as (keyof Device)[]);
          if (revisions.get(id) !== stateRevisions.get(id)) merged.state = live.state;
          next[id] = merged;
        }
      }
      set(next);
      devicesHydrated.set(true);
      return true;
    });
    refreshTail = request.catch(() => false);
    return request;
  }

  const deviceStore = {
    subscribe,
    hydrate,
    updateState,
    updateAvailability,
    updateAttributes,
    addDevice,
    updateMetadata,
    updateName,
    updateIcon,
    updateDisplayColor,
    updateDisplayBrightness,
    updateRoles,
    updateDisabled,

    markSeen,
    removeDevice,
    refresh,

    async start(client: Client) {
      if (started) return;
      started = true;
      const startGeneration = generation;

      await refresh(client);
      if (!started || startGeneration !== generation) return;

      const s1 = client.subscription(DEVICE_STATE_CHANGED, {}).subscribe((r) => {
        if (!r.data) return;
        const { deviceId, state } = r.data.deviceStateChanged;
        updateState(deviceId, state as DeviceState);
      });
      const s2 = client.subscription(DEVICE_AVAILABILITY_CHANGED, {}).subscribe((r) => {
        if (!r.data) return;
        const { deviceId, available } = r.data.deviceAvailabilityChanged;
        updateAvailability(deviceId, available);
      });
      const attributesSub = client.subscription(DEVICE_ATTRIBUTES_CHANGED, {}).subscribe((r) => {
        if (!r.data) return;
        const { deviceId, values } = r.data.deviceAttributesChanged;
        updateAttributes(deviceId, values as DeviceAttributeValue[]);
      });
      const s3 = client.subscription(DEVICE_ADDED, {}).subscribe((r) => {
        if (!r.data) return;
        addDevice(r.data.deviceAdded as Device);
      });
      const s4 = client.subscription(DEVICE_REMOVED, {}).subscribe((r) => {
        if (!r.data) return;
        removeDevice(r.data.deviceRemoved);
      });
      const s5 = client.subscription(DEVICE_UPDATED, {}).subscribe((r) => {
        if (!r.data) return;
        replaceDevice(r.data.deviceUpdated as Device);
      });
      unsubFns = [
        s1.unsubscribe,
        s2.unsubscribe,
        attributesSub.unsubscribe,
        s3.unsubscribe,
        s4.unsubscribe,
        s5.unsubscribe,
      ];
    },

    stop() {
      for (const u of unsubFns) u();
      unsubFns = [];
      started = false;
      cancelPendingPersist();
      saveSnapshot(storage(), SNAPSHOT_NAME, SNAPSHOT_VERSION, Object.values(current));
      emptyWithoutPersisting();
      devicesHydrated.set(false);
    },

    /** Drops in-memory and on-disk data. Used when a session ends. */
    clear() {
      emptyWithoutPersisting();
      devicesHydrated.set(false);
      clearSnapshot(storage(), SNAPSHOT_NAME);
    },
  };

  return { deviceStore, devicesHydrated };
}

export const { deviceStore, devicesHydrated } = createDeviceStore();

export function deviceHasCapability(device: Device, name: string): boolean {
  return device.capabilities.some((c) => c.name === name);
}

/**
 * Whether the device supports a given native effect program. Mirrors the
 * server-side `nativeEffectOptions` derivation: a device supports `name` iff
 * its `effect` capability's `values` list contains the name.
 */
export function deviceSupportsNativeEffect(device: Device, name: string): boolean {
  for (const c of device.capabilities) {
    if (c.name !== "effect") continue;
    if (!c.values) return false;
    return c.values.includes(name);
  }
  return false;
}

export interface SceneCapabilities {
  hasOnOff: boolean;
  hasBrightness: boolean;
  hasColor: boolean;
  hasColorTemp: boolean;
}

function hasWritableCapability(device: Device, name: string): boolean {
  return device.capabilities.some((c) => c.name === name && c.canSet);
}

export function deviceSceneCapabilities(device: Device): SceneCapabilities {
  return {
    hasOnOff: hasWritableCapability(device, "on_off") || hasWritableCapability(device, "state"),
    hasBrightness: hasWritableCapability(device, "brightness"),
    hasColor: hasWritableCapability(device, "color"),
    hasColorTemp: hasWritableCapability(device, "color_temp"),
  };
}
