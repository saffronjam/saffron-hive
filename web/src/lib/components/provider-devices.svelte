<script lang="ts">
  import { toast } from "svelte-sonner";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { SvelteMap, SvelteSet } from "svelte/reactivity";
  import { onMount, untrack, type Snippet } from "svelte";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import type { IntegrationDevicesQuery } from "$lib/gql/graphql";
  import { m } from "$lib/i18n/messages";
  import { historyFieldLabel } from "$lib/i18n/vocabulary";
  import { locale } from "$lib/i18n/locale.svelte";
  import { deviceDisplayName, sentenceCase } from "$lib/utils";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { deviceStore } from "$lib/stores/devices";
  import { IsMobile } from "$lib/hooks/is-mobile.svelte";
  import { Button } from "./ui/button/index.js";
  import { page } from "$app/state";
  import HiveSearchbar from "./hive-searchbar.svelte";
  import type { ChipConfig } from "./hive-searchbar";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import { Switch } from "./ui/switch/index.js";
  import { ChevronRight, RefreshCw } from "@lucide/svelte";
  import { createTableState, type ColumnDef } from "$lib/utils/table-state.svelte";
  import { createTableSelection } from "$lib/utils/table-selection.svelte";
  import TableHeaderCheckbox from "./table-header-checkbox.svelte";
  import TableRowCheckbox from "./table-row-checkbox.svelte";
  import HiveDataTable from "./hive-data-table.svelte";
  import InlineEditName from "./inline-edit-name.svelte";
  import RemoveDevices from "./remove-devices.svelte";
  import HiveChip from "./hive-chip.svelte";
  let {
    provider,
    details,
  }: {
    provider: string;
    details?: {
      available: (id: string) => boolean;
      content: Snippet<[string]>;
      nameAction?: Snippet<[id: string, name: string]>;
    };
  } = $props();
  type Inventory = IntegrationDevicesQuery["providerInventory"];
  type Row = Inventory["devices"][number];
  type Capability = Row["capabilities"][number];
  const expanded = new SvelteSet<string>();
  const overflowStart = new SvelteMap<string, number>();
  const mobile = new IsMobile();

  function trackWrap(node: HTMLElement, id: string) {
    function measure() {
      const first = node.firstElementChild;
      if (!(first instanceof HTMLElement)) return;
      const index = Array.from(node.children).findIndex(
        (chip) => chip instanceof HTMLElement && chip.offsetTop > first.offsetTop,
      );
      if (index < 0) overflowStart.delete(id);
      else overflowStart.set(id, index);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    const labels = new MutationObserver(measure);
    labels.observe(node, { childList: true, characterData: true, subtree: true });
    return {
      destroy() {
        observer.disconnect();
        labels.disconnect();
        overflowStart.delete(id);
      },
    };
  }

  function hasControls(row: Row) {
    return !!row.device && !!details?.available(row.device.id);
  }

  function expandable(row: Row) {
    return hasControls(row) || overflowStart.has(row.externalId);
  }
  const client = getContextClient();
  const opts = $derived(locale.messageOptions());
  let inventory = $state<Inventory>();
  const search = createUrlSearchState({
    active: () => page.url.pathname === "/integrations/" + provider,
  });
  const membershipOptions = $derived([
    { value: "in", label: m.inventory_in({}, opts) },
    { value: "out", label: m.inventory_out({}, opts) },
  ]);
  const chips = $derived<ChipConfig[]>([
    {
      keyword: "hive",
      label: "Hive",
      variant: "secondary",
      options: (input) =>
        membershipOptions.filter(
          (option) =>
            option.label.toLowerCase().includes(input.toLowerCase()) ||
            option.value.includes(input.toLowerCase()),
        ),
      resolveLabel: (value) =>
        membershipOptions.find((option) => option.value === value)?.label ?? null,
    },
  ]);
  const membership = $derived(
    search.value.chips.filter((chip) => chip.keyword === "hive").map((chip) => chip.value),
  );
  const query = $derived(search.value.freeText.trim().toLowerCase());
  let removing = $state<string[]>([]);
  let adding = $state(false);
  let pendingAutoAdd = $state<boolean | null>(null);
  let loadError = $state("");
  const selection = createTableSelection();
  const columns = $derived<ColumnDef<Row>[]>([
    {
      key: "select",
      headClass: "w-8",
      label: "",
      cell: selectCell,
      head: selectHead,
      hideable: false,
    },
    {
      key: "selected",
      label: "Hive",
      cell: included,
      headClass: "pl-4",
      cellClass: "pl-4",
      sortValue: (r) => Number(!!r.device),
      hideable: false,
    },
    {
      key: "name",
      label: m.field_name({}, opts),
      headClass: "pl-11",
      cell: display,
      sortValue: displayName,
      hideable: false,
    },
    { key: "type", label: m.field_type({}, opts), cell: typeCell, sortValue: (r) => r.type },
    {
      key: "caps",
      label: m.inventory_caps({}, opts),
      cell: caps,
      cellClass: "w-full min-w-48 max-w-0",
    },
    {
      key: "status",
      label: m.field_availability({}, opts),
      cell: availability,
      sortValue: (r) => (r.device ? Number(isAvailable(r.device)) : -1),
    },
  ]);
  const tableState = createTableState({
    storageKey: "inventory-" + untrack(() => provider),
    columns: () => columns,
  });
  function displayName(row: Row) {
    return row.device ? deviceDisplayName(row.device) : row.friendlyName || row.externalId;
  }
  function isAvailable(device: NonNullable<Row["device"]>) {
    return $deviceStore[device.id]?.available ?? device.available;
  }
  function capabilityName(c: Capability) {
    if (c.name === "on_off") return sentenceCase(m.effect_cap_on_off({}, opts).toLocaleLowerCase());
    const label = historyFieldLabel(c.name, c.label ? sentenceCase(c.label) : null);
    return c.name === "multizone" && c.valueMax ? label + " × " + c.valueMax : label;
  }
  const rows = $derived(
    tableState.applySort(
      (inventory?.devices ?? []).filter(
        (r) =>
          (!membership.length || membership.includes(r.device ? "in" : "out")) &&
          (!query ||
            [
              displayName(r),
              r.externalId,
              r.friendlyName,
              r.model,
              r.type,
              ...r.capabilities.flatMap((c) => [c.name, capabilityName(c)]),
            ]
              .join(" ")
              .toLowerCase()
              .includes(query)),
      ),
    ),
  );
  const orderedIds = $derived(rows.map((r) => r.externalId));
  const selected = $derived(rows.filter((r) => selection.selectedIds().includes(r.externalId)));
  const toAdd = $derived(selected.filter((r) => !r.device).map((r) => r.externalId));
  const toRemove = $derived(selected.flatMap((r) => (r.device ? [r.device.id] : [])));
  watchErrorToast(() => loadError, refresh);
  export async function refresh() {
    const r = await client
      .query(
        graphql(`
          query IntegrationDevices($provider: String!) {
            providerInventory(provider: $provider) {
              autoAdd
              revision
              devices {
                externalId
                friendlyName
                model
                type
                capabilities {
                  name
                  type
                  label
                  canSet
                  canGet
                  reportsValue
                  valueMax
                }
                device {
                  id
                  revision
                  name
                  friendlyName
                  disabled
                  detached
                  available
                }
              }
            }
          }
        `),
        { provider },
        { requestPolicy: "network-only" },
      )
      .toPromise();
    if (r.error) {
      loadError = graphqlErrorMessage(r.error, m.inventory_sync_failed({}, opts));
      return;
    }
    loadError = "";
    const next = r.data?.providerInventory;
    if (!next) return;
    if (inventory && next.revision < inventory.revision) {
      inventory.devices = next.devices;
    } else {
      inventory = next;
    }
  }

  async function add(ids: string[]) {
    adding = true;
    try {
      const r = await client
        .mutation(
          graphql(`
            mutation AddToHive($provider: String!, $ids: [ID!]!) {
              addDevices(provider: $provider, ids: $ids)
            }
          `),
          { provider, ids },
        )
        .toPromise();
      if (r.error) toast.error(graphqlErrorMessage(r.error, m.inventory_save_failed({}, opts)));
      else {
        selection.clear();
        await deviceStore.refresh(client);
      }
      await refresh();
    } finally {
      adding = false;
    }
  }

  async function rename(d: NonNullable<Row["device"]>, name: string) {
    const result = await client
      .mutation(
        graphql(`
          mutation InventoryRename($id: ID!, $input: UpdateDeviceInput!) {
            updateDevice(id: $id, input: $input) {
              id
              revision
              name
            }
          }
        `),
        { id: d.id, input: { name: name || null, expectedRevision: d.revision } },
      )
      .toPromise();
    if (result.error) {
      void refresh();
      throw result.error;
    }
    const saved = result.data?.updateDevice;
    if (!saved) return;
    deviceStore.updateMetadata(saved.id, saved);
    const current = inventory?.devices.find((row) => row.device?.id === saved.id)?.device;
    if (current && current.revision <= saved.revision) Object.assign(current, saved);
  }
  async function auto(enabled: boolean) {
    if (!inventory) return;
    const saving = pendingAutoAdd !== null;
    pendingAutoAdd = enabled;
    if (saving) return;

    try {
      while (pendingAutoAdd !== inventory.autoAdd) {
        const desired: boolean = pendingAutoAdd;
        const expectedRevision = inventory.revision;
        const result = await client
          .mutation(
            graphql(`
              mutation AutoAddDevices(
                $provider: String!
                $enabled: Boolean!
                $expectedRevision: Int!
              ) {
                setProviderAutoAdd(
                  provider: $provider
                  enabled: $enabled
                  expectedRevision: $expectedRevision
                )
              }
            `),
            { provider, enabled: desired, expectedRevision },
          )
          .toPromise();
        if (result.error || !result.data?.setProviderAutoAdd) throw result.error;
        if (inventory.revision === expectedRevision) {
          inventory.autoAdd = desired;
          inventory.revision++;
        }
      }
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.inventory_save_failed({}, opts)));
      void refresh();
    } finally {
      pendingAutoAdd = null;
    }
  }
  onMount(() => {
    void refresh();
    const timer = setInterval(() => {
      if (!document.hidden && !adding && pendingAutoAdd === null && !removing.length)
        void refresh();
    }, 15000);
    return () => clearInterval(timer);
  });
</script>

{#snippet selectHead()}<TableHeaderCheckbox {selection} {orderedIds} />{/snippet}
{#snippet selectCell(r: Row)}<TableRowCheckbox
    {selection}
    {orderedIds}
    id={r.externalId}
  />{/snippet}
{#snippet included(r: Row)}<Switch
    bind:checked={
      () => !!r.device,
      (checked) => {
        if (checked && !r.device) void add([r.externalId]);
        else if (!checked && r.device) removing = [r.device.id];
      }
    }
    aria-label={displayName(r)}
    disabled={adding}
  />{/snippet}
{#snippet display(r: Row)}
  {@const d = r.device}
  <div class="flex items-center gap-1">
    <div class="w-8 shrink-0">
      {#if expandable(r)}
        {@const open = expanded.has(r.externalId)}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={m.inventory_details({ name: displayName(r) }, opts)}
          aria-expanded={open}
          class="aria-expanded:bg-transparent"
          onclick={() => {
            if (open) expanded.delete(r.externalId);
            else expanded.add(r.externalId);
          }}
        >
          <ChevronRight
            class="transition-transform duration-200 motion-reduce:transition-none {open
              ? 'rotate-90'
              : ''}"
          />
        </Button>
      {/if}
    </div>
    <div>
      {#if d}
        <div class="flex items-center">
          <InlineEditName
            class="min-w-36"
            name={displayName(r)}
            href={!d.disabled && !d.detached ? "/devices/" + d.id : undefined}
            entityType="device"
            entityId={d.id}
            showRenameButton
            resetName={d.name ? d.friendlyName || d.id : undefined}
            onsave={(name) => rename(d, name)}
          />
          {#if hasControls(r)}{@render details?.nameAction?.(d.id, displayName(r))}{/if}
        </div>
      {:else}
        {displayName(r)}
      {/if}
      <div class="text-xs text-muted-foreground">{r.model || r.externalId}</div>
    </div>
  </div>
{/snippet}
{#snippet typeCell(r: Row)}<HiveChip type={r.type} />{/snippet}
{#snippet capabilityChip(c: Capability, hidden = false)}
  <span
    class="max-w-full truncate rounded-md bg-muted px-1.5 py-0.5 text-xs"
    class:invisible={hidden}>{capabilityName(c)}</span
  >
{/snippet}
{#snippet caps(r: Row)}
  {#if r.capabilities.length}
    {@const firstHidden = overflowStart.get(r.externalId) ?? r.capabilities.length}
    <div
      class="relative flex max-h-[1lh] flex-wrap items-start gap-1 overflow-clip"
      use:trackWrap={r.externalId}
    >
      {#each r.capabilities as c, index}
        {@render capabilityChip(c, index >= firstHidden)}
      {/each}
    </div>
  {:else}
    <span class="text-muted-foreground">—</span>
  {/if}
{/snippet}
{#snippet availability(r: Row)}
  {#if !r.device}
    —
  {:else if r.device.disabled}
    {m.field_disabled({}, opts)}
  {:else}
    <HiveChip type={isAvailable(r.device) ? "online" : "offline"} />
  {/if}
{/snippet}
{#snippet rowDetails(row: Row)}
  {@const firstHidden = overflowStart.get(row.externalId)}
  <div class={mobile.current || hasControls(row) ? "sticky left-0 w-[100cqi]" : ""}>
    {#if firstHidden !== undefined}
      <div class="flex flex-wrap gap-1 px-2 pb-4">
        {#each row.capabilities.slice(firstHidden) as c}
          {@render capabilityChip(c)}
        {/each}
      </div>
    {/if}
    {#if row.device && hasControls(row)}
      {@render details?.content(row.device.id)}
    {/if}
  </div>
{/snippet}
{#if inventory}
  <section
    class="editor-enter-body @container mx-auto mt-6 grid min-w-0 max-w-6xl gap-4 rounded-lg bg-card p-4 shadow-card"
  >
    <div class="flex flex-wrap items-center gap-3">
      <h2 class="mr-auto font-semibold">
        {m.nav_devices({}, opts)}
        <span class="ml-1 text-sm font-medium tabular-nums text-muted-foreground"
          >{inventory.devices.filter((r) => r.device).length}/{inventory.devices.length}</span
        >
      </h2>
      <div class="flex items-center gap-2 text-sm">
        <Switch
          class="after:hidden"
          aria-label={m.auto_add_devices({}, opts)}
          bind:checked={
            () => pendingAutoAdd ?? inventory?.autoAdd ?? false, (checked) => void auto(checked)
          }
        />
        <span>{m.auto_add_devices({}, opts)}</span>
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={m.inventory_refresh({}, opts)}
        onclick={() => {
          loadError = "";
          void refresh();
        }}><RefreshCw /></Button
      >
    </div>
    {#if inventory.devices.length}
      <div class="flex flex-wrap gap-2">
        <HiveSearchbar
          surface="card"
          class="min-w-32 flex-1 transform-gpu"
          controller={search}
          {chips}
        />
        {#if toAdd.length}<Button disabled={adding} onclick={() => add(toAdd)}
            >{m.inventory_add({}, opts)} ({toAdd.length})</Button
          >{/if}
        {#if toRemove.length}<Button
            disabled={adding}
            variant="destructive"
            onclick={() => (removing = toRemove)}
            >{m.common_remove({}, opts)} ({toRemove.length})</Button
          >{/if}
      </div>
      <HiveDataTable
        class="rounded-none bg-transparent shadow-none"
        {tableState}
        {columns}
        {rows}
        rowId={(r) => r.externalId}
        rowDetails={{
          visible: (row) => expanded.has(row.externalId) && expandable(row),
          column: (row) => (mobile.current || hasControls(row) ? undefined : "caps"),
          content: rowDetails,
        }}
      />
    {:else}
      <p class="text-sm text-muted-foreground">{m.inventory_empty({}, opts)}</p>
    {/if}
  </section>
{/if}
{#if removing.length}<RemoveDevices
    ids={removing}
    oncancel={() => (removing = [])}
    onremoved={() => {
      removing = [];
      selection.clear();
      void refresh();
    }}
  />{/if}
