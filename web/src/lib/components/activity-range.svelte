<script lang="ts">
  import { Popover, PopoverTrigger, PopoverContent } from "$lib/components/ui/popover";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { RangeCalendar } from "$lib/components/ui/range-calendar";
  import { Calendar } from "@lucide/svelte";
  import {
    today,
    fromDate,
    toCalendarDate,
    toCalendarDateTime,
    parseTime,
    type DateValue,
  } from "@internationalized/date";
  import { m } from "$lib/i18n/messages";
  import { activityDateRange } from "$lib/i18n/activity";
  import { locale } from "$lib/i18n/locale.svelte";
  import type { ActivityFilter } from "$lib/gql/graphql";

  let {
    filter,
    zone,
    onchange,
    history,
  }: {
    filter: ActivityFilter;
    zone: string;
    history: boolean;
    onchange: (period?: string, from?: string, to?: string) => void;
  } = $props();
  const o = $derived(locale.messageOptions());
  const periods = $derived([
    ["today", m.activity_query_today({}, o)],
    ["yesterday", m.activity_query_yesterday({}, o)],
    ["last-week", m.activity_query_week({}, o)],
    ["5m", m.activity_since_minutes({ count: 5 }, o)],
    ["1h", m.activity_since_hour({}, o)],
    ["6h", m.activity_since_hours({ count: 6 }, o)],
    ["24h", m.activity_since_hours({ count: 24 }, o)],
    ["7d", m.activity_since_days({ count: 7 }, o)],
    ["30d", m.activity_since_days({ count: 30 }, o)],
  ]);
  const period = $derived(filter.period ?? (history ? "7d" : ""));
  const label = $derived(
    filter.since && filter.until && Date.parse(filter.since) < Date.parse(filter.until)
      ? activityDateRange(filter.since, filter.until, zone)
      : (periods.find((p) => p[0] === period)?.[1] ?? m.shared_date_range({}, o)),
  );
  let open = $state(false);
  let value = $state<{ start: DateValue | undefined; end: DateValue | undefined }>({
    start: undefined,
    end: undefined,
  });
  let startTime = $state("00:00");
  let endTime = $state("23:59");
  function edit() {
    const start = fromDate(new Date(Date.parse(filter.since) || Date.now()), zone);
    const end = fromDate(new Date((Date.parse(filter.until) || Date.now()) - 1), zone);
    value = { start: toCalendarDate(start), end: toCalendarDate(end) };
    const clock = (n: number) => String(n).padStart(2, "0");
    startTime = filter.since ? clock(start.hour) + ":" + clock(start.minute) : "00:00";
    endTime = filter.until ? clock(end.hour) + ":" + clock(end.minute) : "23:59";
  }
  const start = $derived(
    value.start && startTime
      ? toCalendarDateTime(value.start, parseTime(startTime)).toDate(zone)
      : null,
  );
  const end = $derived(
    value.end && endTime
      ? toCalendarDateTime(value.end, parseTime(endTime)).add({ minutes: 1 }).toDate(zone)
      : null,
  );
  function apply() {
    if (!start || !end || start >= end) return;
    onchange(
      undefined,
      start.toISOString(),
      new Date(Math.min(Date.now(), end.getTime())).toISOString(),
    );
    open = false;
  }
</script>

<Popover
  bind:open
  onOpenChange={(v) => {
    if (v) edit();
  }}
>
  <PopoverTrigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant={period || filter.since ? "secondary" : "outline"}
        size="sm"
        class="h-auto min-h-8 max-w-full py-1 text-left whitespace-normal"
      >
        <Calendar /><span class="text-balance">{label}</span>
      </Button>
    {/snippet}
  </PopoverTrigger>
  <PopoverContent
    align="end"
    class="flex w-auto max-w-[calc(100vw-1rem)] flex-col overflow-y-auto max-h-(--bits-popover-content-available-height) p-2 sm:flex-row"
  >
    <div
      class="grid grid-cols-2 gap-1 border-b pb-2 sm:flex sm:flex-col sm:border-b-0 sm:border-r sm:pr-2"
    >
      {#each periods as [key, title]}
        <Button
          size="sm"
          class="justify-start"
          variant={period === key && !filter.since ? "secondary" : "ghost"}
          onclick={() => {
            onchange(key);
            open = false;
          }}>{title}</Button
        >
      {/each}
    </div>
    <div class="grid gap-2 sm:pl-2">
      <RangeCalendar bind:value locale={locale.intlLocale} maxValue={today(zone)} />
      <div class="flex items-center justify-between gap-2">
        <Input type="time" aria-label={m.shared_date_start({}, o)} bind:value={startTime} />
        <span>–</span>
        <Input type="time" aria-label={m.shared_date_end({}, o)} bind:value={endTime} />
      </div>
      <div class="flex items-center gap-1">
        <span class="mr-auto text-xs text-muted-foreground">{zone}</span>
        <Button
          variant="ghost"
          size="sm"
          onclick={() => {
            onchange();
            open = false;
          }}>{m.common_clear({}, o)}</Button
        >
        <Button
          size="sm"
          disabled={!start || !end || start >= end || start.getTime() >= Date.now()}
          onclick={apply}>{m.device_apply({}, o)}</Button
        >
      </div>
    </div>
  </PopoverContent>
</Popover>
