<script lang="ts">
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { measureMount } from "$lib/perf";
  import { deviceDisplayName, entityDisplayName, groupDisplayName } from "$lib/utils";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { groupsStore } from "$lib/stores/groups.svelte";
  import { deviceStore, devicesHydrated, type Device } from "$lib/stores/devices";
  import DeviceCard from "$lib/components/device-card.svelte";
  import DeviceTable from "$lib/components/device-table.svelte";
  import TableSelectionToolbar from "$lib/components/table-selection-toolbar.svelte";
  import { createTableSelection } from "$lib/utils/table-selection.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig } from "$lib/components/hive-searchbar";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import { page } from "$app/state";
  import { preloadCode } from "$app/navigation";
  import AnimatedGrid from "$lib/components/animated-grid.svelte";
  import SectionDivider from "$lib/components/section-divider.svelte";
  import ListView from "$lib/components/list-view.svelte";
  import HiveDrawer from "$lib/components/hive-drawer.svelte";
  import RemoveDevices from "./remove-devices.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import type { DrawerGroup } from "$lib/components/hive-drawer";
  import { chipsByDevice } from "$lib/memberships";
  import {
    compareDevicesByNewThenName,
    deviceTypeFilterOptions,
    filterDevices,
  } from "$lib/list-helpers";
  import { DoorOpen, Group as GroupIcon } from "@lucide/svelte";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { profile, type ListView as ListViewMode } from "$lib/stores/profile.svelte";
  import { m } from "$lib/i18n/messages";
  import { chipLabel } from "$lib/i18n/vocabulary";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    /**
     * Whether this is the page the user is on. The component outlives
     * navigation — the layout keeps it mounted after the first visit so a
     * return costs no rebuild — so anything that talks to shared surfaces
     * (the page header) or fires one-shot work must gate on this.
     */
    visible: boolean;
  }

  let { visible }: Props = $props();

  let view = $state<ListViewMode>(profile.get("view.devices", "card"));

  $effect(() => {
    if (!visible) return;
    pageHeader.breadcrumbs = [{ label: m.nav_devices({}, locale.messageOptions()) }];
    pageHeader.viewToggle = {
      value: view,
      onchange: (v) => {
        view = v;
        profile.set("view.devices", v);
      },
    };
  });

  const searchController = createUrlSearchState({
    active: () => visible && page.url.pathname === "/devices",
  });

  const deviceTypeOptions = $derived(deviceTypeFilterOptions(Object.values($deviceStore)));

  const enabledOptions = $derived([
    { value: "yes", label: m.common_yes({}, locale.messageOptions()) },
    { value: "no", label: m.common_no({}, locale.messageOptions()) },
  ]);

  const searchChipConfigs = $derived.by<ChipConfig[]>(() => [
    {
      keyword: "type",
      label: m.field_type({}, locale.messageOptions()),
      variant: "secondary",
      resolveLabel: chipLabel,
      options: (input) => {
        const q = input.toLowerCase();
        if (!q) return deviceTypeOptions;
        return deviceTypeOptions.filter(
          (o) => o.value.includes(q) || o.label.toLowerCase().includes(q),
        );
      },
    },
    {
      keyword: "enabled",
      label: m.field_enabled({}, locale.messageOptions()),
      variant: "secondary",
      options: (input) => {
        const q = input.toLowerCase();
        if (!q) return enabledOptions;
        return enabledOptions.filter(
          (o) => o.value.includes(q) || o.label.toLowerCase().includes(q),
        );
      },
    },
  ]);

  // Devices discovered since the last visit are snapshotted once, when the store
  // first hydrates. Both the New chips and the sort order read this rather than
  // `device.seen`, so neither changes under the cursor when the mutation lands.
  let newDeviceIds = $state<ReadonlySet<string>>(new Set());

  const allDevices = $derived(
    Object.values($deviceStore).sort(compareDevicesByNewThenName(newDeviceIds)),
  );

  const filteredDevices = $derived(filterDevices(allDevices, searchController.value));

  const tableRows = $derived(
    filteredDevices.map((device) => {
      const chips = chipsFor(device.id);
      return { device, roomChips: chips.roomChips, groupChips: chips.groupChips };
    }),
  );

  const newDevices = $derived(filteredDevices.filter((d) => newDeviceIds.has(d.id)));
  const existingDevices = $derived(filteredDevices.filter((d) => !newDeviceIds.has(d.id)));

  const selection = createTableSelection();
  const filteredIds = $derived(filteredDevices.map((d) => d.id));
  $effect(() => {
    selection.pruneTo(filteredIds);
  });
  const selectedDevices = $derived.by(() => {
    void selection.count;
    return selection
      .selectedIds()
      .map((id) => $deviceStore[id])
      .filter((device): device is Device => device !== undefined);
  });

  const UPDATE_DEVICE = graphql(`
    mutation UpdateDevice($id: ID!, $input: UpdateDeviceInput!) {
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

  const MARK_DEVICES_SEEN = graphql(`
    mutation MarkDevicesSeen($ids: [ID!]!) {
      markDevicesSeen(ids: $ids)
    }
  `);

  const client = getContextClient();

  const rooms = $derived(roomsStore.items);
  const groups = $derived(groupsStore.items);

  let addToPickerOpen = $state(false);
  let pickerDevice = $state<Device | null>(null);
  let removeTargets = $state<Device[]>([]);
  let operationError = $state<string | null>(null);

  const chipsIndex = $derived(chipsByDevice(rooms, groups));

  function chipsFor(deviceId: string) {
    return chipsIndex.get(deviceId) ?? { roomChips: [], groupChips: [] };
  }

  const pickerDrawerGroups = $derived.by((): DrawerGroup<"room" | "group">[] => {
    if (!pickerDevice) return [];
    const availableRooms = rooms.filter(
      (r) => !r.members.some((m) => m.memberType === "device" && m.memberId === pickerDevice!.id),
    );
    const availableGroups = groups.filter(
      (g) => !g.members.some((m) => m.memberType === "device" && m.memberId === pickerDevice!.id),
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

  function handleAddTo(device: Device) {
    pickerDevice = device;
    addToPickerOpen = true;
  }

  async function handlePickerSelect(type: "room" | "group", id: string) {
    if (!pickerDevice) return;
    const deviceId = pickerDevice.id;
    if (type === "room") {
      await roomsStore.addMember(client, id, "device", deviceId);
    } else {
      await groupsStore.addMember(client, id, "device", deviceId);
    }
  }

  async function handleRename(id: string, newName: string) {
    const result = await client
      .mutation(UPDATE_DEVICE, {
        id,
        input: { expectedRevision: $deviceStore[id].revision, name: newName },
      })
      .toPromise();
    if (result.error) throw result.error;
    if (result.data) {
      deviceStore.updateMetadata(id, result.data.updateDevice);
    }
  }

  async function handleIconChange(id: string, icon: string | null) {
    const result = await client
      .mutation(UPDATE_DEVICE, { id, input: { expectedRevision: $deviceStore[id].revision, icon } })
      .toPromise();
    if (result.error) {
      operationError = graphqlErrorMessage(
        result.error,
        m.common_error_generic({}, locale.messageOptions()),
      );
      return;
    }
    if (result.data) {
      deviceStore.updateMetadata(id, result.data.updateDevice);
    }
  }

  async function handleToggleEnabled(device: Device) {
    if (device.detached) return;
    const next = !device.disabled;
    deviceStore.updateDisabled(device.id, next);
    const result = await client
      .mutation(UPDATE_DEVICE, {
        id: device.id,
        input: { expectedRevision: device.revision, disabled: next },
      })
      .toPromise();
    if (result.data) {
      deviceStore.updateMetadata(device.id, result.data.updateDevice);
    } else {
      deviceStore.updateDisabled(device.id, device.disabled);
      operationError = graphqlErrorMessage(
        result.error,
        m.common_error_generic({}, locale.messageOptions()),
      );
    }
  }

  function requestRemove(device: Device) {
    removeTargets = [device];
  }

  function requestBatchRemove() {
    if (selectedDevices.length === 0) return;
    removeTargets = [...selectedDevices];
  }

  let editorPreloaded = $state(false);
  $effect(() => {
    if (!visible || editorPreloaded || !$devicesHydrated) return;
    const first = filteredDevices[0];
    if (!first) return;
    editorPreloaded = true;
    void preloadCode(`/devices/${encodeURIComponent(first.id)}`).catch(() => {});
  });

  let snapshotTaken = false;

  $effect(() => {
    if (!visible || !$devicesHydrated || snapshotTaken) return;
    snapshotTaken = true;
    const unseen = Object.values($deviceStore)
      .filter((d) => !d.seen)
      .map((d) => d.id);
    if (unseen.length === 0) return;
    newDeviceIds = new Set(unseen);
    void markSeen(unseen);
  });

  async function markSeen(ids: string[]) {
    const result = await client.mutation(MARK_DEVICES_SEEN, { ids }).toPromise();
    if (result.data) deviceStore.markSeen(ids);
  }

  const mountTimer = measureMount("devices", {
    ready: () => $devicesHydrated,
    items: () => filteredDevices.length,
  });
  $effect(() => mountTimer.tick());
  watchErrorToast(() => (visible ? operationError : null));
</script>

{#snippet deviceCard(device: Device)}
  {@const chips = chipsFor(device.id)}
  <DeviceCard
    {device}
    roomChips={chips.roomChips}
    groupChips={chips.groupChips}
    onrename={handleRename}
    oniconchange={handleIconChange}
    onAddTo={handleAddTo}
    ontoggleenabled={handleToggleEnabled}
    ondelete={requestRemove}
  />
{/snippet}

{#if $devicesHydrated}
  <div class="page-enter">
    <div class="mb-6 flex items-stretch gap-2">
      <div class="min-w-0 flex-1">
        <HiveSearchbar
          controller={searchController}
          chips={searchChipConfigs}
          placeholder={m.devices_search({}, locale.messageOptions())}
        />
      </div>
      <div
        class="flex shrink-0 items-stretch overflow-hidden transition-[max-width,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style:max-width={view === "table" && selection.count > 0 ? "32rem" : "0px"}
        style:opacity={view === "table" && selection.count > 0 ? "1" : "0"}
        aria-hidden={!(view === "table" && selection.count > 0)}
      >
        <TableSelectionToolbar count={selection.count} onclear={() => selection.clear()}>
          {#snippet actions()}
            {#if selectedDevices.length > 0}
              <Button variant="destructive" size="sm" onclick={requestBatchRemove}>
                {m.common_remove({}, locale.messageOptions())}
              </Button>
            {/if}
          {/snippet}
        </TableSelectionToolbar>
      </div>
    </div>

    {#if allDevices.length === 0}
      <div class="rounded-lg shadow-card bg-card p-12 text-center">
        <p class="text-muted-foreground">
          {m.devices_none({}, locale.messageOptions())}
        </p>
      </div>
    {:else if filteredDevices.length === 0}
      <div class="rounded-lg shadow-card bg-card p-12 text-center">
        <p class="text-muted-foreground">
          {m.devices_no_match({}, locale.messageOptions())}
        </p>
      </div>
    {:else}
      <ListView mode={view}>
        {#snippet card()}
          <!-- Sections only earn their headings when there is something to divide. -->
          {#if newDevices.length > 0}
            <SectionDivider label={m.devices_new({}, locale.messageOptions())} class="mb-3" />
            <AnimatedGrid>
              {#each newDevices as device (device.id)}
                {@render deviceCard(device)}
              {/each}
            </AnimatedGrid>
            {#if existingDevices.length > 0}
              <SectionDivider class="mt-6 mb-3" />
              <AnimatedGrid>
                {#each existingDevices as device (device.id)}
                  {@render deviceCard(device)}
                {/each}
              </AnimatedGrid>
            {/if}
          {:else}
            <AnimatedGrid>
              {#each filteredDevices as device (device.id)}
                {@render deviceCard(device)}
              {/each}
            </AnimatedGrid>
          {/if}
        {/snippet}
        {#snippet table()}
          <DeviceTable
            rows={tableRows}
            {selection}
            oniconchange={handleIconChange}
            onAddTo={handleAddTo}
            ontoggleenabled={handleToggleEnabled}
            ondelete={requestRemove}
            {newDeviceIds}
          />
        {/snippet}
      </ListView>
    {/if}

    <HiveDrawer
      bind:open={addToPickerOpen}
      title={pickerDevice
        ? m.devices_add_to_title({ name: deviceDisplayName(pickerDevice) }, locale.messageOptions())
        : m.devices_add_to_generic({}, locale.messageOptions())}
      description={m.devices_add_to_description({}, locale.messageOptions())}
      multiple
      groups={pickerDrawerGroups}
      onselect={handlePickerSelect}
    />

    {#if removeTargets.length}
      <RemoveDevices
        ids={removeTargets.map((d) => d.id)}
        oncancel={() => (removeTargets = [])}
        onremoved={() => {
          removeTargets = [];
          selection.clear();
        }}
      />
    {/if}
  </div>
{/if}
