<script lang="ts">
  import type { ActivityReportQuery } from "$lib/gql/graphql";
  import HiveNavigationTable from "$lib/components/hive-navigation-table.svelte";
  import { createTableState, type ColumnDef } from "$lib/utils/table-state.svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { activityReading, activityDuration } from "$lib/i18n/activity";
  import { historyFieldLabel } from "$lib/i18n/vocabulary";

  type Report = ActivityReportQuery["activityReport"];
  type Row = Report["items"][number];
  let {
    report,
    timestamp,
    numeric,
    fields,
    loadingMore,
    onLoadMore,
  }: {
    report: Report;
    timestamp: (date: Date) => string;
    numeric: boolean;
    fields: string[];
    loadingMore: boolean;
    onLoadMore: () => void;
  } = $props();
  const o = $derived(locale.messageOptions());
  const columns = $derived.by<ColumnDef<Row>[]>(() => {
    const cols: ColumnDef<Row>[] = [
      { key: "name", label: m.field_device({}, o), width: "minmax(10rem,1fr)", cell: nameCell },
      ...fields.map((field) => ({
        key: field,
        label: historyFieldLabel(field),
        width: "minmax(9rem,1fr)",
        cell: valueCell,
      })),
      {
        key: "start",
        label: numeric ? m.activity_time({}, o) : m.shared_date_start({}, o),
        width: "minmax(13rem,1fr)",
        cell: startCell,
      },
    ];
    if (!numeric)
      cols.push(
        { key: "end", label: m.shared_date_end({}, o), width: "minmax(13rem,1fr)", cell: endCell },
        { key: "duration", label: m.webhooks_duration({}, o), width: "8rem", cell: durationCell },
      );
    return cols.map((col) => ({ ...col, headClass: "first:pl-2", cellClass: "first:pl-2" }));
  });
  const tableState = createTableState({ storageKey: "activity-evidence", columns: () => columns });
</script>

{#snippet nameCell(row: Row)}<a
    href={"/devices/" + encodeURIComponent(row.deviceId)}
    class="block truncate pr-3 hover:underline">{row.name}</a
  >{/snippet}
{#snippet valueCell(row: Row, field: string)}
  {@const reading = row.values.find((v) => v.field === field)}
  {#if reading}
    {activityReading(field, reading.value)}{#if reading.maximum != null}
      – {activityReading(field, String(reading.maximum))}{/if}
  {/if}
{/snippet}
{#snippet startCell(row: Row)}
  {#if row.carried}
    <span aria-hidden="true">≤ </span><span class="sr-only"
      >{m.activity_query_carried({}, o)}
    </span>
  {/if}
  <time datetime={row.start}>{timestamp(new Date(row.start))}</time>
{/snippet}
{#snippet endCell(row: Row)}
  {#if row.ongoing}
    <span aria-hidden="true">≥ </span><span class="sr-only"
      >{m.activity_query_ongoing({}, o)}
    </span>
  {/if}
  <time datetime={row.end}>{timestamp(new Date(row.end))}</time>
{/snippet}
{#snippet durationCell(row: Row)}<span class="tabular-nums"
    >{activityDuration((Date.parse(row.end) - Date.parse(row.start)) / 1000)}</span
  >{/snippet}
<HiveNavigationTable
  class="h-fit max-h-full"
  {tableState}
  {columns}
  rows={report.items}
  rowId={(row) => row.id}
  hasMore={!!report.next}
  {loadingMore}
  {onLoadMore}
/>
