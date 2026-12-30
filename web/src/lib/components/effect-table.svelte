<script lang="ts">
  import { entityDisplayName } from "$lib/utils";
  import { Button } from "$lib/components/ui/button/index.js";
  import EffectCapabilityChip from "$lib/components/effect-capability-chip.svelte";
  import ResourceLink from "$lib/components/resource-link.svelte";
  import TableHeaderCheckbox from "$lib/components/table-header-checkbox.svelte";
  import TableRowCheckbox from "$lib/components/table-row-checkbox.svelte";
  import HiveDataTable from "$lib/components/hive-data-table.svelte";
  import IconCell from "$lib/components/table-cells/icon-cell.svelte";
  import CreatedByCell from "$lib/components/table-cells/created-by-cell.svelte";
  import ActionsHead from "$lib/components/table-cells/actions-head.svelte";
  import RowActionsCell from "$lib/components/table-cells/row-actions-cell.svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { createTableState, type ColumnDef } from "$lib/utils/table-state.svelte";
  import type { TableSelection } from "$lib/utils/table-selection.svelte";
  import { rowAttrsForSelection } from "$lib/utils/row-attrs";
  import { patternLabel, frame, stripBackground } from "$lib/pattern";
  import { EffectKind } from "$lib/gql/graphql";
  import { nativeEffectSupportSummary } from "$lib/native-effect";
  import { Play, Sparkles, Zap } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface CreatedBy {
    id: string;
    username: string;
    name: string;
  }

  interface EffectTableEffect {
    revision: number;
    id: string;
    name: string;
    source: string;
    icon?: string | null;
    kind: EffectKind;
    pattern?: import("$lib/gql/graphql").PatternInput | null;
    nativeName?: string | null;
    loop: boolean;
    durationMs: number;
    requiredCapabilities: string[];
    tracks: { id: string; clips: { id: string }[] }[];
    createdBy?: CreatedBy | null;
  }

  interface EffectTableNativeOption {
    name: string;
    displayName: string;
    source: string;
    confirmedDeviceCount: number;
    untestedDeviceCount: number;
    unsupportedDeviceCount: number;
  }

  type EffectTableRow =
    | { id: string; kind: "timeline"; effect: EffectTableEffect }
    | { id: string; kind: "native"; option: EffectTableNativeOption };

  interface Props {
    effects: EffectTableEffect[];
    nativeOptions: EffectTableNativeOption[];
    selection: TableSelection;
    onrun: (effect: EffectTableEffect) => void;
    onrunnative: (option: EffectTableNativeOption) => void;
    ondelete: (effect: EffectTableEffect) => void;

    oniconchange: (effect: EffectTableEffect, icon: string | null) => void;
  }

  let {
    effects,
    nativeOptions,
    selection,
    onrun,
    onrunnative,
    ondelete,

    oniconchange,
  }: Props = $props();

  const rows = $derived<EffectTableRow[]>([
    ...effects.map((effect) => ({ id: effect.id, kind: "timeline" as const, effect })),
    ...nativeOptions.map((option) => ({
      id: `native:${option.name}`,
      kind: "native" as const,
      option,
    })),
  ]);

  function rowName(row: EffectTableRow): string {
    return row.kind === "timeline"
      ? entityDisplayName("effect", row.effect)
      : row.option.displayName;
  }

  function rowSource(row: EffectTableRow): string {
    return row.kind === "timeline" ? row.effect.source : row.option.source;
  }

  function clipCount(effect: EffectTableEffect): number {
    return effect.tracks.reduce((sum, track) => sum + track.clips.length, 0);
  }

  const COLUMNS: ColumnDef<EffectTableRow>[] = $derived.by(() => {
    const options = locale.messageOptions();
    return [
      {
        key: "select",
        label: "",
        hideable: false,
        headClass: "w-10",
        head: selectHead,
        cell: selectCell,
      },
      { key: "icon", label: "", hideable: false, headClass: "w-12", cell: iconCell },
      {
        key: "name",
        label: m.effects_column_name({}, options),
        sortValue: rowName,
        cell: nameCell,
      },
      {
        key: "source",
        label: m.effects_column_source({}, options),
        sortValue: rowSource,
        cell: sourceCell,
      },
      {
        key: "details",
        label: m.effects_column_details({}, options),
        sortValue: rowName,
        cell: detailsCell,
      },
      {
        key: "capabilities",
        label: m.effects_column_required({}, options),
        cell: capabilitiesCell,
      },
      {
        key: "createdBy",
        label: m.effects_column_created_by({}, options),
        sortValue: (row) => (row.kind === "timeline" ? (row.effect.createdBy?.name ?? null) : null),
        cell: createdByCell,
      },
      {
        key: "actions",
        label: "",
        hideable: false,
        headClass: "w-32 text-right",
        head: actionsHead,
        cell: actionsCell,
      },
    ] satisfies ColumnDef<EffectTableRow>[];
  });

  const tableState = createTableState({ storageKey: "effects", columns: () => COLUMNS });
  const displayRows = $derived(tableState.applySort(rows));
  const displayIds = $derived<readonly string[]>(displayRows.map((row) => row.id));
</script>

{#snippet selectHead()}
  <TableHeaderCheckbox {selection} orderedIds={displayIds} />
{/snippet}

{#snippet selectCell(row: EffectTableRow)}
  <TableRowCheckbox
    id={row.id}
    {selection}
    orderedIds={displayIds}
    ariaLabel={m.effects_select({ name: rowName(row) }, locale.messageOptions())}
    ariaDescription={row.kind === "native"
      ? m.effects_managed_zigbee({}, locale.messageOptions())
      : undefined}
  />
{/snippet}

{#snippet iconCell(row: EffectTableRow)}
  {#if row.kind === "timeline"}
    <IconCell
      value={row.effect.icon}
      onselect={(icon) => oniconchange(row.effect, icon)}
      fallback={Sparkles}
    />
  {:else}
    <div class="flex size-9 items-center justify-center rounded-md bg-muted">
      <Zap class="size-4.5 text-muted-foreground" />
    </div>
  {/if}
{/snippet}

{#snippet nameCell(row: EffectTableRow)}
  {#if row.kind === "timeline"}
    <ResourceLink href={`/effects/${row.effect.id}`}
      >{entityDisplayName("effect", row.effect)}</ResourceLink
    >
  {:else}
    <span class="text-sm font-medium text-foreground">{row.option.displayName}</span>
  {/if}
{/snippet}

{#snippet sourceCell(row: EffectTableRow)}
  <HiveChip
    type={row.kind === "timeline" ? "group" : "hub"}
    label={row.kind === "timeline"
      ? row.effect.kind === EffectKind.Pattern
        ? m.pattern_name()
        : "Hive"
      : row.option.source === "lifx"
        ? "LIFX"
        : "Zigbee"}
  />
{/snippet}

{#snippet detailsCell(row: EffectTableRow)}
  <span class="text-sm text-muted-foreground whitespace-nowrap">
    {#if row.kind === "timeline" && row.effect.pattern}
      <span class="flex items-center gap-2"
        ><span
          class="h-4 w-16 rounded-full"
          style:background={stripBackground(frame(row.effect.pattern, 24))}
        ></span>{patternLabel(row.effect.pattern)}</span
      >
    {:else if row.kind === "timeline"}
      {@const tracks = row.effect.tracks.length}
      {@const clips = clipCount(row.effect)}
      {m.effects_summary(
        {
          mode: row.effect.loop
            ? m.effects_loop({}, locale.messageOptions())
            : m.effects_once({}, locale.messageOptions()),
          tracks,
          clips,
        },
        locale.messageOptions(),
      )}
    {:else}
      {nativeEffectSupportSummary(row.option)}
    {/if}
  </span>
{/snippet}

{#snippet capabilitiesCell(row: EffectTableRow)}
  {#if row.kind === "timeline" && row.effect.requiredCapabilities.length > 0}
    <div class="flex flex-wrap items-center gap-1">
      {#each row.effect.requiredCapabilities as capability (capability)}
        <EffectCapabilityChip {capability} />
      {/each}
    </div>
  {:else}
    <span class="text-sm text-muted-foreground">—</span>
  {/if}
{/snippet}

{#snippet createdByCell(row: EffectTableRow)}
  <CreatedByCell user={row.kind === "timeline" ? row.effect.createdBy : null} />
{/snippet}

{#snippet actionsHead()}<ActionsHead />{/snippet}

{#snippet actionsCell(row: EffectTableRow)}
  <RowActionsCell
    editHref={row.kind === "timeline" ? `/effects/${row.effect.id}` : undefined}
    ondelete={row.kind === "timeline" ? () => ondelete(row.effect) : undefined}
    editLabel={m.effects_edit({}, locale.messageOptions())}
    deleteLabel={m.effects_delete_title({}, locale.messageOptions())}
  >
    {#snippet leading()}
      <Button
        variant="ghost"
        size="icon-sm"
        onclick={() => (row.kind === "timeline" ? onrun(row.effect) : onrunnative(row.option))}
        aria-label={m.effects_run({}, locale.messageOptions())}
      >
        <Play class="size-4" />
      </Button>
    {/snippet}
  </RowActionsCell>
{/snippet}

<HiveDataTable
  {tableState}
  columns={COLUMNS}
  rows={displayRows}
  rowId={(row) => row.id}
  rowAttrs={(row) => rowAttrsForSelection(selection, row.id)}
/>
