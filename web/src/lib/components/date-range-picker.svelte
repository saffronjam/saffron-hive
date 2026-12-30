<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover/index.js";
  import { Calendar as CalendarIcon } from "@lucide/svelte";
  import { RangeCalendar } from "$lib/components/ui/range-calendar/index.js";
  import { DateFormatter, getLocalTimeZone, today, type DateValue } from "@internationalized/date";
  import { IsMobile } from "$lib/hooks/is-mobile.svelte.js";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    from: Date;
    to: Date;
    presets?: boolean;
    compact?: boolean;
  }

  let { from = $bindable(), to = $bindable(), presets = true, compact = false }: Props = $props();

  const isMobile = new IsMobile();
  const df = $derived(new DateFormatter(locale.intlLocale, { dateStyle: "medium" }));
  const tf = $derived(new DateFormatter(locale.intlLocale, { timeStyle: "short" }));
  const tz = getLocalTimeZone();

  function toDateValue(d: Date): DateValue {
    return today(tz).set({ year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() });
  }

  function toTimeString(d: Date): string {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function parseTimeString(s: string): [number, number] {
    const [h, m] = s.split(":");
    return [Number(h) || 0, Number(m) || 0];
  }

  function combine(day: DateValue, time: string, endOfMinute: boolean): Date {
    const [h, m] = parseTimeString(time);
    const d = day.toDate(tz);
    d.setHours(h, m, endOfMinute ? 59 : 0, endOfMinute ? 999 : 0);
    return d;
  }

  let value = $state<{ start: DateValue | undefined; end: DateValue | undefined }>({
    start: toDateValue(from),
    end: toDateValue(to),
  });
  let startTime = $state<string>(toTimeString(from));
  let endTime = $state<string>(toTimeString(to));
  let open = $state(false);

  function pushOutput() {
    if (value.start) from = combine(value.start, startTime, false);
    if (value.end) to = combine(value.end, endTime, true);
  }

  function setRangeHours(hours: number) {
    const now = new Date();
    const start = new Date(now.getTime() - hours * 60 * 60 * 1000);
    value = { start: toDateValue(start), end: toDateValue(now) };
    startTime = toTimeString(start);
    endTime = toTimeString(now);
    from = start;
    to = now;
    open = false;
  }

  const label = $derived.by(() => {
    if (!from || !to) return m.shared_date_pick_range({}, locale.messageOptions());
    const sameDay = from.toDateString() === to.toDateString();
    if (sameDay) {
      return `${df.format(from)}, ${tf.format(from)} – ${tf.format(to)}`;
    }
    return `${df.format(from)} ${tf.format(from)} – ${df.format(to)} ${tf.format(to)}`;
  });
</script>

<Popover bind:open>
  <PopoverTrigger>
    {#snippet child({ props })}
      <Button
        variant="outline"
        size={compact ? "sm" : "default"}
        {...props}
        class={"w-full max-w-full " +
          (compact ? "sm:w-[25rem]" : "sm:w-[26rem]") +
          " h-auto min-h-8 justify-start gap-2 py-1.5 text-left font-normal whitespace-normal"}
      >
        <CalendarIcon class="size-4 shrink-0 opacity-70" />
        <span class="text-balance">{label}</span>
      </Button>
    {/snippet}
  </PopoverTrigger>
  <PopoverContent
    class="w-80 max-w-[calc(100vw-1rem)] max-h-(--bits-popover-content-available-height) overflow-y-auto p-0 md:w-auto"
    align="end"
    collisionPadding={8}
  >
    <div class="flex flex-col md:flex-row">
      {#if presets}
        <div
          class="flex flex-wrap gap-1 border-b p-2 text-sm md:flex-col md:flex-nowrap md:border-r md:border-b-0"
        >
          <Button variant="ghost" size="sm" class="justify-start" onclick={() => setRangeHours(1)}>
            {m.shared_date_last_hour({}, locale.messageOptions())}
          </Button>
          <Button variant="ghost" size="sm" class="justify-start" onclick={() => setRangeHours(24)}>
            {m.shared_date_last_hours({ count: 24 }, locale.messageOptions())}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            class="justify-start"
            onclick={() => setRangeHours(24 * 7)}
          >
            {m.shared_date_last_days({ count: 7 }, locale.messageOptions())}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            class="justify-start"
            onclick={() => setRangeHours(24 * 30)}
          >
            {m.shared_date_last_days({ count: 30 }, locale.messageOptions())}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            class="justify-start"
            onclick={() => setRangeHours(24 * 365)}
          >
            {m.shared_date_last_year({}, locale.messageOptions())}
          </Button>
        </div>
      {/if}
      <div class="flex flex-col gap-2 p-2">
        <RangeCalendar
          bind:value
          locale={locale.intlLocale}
          onValueChange={pushOutput}
          numberOfMonths={isMobile.current ? 1 : 2}
          maxValue={today(tz)}
        />
        <div class="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
          <label class="flex items-center gap-2">
            <span class="text-xs text-muted-foreground">
              {m.shared_date_start({}, locale.messageOptions())}
            </span>
            <Input
              type="time"
              bind:value={startTime}
              oninput={pushOutput}
              class="h-8 w-[6.5rem] appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </label>
          <label class="flex items-center gap-2">
            <span class="text-xs text-muted-foreground">
              {m.shared_date_end({}, locale.messageOptions())}
            </span>
            <Input
              type="time"
              bind:value={endTime}
              oninput={pushOutput}
              class="h-8 w-[6.5rem] appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
          </label>
        </div>
      </div>
    </div>
  </PopoverContent>
</Popover>
