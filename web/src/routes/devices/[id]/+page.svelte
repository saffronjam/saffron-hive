<script lang="ts">
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import ExternalChangeBanner from "$lib/components/external-change-banner.svelte";
  import { page } from "$app/stores";
  import { onDestroy, untrack } from "svelte";
  import { fly, slide } from "svelte/transition";
  import { prefersReducedMotion } from "svelte/motion";
  import type { Device, DeviceState } from "$lib/stores/devices";
  import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
  import IconCell from "$lib/components/table-cells/icon-cell.svelte";
  import { deviceDisplayName, deviceIcon, entityDisplayName, groupDisplayName } from "$lib/utils";
  import { deviceStore, devicesHydrated } from "$lib/stores/devices";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { groupsStore } from "$lib/stores/groups.svelte";
  import { floorplanStore } from "$lib/stores/floorplan.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import LightControls from "$lib/components/light-controls.svelte";
  import ClimateControls from "$lib/components/climate-controls.svelte";
  import CleaningDeviceDetails from "$lib/components/cleaning-device-details.svelte";
  import { cleaningStore } from "$lib/stores/cleaning.svelte";
  import SensorDisplay from "$lib/components/sensor-display.svelte";
  import ButtonDisplay from "$lib/components/button-display.svelte";
  import CleaningTaskControls from "$lib/components/cleaning-task-controls.svelte";
  import DeviceControlCard from "$lib/components/device-control-card.svelte";
  import DeviceConfigurationEditor from "$lib/components/device-configuration-editor.svelte";
  import DeviceCommands from "$lib/components/device-commands.svelte";
  import DeviceDiagnosticsCard from "$lib/components/device-diagnostics-card.svelte";
  import StateHistoryChart from "$lib/components/state-history-chart.svelte";
  import BucketResolutionSelect from "$lib/components/bucket-resolution-select.svelte";
  import DateRangePicker from "$lib/components/date-range-picker.svelte";
  import DeviceBatteryCard from "$lib/components/device-battery-card.svelte";
  import DevicePowerCard from "$lib/components/device-power-card.svelte";
  import MemberTable from "$lib/components/member-table.svelte";
  import DeviceRolesEditor from "$lib/components/device-roles-editor.svelte";
  import type { ContactRole, ControlledLoadRole, DeviceRoles } from "$lib/gql/graphql";
  import HiveDrawer from "$lib/components/hive-drawer.svelte";
  import type { DrawerGroup } from "$lib/components/hive-drawer";
  import { membershipRowsForDevice } from "$lib/memberships";
  import ConfirmDialog from "$lib/components/confirm-dialog.svelte";
  import DeviceInfoCard from "$lib/components/device-info-card.svelte";
  import ZigbeeDetailsCard from "$lib/components/zigbee-details-card.svelte";
  import {
    configurationContains,
    configurationEntriesEqual,
    configurationValues,
    deviceCommandCapabilities,
    writableConfigurationCapabilities,
  } from "$lib/device-configuration";
  import {
    Loader2,
    ArrowLeft,
    DoorOpen,
    ExternalLink,
    Group as GroupIcon,
    Trash2,
    Undo2,
  } from "@lucide/svelte";

  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import type { Zigbee2MqttDeviceDocumentation, Zigbee2MqttDeviceMetadata } from "$lib/gql/graphql";
  import { loadSessionSnapshot, saveSessionSnapshot } from "$lib/session-cache";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface DeviceDetailSnapshot {
    image: { version: string } | null;
    metadata: Zigbee2MqttDeviceMetadata | null;
    frontendUrl: string | null;
    documentation: Zigbee2MqttDeviceDocumentation | null;
  }

  const DEVICE_DETAIL_CACHE_VERSION = 1;
  const deviceDetailCacheName = (id: string) => `device-detail:${id}`;
  const loadDeviceDetailSnapshot = (id: string) =>
    loadSessionSnapshot<DeviceDetailSnapshot>(
      typeof window === "undefined" ? null : window.sessionStorage,
      deviceDetailCacheName(id),
      DEVICE_DETAIL_CACHE_VERSION,
    );
  const initialDeviceId = $page.params.id ?? "";
  const initialDeviceDetail = loadDeviceDetailSnapshot(initialDeviceId);
  let deviceImage = $state<{ version: string } | null | undefined>(initialDeviceDetail?.image);
  const deviceId = $derived($page.params.id ?? "");

  // Generic device state remains live in the shared store. Zigbee-specific
  // detail is loaded only on this route.
  const device = $derived($deviceStore[deviceId] ?? null);
  let zigbeeMetadata = $state<Zigbee2MqttDeviceMetadata | null | undefined>(
    initialDeviceDetail?.metadata,
  );
  let zigbeeFrontendUrl = $state<string | null>(initialDeviceDetail?.frontendUrl ?? null);
  let zigbeeDocumentation = $state<Zigbee2MqttDeviceDocumentation | null>(
    initialDeviceDetail?.documentation ?? null,
  );
  let metadataDeviceId = $state("");
  let documentationRequestKey = $state("");
  const firmwareUpdateAvailable = $derived(
    zigbeeMetadata?.ota.installedVersion != null &&
      zigbeeMetadata.ota.latestVersion != null &&
      zigbeeMetadata.ota.latestVersion !== "-1" &&
      zigbeeMetadata.ota.installedVersion !== zigbeeMetadata.ota.latestVersion,
  );
  const firmwareUpdateUrl = $derived(
    firmwareUpdateAvailable && zigbeeFrontendUrl
      ? `${zigbeeFrontendUrl.replace(/\/+$/, "")}/#/device/0/${encodeURIComponent(deviceId)}/info`
      : null,
  );
  const contactMapped = $derived(
    floorplanStore.current?.doorBindings.some((binding) => binding.deviceId === deviceId) ?? false,
  );
  // metadataName holds only the override, so "" is a real state meaning
  // "unset"; fallbackName is what the device shows when it is empty.
  let metadataName = $state("");
  let savedMetadataRevision = $state(0);
  let savedMetadataName = $state("");
  let metadataIcon = $state<string | null>(null);
  let savedMetadataIcon = $state<string | null>(null);
  let metadataRoles = $state<DeviceRoles>({ controlledLoad: null, contact: null });
  let savedMetadataRoles = $state<DeviceRoles>({ controlledLoad: null, contact: null });
  let metadataDisabled = $state(false);
  let savedMetadataDisabled = $state(false);
  const fallbackName = $derived(device ? device.friendlyName || device.id : "");
  let savingMetadata = $state(false);
  let deleteConfirmOpen = $state(false);
  let deleteLoading = $state(false);
  let restoreLoading = $state(false);
  function rolesEqual(a: DeviceRoles, b: DeviceRoles): boolean {
    return a.controlledLoad === b.controlledLoad && a.contact === b.contact;
  }
  const metadataDirty = $derived(
    metadataName.trim() !== savedMetadataName ||
      metadataIcon !== savedMetadataIcon ||
      metadataDisabled !== savedMetadataDisabled ||
      !rolesEqual(metadataRoles, savedMetadataRoles),
  );

  $effect(() => {
    pageHeader.breadcrumbs = [
      { label: m.nav_devices({}, locale.messageOptions()), href: "/devices" },
      {
        label: device ? deviceDisplayName(device) : m.device_generic({}, locale.messageOptions()),
      },
    ];
    pageHeader.actions = device
      ? [
          ...(firmwareUpdateUrl
            ? [
                {
                  label: m.device_update({}, locale.messageOptions()),
                  icon: ExternalLink,
                  variant: "outline" as const,
                  href: firmwareUpdateUrl,
                  target: "_blank" as const,
                  hideLabelOnMobile: true,
                },
              ]
            : []),
          {
            label: m.common_save({}, locale.messageOptions()),
            onclick: saveMetadata,
            disabled: refreshGuard.conflict || !metadataDirty || savingMetadata,
            saving: savingMetadata,
            hideLabelOnMobile: true,
          },
          ...(device.deleted
            ? [
                {
                  label: m.devices_restore({}, locale.messageOptions()),
                  icon: Undo2,
                  variant: "outline" as const,
                  onclick: restoreDevice,
                  disabled: restoreLoading,
                  hideLabelOnMobile: true,
                },
              ]
            : [
                {
                  label: m.common_delete({}, locale.messageOptions()),
                  icon: Trash2,
                  variant: "destructive" as const,
                  onclick: () => (deleteConfirmOpen = true),
                  disabled: deleteLoading,
                  hideLabelOnMobile: true,
                },
              ]),
        ]
      : [];
  });
  let error = $state<string | null>(null);

  interface GroupMember {
    id: string;
    memberType: string;
    memberId: string;
  }

  const groups = $derived(groupsStore.items);
  const rooms = $derived(roomsStore.items);
  let pickerOpen = $state(false);

  const SET_DEVICE_STATE = graphql(`
    mutation SetDeviceState($deviceId: ID!, $state: DeviceStateInput!) {
      setTargetState(target: { type: DEVICE, id: $deviceId }, state: $state)
    }
  `);

  const SET_DEVICE_CONFIGURATION = graphql(`
    mutation DeviceDetailSetConfiguration(
      $deviceId: ID!
      $settings: [DeviceAttributeValueInput!]!
    ) {
      setDeviceConfiguration(deviceId: $deviceId, settings: $settings)
    }
  `);

  const UPDATE_DEVICE = graphql(`
    mutation DeviceDetailUpdateDevice($id: ID!, $input: UpdateDeviceInput!) {
      updateDevice(id: $id, input: $input) {
        revision
        id
        name
        icon
        roles {
          controlledLoad
          contact
        }
        disabled
        friendlyName
        seen
      }
    }
  `);

  const DELETE_DEVICE = graphql(`
    mutation DeviceDetailDeleteDevice($id: ID!) {
      deleteDevice(id: $id) {
        id
        disabled
        deleted
      }
    }
  `);

  const RESTORE_DEVICE = graphql(`
    mutation DeviceDetailRestoreDevice($id: ID!) {
      restoreDevice(id: $id) {
        id
        disabled
        deleted
      }
    }
  `);

  const DEVICE_DETAIL = graphql(`
    query DeviceDetail($id: ID!) {
      zigbee2MqttConfig {
        frontendUrl
      }
      device(id: $id) {
        revision
        id
        source
        image {
          version
        }
        zigbee2Mqtt {
          networkType
          ieeeAddress
          addressVendor
          networkAddress
          supported
          interviewState
          interviewCompleted
          interviewing
          description
          manufacturer
          modelId
          powerSource
          softwareBuildId
          dateCode
          definitionUrl
          definition {
            model
            vendor
            description
            source
            icon
            supportsOta
          }
          ota {
            state
            installedVersion
            latestVersion
            progress
          }
          bridgeInfo {
            adapterType
            firmwareVersion
            channel
            panId
            extendedPanId
            zigbee2MqttVersion
            zigbee2MqttCommit
            zigbeeHerdsmanVersion
            zigbeeHerdsmanConvertersVersion
          }
        }
      }
    }
  `);

  const DEVICE_ZIGBEE_DOCUMENTATION = graphql(`
    query DeviceZigbeeDocumentation($id: ID!) {
      device(id: $id) {
        zigbee2Mqtt {
          documentation {
            sourceUrl
            lastCheckedAt
            model
            vendor
            description
            exposes
            batteryType
          }
        }
      }
    }
  `);

  const clientRef = getContextClient();

  function saveDeviceDetailSnapshot(id: string) {
    const snapshot: DeviceDetailSnapshot = {
      image: deviceImage ?? null,
      metadata: zigbeeMetadata ?? null,
      frontendUrl: zigbeeFrontendUrl,
      documentation: zigbeeDocumentation,
    };
    saveSessionSnapshot(
      window.sessionStorage,
      deviceDetailCacheName(id),
      DEVICE_DETAIL_CACHE_VERSION,
      snapshot,
      256_000,
    );
  }

  async function loadDeviceDetails(id: string) {
    let failed = false;
    for (let attempt = 0; attempt < 6; attempt++) {
      const result = await clientRef
        .query(DEVICE_DETAIL, { id }, { requestPolicy: "network-only" })
        .toPromise();
      if (metadataDeviceId !== id) return;
      if (result.error) {
        console.error(result.error);
        failed = true;
      } else {
        const metadata = result.data?.device?.zigbee2Mqtt ?? null;
        deviceImage = result.data?.device?.image ?? null;
        if (
          metadata ||
          (result.data?.device && result.data.device.source !== "zigbee2mqtt") ||
          attempt === 5
        ) {
          zigbeeMetadata = metadata;
          zigbeeFrontendUrl = result.data?.zigbee2MqttConfig?.frontendUrl ?? null;
          saveDeviceDetailSnapshot(id);
          return;
        }
      }
      await new Promise((resolve) => setTimeout(resolve, 150 * (attempt + 1)));
    }
    if (failed) {
      deviceImage = null;
      error = m.common_error_generic({}, locale.messageOptions());
    }
  }

  $effect(() => {
    const id = deviceId;
    if (!id || metadataDeviceId === id) return;
    metadataDeviceId = id;
    const snapshot = loadDeviceDetailSnapshot(id);
    deviceImage = snapshot?.image;
    zigbeeMetadata = snapshot?.metadata;
    zigbeeFrontendUrl = snapshot?.frontendUrl ?? null;
    zigbeeDocumentation = snapshot?.documentation ?? null;
    documentationRequestKey = "";
    void loadDeviceDetails(id);
  });

  async function loadZigbeeDocumentation(id: string, requestKey: string) {
    const result = await clientRef
      .query(DEVICE_ZIGBEE_DOCUMENTATION, { id }, { requestPolicy: "network-only" })
      .toPromise();
    if (documentationRequestKey !== requestKey || result.error) return;
    zigbeeDocumentation = result.data?.device?.zigbee2Mqtt?.documentation ?? null;
    saveDeviceDetailSnapshot(id);
  }

  $effect(() => {
    const id = deviceId;
    const model = zigbeeMetadata?.definition?.model;
    if (!id || !model) return;
    const requestKey = `${id}\u0000${model}`;
    if (documentationRequestKey === requestKey) return;
    documentationRequestKey = requestKey;
    void loadZigbeeDocumentation(id, requestKey);
  });

  const light = $derived(device?.type === "light" ? device.state : null);
  const plug = $derived(device?.type === "plug" ? device.state : null);
  const hasPowerControl = $derived(
    device?.capabilities.some((capability) => capability.name === "on_off" && capability.canSet) ??
      false,
  );
  const sensor = $derived(device?.type === "sensor" ? device.state : null);
  const climate = $derived(device?.type === "climate" ? device.state : null);
  const isButton = $derived(device?.type === "button");
  const isVacuum = $derived(device?.type === "vacuum");
  const vacuum = $derived(cleaningStore.byId.get(deviceId));
  const actionValues = $derived(
    device?.capabilities.find((capability) => capability.name === "action")?.values ?? [],
  );
  const commandCapabilities = $derived(deviceCommandCapabilities(device?.capabilities ?? []));
  const configurationCapabilities = $derived(
    writableConfigurationCapabilities(device?.capabilities ?? []),
  );
  const hasEditableRoles = $derived(
    metadataRoles.controlledLoad != null || metadataRoles.contact != null,
  );
  let configurationDeviceId = $state("");
  let configurationBaseline = $state<Device["attributes"]>([]);
  let configurationDraft = $state<Device["attributes"]>([]);
  let configurationPending = $state<Device["attributes"] | null>(null);
  let configurationSaving = $state(false);
  let configurationTimer: ReturnType<typeof setTimeout> | null = null;
  const configurationDirty = $derived(
    !configurationEntriesEqual(configurationDraft, configurationBaseline),
  );

  const membershipData = $derived(membershipRowsForDevice(deviceId, rooms, groups));

  const membershipRows = $derived(
    membershipData.map((row) => ({
      id: row.id,
      name: row.name,
      type: row.kind,
      related: [] as [],
      href: row.kind === "room" ? `/rooms?edit=${row.roomId}` : `/groups?edit=${row.groupId}`,
    })),
  );

  const pickerDrawerGroups = $derived.by((): DrawerGroup<"room" | "group">[] => {
    const availableRooms = rooms.filter(
      (r) => !r.members.some((m) => m.memberType === "device" && m.memberId === deviceId),
    );
    const availableGroups = groups.filter(
      (g) => !g.members.some((m) => m.memberType === "device" && m.memberId === deviceId),
    );
    const result: DrawerGroup<"room" | "group">[] = [];
    if (availableRooms.length > 0) {
      result.push({
        heading: m.nav_rooms({}, locale.messageOptions()),
        items: availableRooms.map((r) => ({
          type: "room" as const,
          id: r.id,
          name: entityDisplayName("room", r),
          icon: DoorOpen,
        })),
      });
    }
    if (availableGroups.length > 0) {
      result.push({
        heading: m.nav_groups({}, locale.messageOptions()),
        items: availableGroups.map((g) => ({
          type: "group" as const,
          id: g.id,
          name: groupDisplayName(g),
          icon: GroupIcon,
        })),
      });
    }
    return result;
  });

  async function handlePickerSelect(type: "room" | "group", id: string) {
    if (!clientRef) return;
    if (type === "room") {
      await roomsStore.addMember(clientRef, id, "device", deviceId);
    } else {
      await groupsStore.addMember(clientRef, id, "device", deviceId);
    }
  }

  async function handleRemoveMembership(rowId: string) {
    if (!clientRef) return;
    const row = membershipData.find((r) => r.id === rowId);
    if (!row) return;
    if (row.kind === "room") {
      await roomsStore.removeMember(clientRef, row.roomMemberId);
    } else {
      await groupsStore.removeMember(clientRef, row.groupMemberId);
    }
  }

  async function saveMetadata() {
    if (!clientRef || !device || refreshGuard.conflict) return;
    // An empty name is the valid way to clear the override, so there is nothing
    // to validate here.
    const name = metadataName.trim();
    const submitted = {
      name,
      icon: metadataIcon,
      roles: { ...metadataRoles },
      disabled: metadataDisabled,
    };

    savingMetadata = true;
    error = null;
    const currentDeviceId = device.id;
    const input: {
      expectedRevision: number;
      name?: string;
      icon?: string | null;
      roles?: {
        controlledLoad?: ControlledLoadRole | null;
        contact?: ContactRole | null;
      };
      disabled?: boolean;
    } = { expectedRevision: savedMetadataRevision };
    if (name !== savedMetadataName) input.name = name;
    if (metadataIcon !== savedMetadataIcon) input.icon = metadataIcon;
    if (!rolesEqual(metadataRoles, savedMetadataRoles)) {
      input.roles = {
        controlledLoad: metadataRoles.controlledLoad,
        contact: metadataRoles.contact,
      };
    }
    if (metadataDisabled !== savedMetadataDisabled) input.disabled = metadataDisabled;
    const result = await clientRef
      .mutation(UPDATE_DEVICE, { id: currentDeviceId, input })
      .toPromise();
    savingMetadata = false;

    if (result.error) {
      console.error(result.error);
      error = graphqlErrorMessage(result.error, m.device_save_failed({}, locale.messageOptions()));
      return;
    }

    if (result.data?.updateDevice) {
      deviceStore.updateMetadata(currentDeviceId, result.data.updateDevice);
      const updatedName = result.data.updateDevice.name ?? null;
      const updatedIcon = result.data.updateDevice.icon ?? null;
      const updatedRoles = { ...result.data.updateDevice.roles } as DeviceRoles;
      const updatedDisabled = result.data.updateDevice.disabled;
      if (metadataName.trim() === submitted.name) metadataName = updatedName ?? "";
      savedMetadataRevision = result.data.updateDevice.revision;
      savedMetadataName = updatedName ?? "";
      if (metadataIcon === submitted.icon) metadataIcon = updatedIcon;
      savedMetadataIcon = updatedIcon;
      if (rolesEqual(metadataRoles, submitted.roles) && !rolesEqual(metadataRoles, updatedRoles)) {
        metadataRoles = { ...updatedRoles };
      }
      savedMetadataRoles = { ...updatedRoles };
      if (metadataDisabled === submitted.disabled) metadataDisabled = updatedDisabled;
      savedMetadataDisabled = updatedDisabled;
      refreshGuard.accept({
        revision: savedMetadataRevision,
        name: savedMetadataName,
        icon: savedMetadataIcon,
        roles: savedMetadataRoles,
        disabled: savedMetadataDisabled,
      });
      deviceStore.updateName(currentDeviceId, updatedName);
      deviceStore.updateIcon(currentDeviceId, updatedIcon);
      deviceStore.updateRoles(currentDeviceId, updatedRoles);
      deviceStore.updateDisabled(currentDeviceId, updatedDisabled);
    }
  }

  async function deleteDevice() {
    if (!device || deleteLoading) return;
    deleteLoading = true;
    error = null;
    const result = await clientRef.mutation(DELETE_DEVICE, { id: device.id }).toPromise();
    deleteLoading = false;
    if (result.error) {
      console.error(result.error);
      error = m.devices_delete_failed({}, locale.messageOptions());
      return;
    }
    deviceStore.updateDeleted(device.id, true);
    metadataDisabled = true;
    savedMetadataDisabled = true;
    deleteConfirmOpen = false;
  }

  async function restoreDevice() {
    if (!device || restoreLoading) return;
    restoreLoading = true;
    error = null;
    const result = await clientRef.mutation(RESTORE_DEVICE, { id: device.id }).toPromise();
    restoreLoading = false;
    if (result.error) {
      console.error(result.error);
      error = m.devices_restore_failed({}, locale.messageOptions());
      return;
    }
    deviceStore.updateDeleted(device.id, false);
  }

  interface CommandInput {
    on?: boolean;
    brightness?: number;
    colorTemp?: number;
    color?: { r: number; g: number; b: number; x: number; y: number };
    transition?: number;
    targetTemperature?: number;
    hvacMode?: string;
    fanMode?: string;
    swing?: string;
  }

  function handleDeviceCommand(input: CommandInput) {
    if (!clientRef || !device) return;
    void clientRef.mutation(SET_DEVICE_STATE, { deviceId: device.id, state: input }).toPromise();
  }

  function clearConfigurationTimer() {
    if (configurationTimer === null) return;
    clearTimeout(configurationTimer);
    configurationTimer = null;
  }

  async function applyConfiguration() {
    if (!clientRef || !device || !configurationDirty) return;
    const baseline = new Map(configurationBaseline.map((entry) => [entry.capability, entry]));
    const changes = configurationDraft.filter((entry) => {
      const previous = baseline.get(entry.capability);
      return !previous || !configurationEntriesEqual([entry], [previous]);
    });
    if (changes.length === 0) return;

    configurationSaving = true;
    error = null;
    const settings = changes.map((entry) => ({
      capability: entry.capability,
      booleanValue: entry.booleanValue,
      numberValue: entry.numberValue,
      stringValue: entry.stringValue,
    }));
    const result = await clientRef
      .mutation(SET_DEVICE_CONFIGURATION, { deviceId: device.id, settings })
      .toPromise();
    configurationSaving = false;
    if (result.error) {
      console.error(result.error);
      error = m.device_configuration_failed({}, locale.messageOptions());
      return;
    }
    if (configurationContains(device.attributes, changes)) {
      configurationBaseline = configurationValues(device.capabilities, device.attributes).map(
        (entry) => ({ ...entry }),
      );
      configurationDraft = configurationBaseline.map((entry) => ({ ...entry }));
      configurationPending = null;
      return;
    }
    configurationPending = changes.map((entry) => ({ ...entry }));
    clearConfigurationTimer();
    configurationTimer = setTimeout(() => {
      configurationTimer = null;
      configurationPending = null;
      error = m.device_configuration_timeout({}, locale.messageOptions());
    }, 15_000);
  }

  $effect(() => {
    const currentDeviceId = device?.id ?? "";
    const confirmed = configurationValues(device?.capabilities ?? [], device?.attributes ?? []).map(
      (entry) => ({ ...entry }),
    );
    untrack(() => {
      if (configurationDeviceId !== currentDeviceId) {
        configurationDeviceId = currentDeviceId;
        configurationBaseline = confirmed;
        configurationDraft = confirmed.map((entry) => ({ ...entry }));
        configurationPending = null;
        clearConfigurationTimer();
        return;
      }
      const draftWasClean = configurationEntriesEqual(configurationDraft, configurationBaseline);
      const pendingConfirmed =
        configurationPending !== null && configurationContains(confirmed, configurationPending);
      configurationBaseline = confirmed;
      if (draftWasClean || pendingConfirmed) {
        configurationDraft = confirmed.map((entry) => ({ ...entry }));
      }
      if (pendingConfirmed) {
        configurationPending = null;
        clearConfigurationTimer();
      }
    });
  });

  function metadataSnapshot(value: NonNullable<typeof device>) {
    return {
      revision: value.revision,
      name: value.name ?? "",
      icon: value.icon ?? null,
      roles: { ...value.roles },
      disabled: value.disabled,
    };
  }
  function applyMetadata(value: ReturnType<typeof metadataSnapshot> | null) {
    if (!value) return;
    savedMetadataRevision = value.revision;
    metadataName = savedMetadataName = value.name;
    metadataIcon = savedMetadataIcon = value.icon;
    metadataRoles = { ...value.roles };
    savedMetadataRoles = { ...value.roles };
    metadataDisabled = savedMetadataDisabled = value.disabled;
  }
  const refreshGuard = createEditorRefresh({
    read: async () => {
      if (!clientRef) throw new Error("client unavailable");
      if (!(await deviceStore.refresh(clientRef))) throw new Error("refresh failed");
      const value = $deviceStore[deviceId];
      return value ? metadataSnapshot(value) : null;
    },
    apply: applyMetadata,
    dirty: () => metadataDirty,
    busy: () => savingMetadata || !device,
  });
  let seededDeviceId = "";
  $effect(() => {
    if (!device || seededDeviceId === device.id) return;
    seededDeviceId = device.id;
    const snapshot = metadataSnapshot(device);
    applyMetadata(snapshot);
    refreshGuard.accept(snapshot);
  });

  $effect(() => {
    if (!device?.deleted) return;
    metadataDisabled = true;
    savedMetadataDisabled = true;
  });

  let historyFrom = $state<Date>(new Date(Date.now() - 24 * 60 * 60 * 1000));
  let historyTo = $state<Date>(new Date());
  let historyBucketSeconds = $state<number>(0);

  onDestroy(clearConfigurationTimer);
  watchErrorToast(() => error);
</script>

<div>
  {#if error}
    {#if refreshGuard.conflict}<ExternalChangeBanner
        onreload={() => refreshGuard.refresh(true)}
      />{/if}
  {/if}

  {#if !$devicesHydrated}
    <div class="space-y-4">
      <div class="h-48 animate-pulse rounded-xl shadow-card bg-card"></div>
      <div class="h-64 animate-pulse rounded-xl shadow-card bg-card"></div>
    </div>
  {:else if device}
    <div class="space-y-6" in:fly={{ y: -4, duration: 150 }}>
      <div class="grid grid-cols-1 gap-6 {hasEditableRoles ? 'lg:grid-cols-2' : ''}">
        <div class="rounded-lg shadow-card bg-card p-4">
          <label class="mb-2 block text-sm font-medium text-foreground" for="device-name">
            {m.device_name({}, locale.messageOptions())}
          </label>
          <div class="flex items-center gap-3">
            <IconCell
              value={metadataIcon}
              onselect={(icon) => (metadataIcon = icon)}
              fallback={deviceIcon(device.type, metadataRoles.contact)}
              size="lg"
              iconClass="size-5 text-muted-foreground"
            />
            <Input
              id="device-name"
              bind:value={metadataName}
              placeholder={fallbackName}
              onkeydown={(event) => {
                if (event.key === "Enter" && metadataDirty && !savingMetadata) {
                  void saveMetadata();
                }
              }}
            />
          </div>
          <div class="mt-4 flex items-center gap-3">
            <label class="w-16 text-sm font-medium text-foreground" for="device-enabled">
              {m.field_enabled({}, locale.messageOptions())}
            </label>
            <Switch
              id="device-enabled"
              checked={!metadataDisabled}
              disabled={device.deleted}
              onCheckedChange={(v) => (metadataDisabled = !v)}
            />
          </div>
        </div>
        {#if hasEditableRoles}
          <Card class="gap-4 p-4">
            <CardHeader class="p-0">
              <CardTitle>{m.device_roles({}, locale.messageOptions())}</CardTitle>
            </CardHeader>
            <CardContent class="p-0">
              <DeviceRolesEditor
                value={metadataRoles}
                onchange={(next) => (metadataRoles = next)}
                {contactMapped}
              />
            </CardContent>
          </Card>
        {/if}
      </div>

      {#snippet deviceControls()}
        {#if vacuum?.controls.length || commandCapabilities.length > 0}
          <DeviceControlCard>
            {#if vacuum?.controls.length}<CleaningTaskControls robot={vacuum} full />{/if}
            {#if commandCapabilities.length > 0}<DeviceCommands
                deviceId={device.id}
                commands={commandCapabilities}
                disabled={device.disabled || !device.available}
              />{/if}
          </DeviceControlCard>
        {/if}
      {/snippet}

      {#snippet deviceBattery()}
        <DeviceBatteryCard value={vacuum?.battery ?? device.state?.battery} />
      {/snippet}

      {#snippet deviceSettings()}
        {#if configurationCapabilities.length > 0}
          <Card>
            <CardHeader>
              <div class="flex items-center justify-between gap-4">
                <CardTitle>{m.device_settings({}, locale.messageOptions())}</CardTitle>
                {#if configurationCapabilities.length > 0}
                  <Button
                    size="sm"
                    onclick={applyConfiguration}
                    aria-busy={configurationSaving || configurationPending !== null}
                    disabled={!configurationDirty ||
                      configurationSaving ||
                      configurationPending !== null ||
                      device.disabled}
                  >
                    {#if configurationSaving || configurationPending !== null}
                      <span
                        class="inline-flex overflow-hidden"
                        transition:slide={{
                          axis: "x",
                          duration: prefersReducedMotion.current ? 0 : 150,
                        }}><Loader2 class="size-4 animate-spin" /></span
                      >
                    {/if}
                    {m.device_apply({}, locale.messageOptions())}
                  </Button>
                {/if}
              </div>
            </CardHeader>
            <CardContent class="space-y-6">
              {#if configurationCapabilities.length > 0}
                <DeviceConfigurationEditor
                  capabilities={device.capabilities}
                  values={configurationDraft}
                  onchange={(values) => (configurationDraft = values)}
                  disabled={device.disabled || configurationSaving || configurationPending !== null}
                />
              {/if}
            </CardContent>
          </Card>
        {/if}
      {/snippet}

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
        <div class="space-y-6">
          <DeviceInfoCard
            {device}
            image={deviceImage}
            model={vacuum?.model}
            modelId={vacuum?.modelId}
            manufacturer={vacuum?.manufacturer}
          />

          {#if zigbeeMetadata}
            <ZigbeeDetailsCard
              {device}
              metadata={zigbeeMetadata}
              batteryType={zigbeeDocumentation?.batteryType}
            />
          {/if}

          <Card>
            <CardHeader>
              <CardTitle>{m.field_rooms_groups({}, locale.messageOptions())}</CardTitle>
            </CardHeader>
            <CardContent>
              <MemberTable
                rows={membershipRows}
                searchPlaceholder={m.device_memberships_search({}, locale.messageOptions())}
                emptyMessage={m.device_memberships_empty({}, locale.messageOptions())}
                addLabel={m.common_add_to({}, locale.messageOptions())}
                onadd={() => (pickerOpen = true)}
                onremove={handleRemoveMembership}
              />
            </CardContent>
          </Card>
        </div>

        <div class="flex flex-col gap-4 {isVacuum ? 'order-first lg:order-last' : ''}">
          {#if hasPowerControl}<DevicePowerCard
              checked={device.state?.on === true}
              onchange={(on) => handleDeviceCommand({ on })}
              disabled={device.disabled || device.deleted || !device.available}
            />{/if}
          {#if isVacuum}
            <CleaningDeviceDetails
              {device}
              robot={vacuum}
              controls={deviceControls}
              battery={deviceBattery}
              settings={deviceSettings}
            />
          {:else if device.disabled && (light || climate || plug)}
            <Card>
              <CardContent class="py-8 text-center">
                <p class="text-muted-foreground">
                  {m.device_controls_disabled({}, locale.messageOptions())}
                </p>
                <p class="mt-1 text-sm text-muted-foreground">
                  {m.device_controls_enable_help({}, locale.messageOptions())}
                </p>
              </CardContent>
            </Card>
          {:else if light}
            <LightControls lightState={light} oncommand={handleDeviceCommand} />
          {:else if climate}
            <ClimateControls
              deviceState={climate}
              capabilities={device.capabilities}
              oncommand={handleDeviceCommand}
            />
          {:else if sensor}
            <SensorDisplay state={sensor} contactRole={device.roles.contact} />
          {:else if isButton}
            <ButtonDisplay
              lastSeen={device.lastSeen}
              deviceId={device.id}
              name={deviceDisplayName(device)}
              actions={actionValues}
              disabled={device.disabled}
            />
          {:else if !plug && !hasPowerControl}
            <Card>
              <CardContent class="py-8 text-center">
                <p class="text-muted-foreground">
                  {m.device_no_state({}, locale.messageOptions())}
                </p>
              </CardContent>
            </Card>
          {/if}

          {#if !isVacuum}{@render deviceControls()}{/if}
          {#if !isVacuum}{@render deviceBattery()}{@render deviceSettings()}{/if}

          <DeviceDiagnosticsCard
            capabilities={device.capabilities}
            attributes={device.attributes}
            state={device.state}
          />

          {#if !isButton && !isVacuum}
            <Card>
              <CardHeader>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>{m.device_history({}, locale.messageOptions())}</CardTitle>
                  <div class="flex items-center gap-2">
                    <BucketResolutionSelect bind:value={historyBucketSeconds} />
                    <DateRangePicker bind:from={historyFrom} bind:to={historyTo} compact />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <StateHistoryChart
                  sources={[{ kind: "device", id: device.id }]}
                  from={historyFrom}
                  to={historyTo}
                  bucketSeconds={historyBucketSeconds > 0 ? historyBucketSeconds : undefined}
                />
              </CardContent>
            </Card>
          {/if}
        </div>
      </div>
    </div>
  {:else}
    <Card>
      <CardContent class="py-12 text-center">
        <p class="text-lg font-medium text-foreground">
          {m.device_not_found({}, locale.messageOptions())}
        </p>
        <p class="mt-2 text-sm text-muted-foreground">
          {m.device_not_found_help({}, locale.messageOptions())}
        </p>
        <Button variant="outline" class="mt-4" href="/devices">
          <ArrowLeft class="size-4" />
          {m.device_back_to_devices({}, locale.messageOptions())}
        </Button>
      </CardContent>
    </Card>
  {/if}

  <HiveDrawer
    bind:open={pickerOpen}
    title={m.devices_add_to_generic({}, locale.messageOptions())}
    description={m.devices_add_to_description({}, locale.messageOptions())}
    multiple
    groups={pickerDrawerGroups}
    onselect={handlePickerSelect}
  />

  <ConfirmDialog
    bind:open={deleteConfirmOpen}
    title={m.devices_delete_one_title({}, locale.messageOptions())}
    description={m.devices_delete_one_description(
      { name: device ? deviceDisplayName(device) : "" },
      locale.messageOptions(),
    )}
    confirmLabel={m.common_delete({}, locale.messageOptions())}
    loading={deleteLoading}
    onconfirm={deleteDevice}
    oncancel={() => (deleteConfirmOpen = false)}
  />
</div>
