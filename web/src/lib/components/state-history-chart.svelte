<script lang="ts" module>
  import type { ContactRole as ContactRoleType } from "$lib/gql/graphql";
  import { historyFieldLabel } from "$lib/i18n/vocabulary";

  export interface SeriesInfo {
    key: string;
    sourceKey: string;
    sourceName: string;
    field: string;
    color: string;
    label: string;
    contactRole?: ContactRoleType | null;
    valueType: "NUMBER" | "BOOLEAN" | "TEXT";
  }

  export function fieldLabel(field: string): string {
    return historyFieldLabel(field);
  }

  export const FIELD_COLOR: Record<string, string> = {
    temperature: "oklch(0.72 0.22 25)",
    humidity: "oklch(0.7 0.19 250)",
    pressure: "oklch(0.65 0.03 250)",
    illuminance: "oklch(0.78 0.17 70)",
    battery: "oklch(0.72 0.2 145)",
    on: "oklch(0.82 0.18 95)",
    brightness: "oklch(0.82 0.18 95)",
    colorTemp: "oklch(0.72 0.15 195)",
    power: "oklch(0.7 0.18 155)",
    voltage: "oklch(0.7 0.22 330)",
    current: "oklch(0.68 0.2 265)",
    energy: "oklch(0.65 0.22 300)",
    contact: "var(--destructive)",
    orientation: "var(--brand)",
    devicePosture: "var(--destructive)",
    linkQuality: "var(--brand)",
  };
  export const FALLBACK_COLOR = "oklch(0.7 0.15 280)";
  export const PRIMARY_SENSOR_FIELDS = new Set([
    "temperature",
    "humidity",
    "pressure",
    "illuminance",
  ]);
  export const DEVICE_DEFAULT_OFF_FIELDS = new Set(["battery"]);
</script>

<script lang="ts">
  import { getContextClient } from "@urql/svelte";
  import { ContactRole } from "$lib/gql/graphql";
  import { ChartContainer, type ChartConfig } from "$lib/components/ui/chart/index.js";
  import { LineChart, Spline, ChartClipPath, Tooltip } from "layerchart";
  import { onDestroy, untrack, type ComponentProps, type Snippet } from "svelte";
  import { IsMobile } from "$lib/hooks/is-mobile.svelte.js";
  import { MediaQuery, SvelteSet } from "svelte/reactivity";
  import { createStateHistory } from "$lib/stores/state-history.svelte";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { Button } from "$lib/components/ui/button";
  import { curveMonotoneX } from "d3-shape";
  import { fly } from "svelte/transition";
  import { X } from "@lucide/svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { formatTimestamp } from "$lib/time-format";
  import { deviceStore } from "$lib/stores/devices";
  import { me } from "$lib/stores/me.svelte";
  import { temperatureValue, temperatureUnitLabel } from "$lib/sensor-format";
  import {
    booleanStepPath,
    buildDiscreteTimeline,
    discreteValueAt,
    type DiscreteSegment,
  } from "$lib/state-history-discrete";

  import { sourceKey, type StateHistorySource } from "$lib/state-history-source";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { formatNumber } from "$lib/i18n/format";
  import { identifierLabel } from "$lib/i18n/vocabulary";
  import { deviceDisplayName } from "$lib/utils";
  export type { StateHistorySource } from "$lib/state-history-source";

  function shouldDefaultOff(source: StateHistorySource, field: string): boolean {
    if (source.kind === "device") return DEVICE_DEFAULT_OFF_FIELDS.has(field);
    return !PRIMARY_SENSOR_FIELDS.has(field);
  }

  interface Props {
    sources: StateHistorySource[];
    fields?: string[];
    from: Date;
    to: Date;
    bucketSeconds?: number;
    height?: string;
    placeholder?: Snippet<[Snippet]>;
    showChips?: boolean;
    rollingSnapshot?: boolean;
    enabled?: boolean;
    disabledKeys?: SvelteSet<string>;
    onSeriesChange?: (series: SeriesInfo[]) => void;
    /**
     * On narrow screens, pin the readout to the bottom of the viewport instead
     * of floating it at the pointer — a finger-driven tooltip otherwise sits
     * under the finger that summoned it. Opt-in, because a viewport-pinned
     * panel makes no sense for a chart already inside a popover.
     */
    pinnedInspector?: boolean;
  }

  let {
    sources,
    fields,
    from,
    to,
    bucketSeconds,
    height = "h-64",
    placeholder,
    showChips = true,
    rollingSnapshot = false,
    enabled = true,
    disabledKeys: externalDisabled,
    onSeriesChange,
    pinnedInspector = false,
  }: Props = $props();

  const isMobile = new IsMobile();
  const coarsePointer = new MediaQuery("(pointer: coarse)");
  const useTouchTooltip = $derived(isMobile.current || coarsePointer.current);
  const usePinned = $derived(pinnedInspector && isMobile.current);

  const history = createStateHistory(getContextClient());
  onDestroy(() => history.destroy());

  function historyRequest() {
    return { sources, fields, from, to, bucketSeconds, rollingSnapshot, enabled };
  }
  function retryHistory() {
    history.refresh(historyRequest());
  }
  $effect(() => {
    const request = historyRequest();
    untrack(() => history.update(request));
  });
  watchErrorToast(
    () => (enabled && history.error ? m.history_load_failed({}, locale.messageOptions()) : null),
    retryHistory,
  );

  $effect(() => {
    for (const source of sources) {
      const sk = sourceKey(source);
      for (const series of history.results.get(sk)?.series ?? []) {
        const key = `${sk}__${series.field}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        if (shouldDefaultOff(source, series.field)) disabledKeys.add(key);
      }
    }
  });

  function sourceName(s: StateHistorySource): string {
    switch (s.kind) {
      case "device":
        return $deviceStore[s.id] ? deviceDisplayName($deviceStore[s.id]) : s.id;
      case "room":
      case "group":
        return s.name;
      case "apartment":
        return m.dashboard_apartment({}, locale.messageOptions());
    }
  }

  function seriesLabel(source: StateHistorySource, field: string): string {
    if (source.kind !== "device" || field !== "contact") return fieldLabel(field);
    const role = $deviceStore[source.id]?.roles.contact;
    if (role === ContactRole.Door) return m.sensor_door({}, locale.messageOptions());
    if (role === ContactRole.Window) return m.sensor_window({}, locale.messageOptions());
    return m.sensor_contact({}, locale.messageOptions());
  }

  interface Row {
    at: Date;
    [seriesKey: string]: Date | number | null;
  }

  const allSeries = $derived.by<SeriesInfo[]>(() => {
    const result: SeriesInfo[] = [];
    for (const source of sources) {
      const sk = sourceKey(source);
      const raw = history.results.get(sk)?.series ?? [];
      const sName = sourceName(source);
      for (const s of raw) {
        result.push({
          key: `${sk}__${s.field}`,
          sourceKey: sk,
          sourceName: sName,
          field: s.field,
          color: FIELD_COLOR[s.field] ?? FALLBACK_COLOR,
          label: seriesLabel(source, s.field),
          contactRole:
            source.kind === "device" && s.field === "contact"
              ? ($deviceStore[source.id]?.roles.contact ?? null)
              : null,
          valueType: s.valueType,
        });
      }
    }
    return result;
  });

  const seriesByKey = $derived(new Map(allSeries.map((s) => [s.key, s])));

  interface TooltipSeriesItem {
    key: string;
    label: string;
    value: unknown;
    color?: string;
    visible: boolean;
  }

  interface TooltipGroup {
    sourceKey: string;
    sourceName: string;
    items: { key: string; label: string; value: unknown; color?: string }[];
  }

  function formatTooltipValue(value: unknown, seriesKey?: string): string {
    if (typeof value !== "number" || !Number.isFinite(value)) return String(value ?? "");
    const numStr = formatNumber(value, { maximumFractionDigits: 1 });
    const info = seriesKey ? seriesByKey.get(seriesKey) : undefined;
    if (info?.field === "temperature") {
      return `${numStr}${temperatureUnitLabel(me.user?.temperatureUnit ?? "celsius")}`;
    }
    return numStr;
  }

  function groupTooltipSeries(
    visible: { key: string; label: string; value: unknown; color?: string }[],
  ): TooltipGroup[] {
    const order: string[] = [];
    const bySource = new Map<string, TooltipGroup>();
    for (const item of visible) {
      const info = seriesByKey.get(item.key);
      const sk = info?.sourceKey ?? "";
      let group = bySource.get(sk);
      if (!group) {
        group = {
          sourceKey: sk,
          sourceName: info?.sourceName ?? "",
          items: [],
        };
        bySource.set(sk, group);
        order.push(sk);
      }
      group.items.push(item);
    }
    return order.map((id) => bySource.get(id)!);
  }

  function discreteTooltipSeries(at: Date): TooltipSeriesItem[] {
    const items: TooltipSeriesItem[] = [];
    for (const lane of booleanLanes) {
      const value = discreteValueAt(lane.segments, at);
      if (value == null) continue;
      items.push({
        key: lane.key,
        label: lane.label,
        value: value ? lane.trueLabel : lane.falseLabel,
        color: lane.color,
        visible: true,
      });
    }
    for (const lane of textLanes) {
      const value = discreteValueAt(lane.segments, at);
      if (value == null) continue;
      items.push({
        key: lane.key,
        label: lane.label,
        value: identifierLabel(value),
        color: lane.color,
        visible: true,
      });
    }
    return items;
  }

  const seenKeys = new Set<string>();
  const internalDisabled = new SvelteSet<string>();
  const disabledKeys = $derived(externalDisabled ?? internalDisabled);

  $effect(() => {
    onSeriesChange?.(allSeries);
  });

  const activeSeries = $derived(allSeries.filter((s) => !disabledKeys.has(s.key)));
  const activeNumericSeries = $derived(activeSeries.filter((s) => s.valueType === "NUMBER"));
  const activeBooleanSeries = $derived(activeSeries.filter((s) => s.valueType === "BOOLEAN"));
  const activeTextSeries = $derived(activeSeries.filter((s) => s.valueType === "TEXT"));

  function toggle(key: string) {
    if (disabledKeys.has(key)) disabledKeys.delete(key);
    else disabledKeys.add(key);
  }

  const rows = $derived.by<Row[]>(() => {
    const byTs = new Map<number, Row>();
    for (const source of sources) {
      const sk = sourceKey(source);
      const raw = history.results.get(sk)?.series ?? [];
      for (const s of raw) {
        if (s.valueType !== "NUMBER") continue;
        const seriesKey = `${sk}__${s.field}`;
        for (const p of s.points) {
          if (typeof p.value !== "number") continue;
          const at = new Date(p.at);
          const ts = at.getTime();
          let row = byTs.get(ts);
          if (!row) {
            row = { at };
            byTs.set(ts, row);
          }
          row[seriesKey] = p.value;
        }
      }
    }
    const sorted = Array.from(byTs.values()).sort((a, b) => a.at.getTime() - b.at.getTime());
    const last: Record<string, number> = {};
    for (const row of sorted) {
      for (const s of allSeries) {
        const v = row[s.key];
        if (typeof v === "number") {
          last[s.key] = v;
        } else if (s.key in last) {
          row[s.key] = last[s.key];
        }
      }
    }
    return sorted;
  });

  const tempUnit = $derived(me.user?.temperatureUnit ?? "celsius");

  const lineSeries = $derived(
    activeNumericSeries.map((s) => {
      const isTemp = s.field === "temperature";
      const unit = tempUnit;
      return {
        key: s.key,
        label: s.label,
        value: (d: Row) => {
          const raw = d[s.key];
          if (typeof raw !== "number") return null;
          return isTemp ? temperatureValue(raw, unit) : raw;
        },
        color: s.color,
      };
    }),
  );

  interface BooleanLane {
    key: string;
    label: string;
    color: string;
    trueLabel: string;
    falseLabel: string;
    unknownWidth: number;
    segments: DiscreteSegment<boolean>[];
    path: string;
    currentValue: boolean | null;
  }

  interface TextLane {
    key: string;
    label: string;
    color: string;
    unknownWidth: number;
    segments: DiscreteSegment<string>[];
    currentValue: string | null;
  }

  function booleanLabels(field: string): { trueLabel: string; falseLabel: string } {
    const options = locale.messageOptions();
    if (field === "contact") {
      return { trueLabel: m.state_closed({}, options), falseLabel: m.state_open({}, options) };
    }
    if (field === "occupancy") {
      return {
        trueLabel: m.state_motion_detected({}, options),
        falseLabel: m.state_no_motion({}, options),
      };
    }
    if (field === "presence") {
      return { trueLabel: m.state_present({}, options), falseLabel: m.state_absent({}, options) };
    }
    return { trueLabel: m.state_on({}, options), falseLabel: m.state_off({}, options) };
  }

  const booleanLanes = $derived.by<BooleanLane[]>(() => {
    const lanes: BooleanLane[] = [];
    for (const info of activeBooleanSeries) {
      const source = sources.find((candidate) => sourceKey(candidate) === info.sourceKey);
      if (!source) continue;
      const raw = (history.results.get(info.sourceKey)?.series ?? []).find(
        (series) => series.field === info.field,
      );
      if (!raw) continue;
      const timeline = buildDiscreteTimeline(
        raw.points.filter(
          (point): point is { at: string; value: boolean } => typeof point.value === "boolean",
        ),
        from,
        to,
      );
      const labels = booleanLabels(info.field);
      lanes.push({
        key: info.key,
        label: info.label,
        color: info.color,
        ...labels,
        ...timeline,
        path: booleanStepPath(timeline.segments),
      });
    }
    return lanes;
  });

  const textLanes = $derived.by<TextLane[]>(() => {
    const lanes: TextLane[] = [];
    for (const info of activeTextSeries) {
      const source = sources.find((candidate) => sourceKey(candidate) === info.sourceKey);
      if (!source) continue;
      const raw = (history.results.get(info.sourceKey)?.series ?? []).find(
        (series) => series.field === info.field,
      );
      if (!raw) continue;
      const timeline = buildDiscreteTimeline(
        raw.points.filter(
          (point): point is { at: string; value: string } => typeof point.value === "string",
        ),
        from,
        to,
      );
      lanes.push({ key: info.key, label: info.label, color: info.color, ...timeline });
    }
    return lanes;
  });

  const hasSamples = $derived(
    [...history.results.values()].some((result) =>
      result.series.some((item) => item.points.length > 0),
    ),
  );

  $effect(() => {
    if (history.error) console.error(history.error);
  });

  const chartConfig = $derived.by<ChartConfig>(() => {
    const cfg: ChartConfig = {};
    for (const s of allSeries) {
      cfg[s.key] = { label: s.label, color: s.color };
    }
    return cfg;
  });

  let chartWidth = $state(0);
  const xTickCount = $derived(Math.max(2, Math.min(12, Math.floor(chartWidth / 110))));
  let discreteWidth = $state(0);
  const discreteTickCount = $derived(Math.max(2, Math.min(12, Math.floor(discreteWidth / 110))));
  const discreteTicks = $derived.by(() => {
    const count = discreteTickCount;
    const start = from.getTime();
    const duration = Math.max(1, to.getTime() - start);
    return Array.from({ length: count }, (_, index) => ({
      at: new Date(start + duration * (index / (count - 1))),
      left: (index / (count - 1)) * 100,
      align: index === 0 ? "start" : index === count - 1 ? "end" : "middle",
    }));
  });

  function formatXTick(d: Date): string {
    const mode = me.user?.timeFormat ?? "24h";
    const h = d.getHours();
    const m = d.getMinutes();
    const s = d.getSeconds();
    const pad = (n: number) => String(n).padStart(2, "0");
    if (h === 0 && m === 0 && s === 0) {
      return `${d.getMonth() + 1}/${d.getDate()}`;
    }
    if (mode === "12h") {
      const suffix = h >= 12 ? "PM" : "AM";
      const h12 = ((h + 11) % 12) + 1;
      return m === 0 ? `${h12} ${suffix}` : `${h12}:${pad(m)} ${suffix}`;
    }
    return m === 0 ? `${pad(h)}:00` : `${pad(h)}:${pad(m)}`;
  }

  // layerchart does not export its chart state type through the package export
  // map, so it is recovered from the shape the marks snippet is handed.
  type ChartCtx = Parameters<NonNullable<ComponentProps<typeof LineChart>["marks"]>>[0]["context"];

  interface PinnedReading {
    at: Date;
    groups: TooltipGroup[];
  }

  // Pixel radius handed to the chart's quadtree-x lookup in pinned mode. It is
  // horizontal distance only, so a tap left or right of where samples exist
  // finds nothing and counts as a dismiss. Deliberately not 2D quadtree:
  // that mode matches only the single nearest series, which would drop every
  // other line from the readout.
  const PINNED_HIT_RADIUS = 48;

  let chartContext = $state<ChartCtx | undefined>();
  let chartEl = $state<HTMLElement | null>(null);
  let panelEl = $state<HTMLElement | null>(null);

  $effect(() => {
    const el = chartEl;
    if (!el) return;
    // Cancel the native long-press gesture before it starts selecting chart labels.
    const cancelTouch = (event: TouchEvent) => event.preventDefault();
    const cancelContextMenu = (event: MouseEvent) => {
      if (useTouchTooltip) event.preventDefault();
    };
    el.addEventListener("touchstart", cancelTouch, { passive: false });
    el.addEventListener("contextmenu", cancelContextMenu);
    return () => {
      el.removeEventListener("touchstart", cancelTouch);
      el.removeEventListener("contextmenu", cancelContextMenu);
    };
  });

  let hoveredAt = $state<Date | null>(null);
  const hoverLeft = $derived.by(() => {
    if (!hoveredAt) return null;
    const duration = Math.max(1, to.getTime() - from.getTime());
    return Math.max(0, Math.min(100, ((hoveredAt.getTime() - from.getTime()) / duration) * 100));
  });

  $effect(() => {
    const ctx = chartContext;
    const data = ctx?.tooltip?.data;
    hoveredAt = data && ctx ? (ctx.x(data) as Date) : null;
  });

  // The reading is latched rather than read straight off the tooltip: with no
  // hide delay the chart drops its data the moment the finger lifts, and the
  // panel has to survive that. Only an explicit dismiss clears it.
  let reading = $state<PinnedReading | null>(null);
  let gestureHadData = false;
  // Guards against a dismissed panel reappearing: the effect also re-runs when
  // unrelated dependencies change, and the chart still holds the last hovered
  // point. Only a genuinely new point re-latches.
  let latchedData: unknown = null;

  $effect(() => {
    if (!usePinned) {
      reading = null;
      latchedData = null;
      return;
    }
    const ctx = chartContext;
    const data = ctx?.tooltip?.data;
    if (!data || !ctx || data === latchedData) return;
    latchedData = data;
    const at = ctx.x(data) as Date;
    const series = ctx.tooltip.series as unknown as TooltipSeriesItem[];
    gestureHadData = true;
    reading = {
      at,
      groups: groupTooltipSeries([
        ...series.filter((sr) => sr.visible),
        ...discreteTooltipSeries(at),
      ]),
    };
  });

  function insideChart(e: PointerEvent): boolean {
    const target = e.target as Node | null;
    return !!target && !!chartEl?.contains(target);
  }

  function onWindowPointerDown(e: PointerEvent) {
    if (!usePinned) return;
    if (insideChart(e)) {
      gestureHadData = false;
      return;
    }
    const target = e.target as Node | null;
    if (target && panelEl?.contains(target)) return;
    reading = null;
  }

  function onWindowPointerUp(e: PointerEvent) {
    if (!usePinned || !insideChart(e)) return;
    // Nothing was read during this gesture, so the tap landed further than
    // PINNED_HIT_RADIUS from every sample. That is the in-chart dismiss.
    if (!gestureHadData) reading = null;
  }
</script>

<svelte:window onpointerdown={onWindowPointerDown} onpointerup={onWindowPointerUp} />

{#snippet status()}
  {#if history.error && !history.loaded}
    <Button variant="outline" onclick={retryHistory}
      >{m.common_try_again({}, locale.messageOptions())}</Button
    >
  {:else if !history.loaded && (history.fetching || placeholder)}
    {m.common_loading({}, locale.messageOptions())}
  {:else}
    {m.history_no_samples({}, locale.messageOptions())}
  {/if}
{/snippet}

{#if !hasSamples}
  {#if placeholder}
    {@render placeholder(status)}
  {:else}
    <div class="flex w-full {height} items-center justify-center text-sm text-muted-foreground">
      {@render status()}
    </div>
  {/if}
{:else if activeSeries.length === 0}
  <div class="flex w-full {height} items-center justify-center text-sm text-muted-foreground">
    {m.history_all_hidden({}, locale.messageOptions())}
  </div>
{:else}
  {#if lineSeries.length > 0}
    <div
      class="history-chart w-full select-none {height}"
      bind:clientWidth={chartWidth}
      bind:this={chartEl}
    >
      <ChartContainer config={chartConfig} class="h-full w-full">
        <LineChart
          bind:context={chartContext}
          data={rows}
          x={(d: Row) => d.at}
          xDomain={[from, to]}
          yNice
          series={lineSeries}
          padding={{ left: 40, bottom: 32, right: 8, top: 8 }}
          props={{
            spline: { opacity: 1 },
            highlight: { opacity: 1 },
            xAxis: { ticks: xTickCount, format: formatXTick },
            tooltip: {
              context: {
                radius: usePinned ? PINNED_HIT_RADIUS : Infinity,
                touchEvents: useTouchTooltip ? "none" : "pan-y",
              },
            },
          }}
        >
          {#snippet marks({ context })}
            <ChartClipPath>
              {#each context.series.visibleSeries as s (s.key)}
                <Spline seriesKey={s.key} opacity={1} curve={curveMonotoneX} />
              {/each}
            </ChartClipPath>
          {/snippet}
          {#snippet tooltip({ context })}
            {#if !usePinned}
              <!-- Numeric y prevents vertical flipping while x stays within the viewport. -->
              <Tooltip.Root
                {context}
                anchor={useTouchTooltip ? "bottom" : "top-left"}
                xOffset={useTouchTooltip ? 0 : 10}
                y={useTouchTooltip ? context.tooltip.y : "pointer"}
                yOffset={useTouchTooltip ? 24 : 10}
                contained={useTouchTooltip ? "window" : "container"}
                motion={useTouchTooltip ? "none" : "spring"}
              >
                {#snippet children({ data })}
                  {@const at = context.x(data) as Date}
                  {@const visible = [
                    ...context.tooltip.series.filter((s) => s.visible),
                    ...discreteTooltipSeries(at),
                  ]}
                  {@const groups = groupTooltipSeries(visible)}
                  <Tooltip.Header
                    value={at}
                    format={(d: Date) => formatTimestamp(d, me.user?.timeFormat ?? "24h")}
                  />
                  {#each groups as g, gi (g.sourceKey)}
                    {#if g.sourceName && groups.length > 1}
                      <div class="text-xs font-medium text-muted-foreground" class:mt-2={gi > 0}>
                        {g.sourceName}
                      </div>
                    {/if}
                    <Tooltip.List>
                      {#each g.items as s (s.key)}
                        <Tooltip.Item
                          label={s.label}
                          value={formatTooltipValue(s.value, s.key)}
                          color={s.color}
                          valueAlign="right"
                        />
                      {/each}
                    </Tooltip.List>
                  {/each}
                {/snippet}
              </Tooltip.Root>
            {/if}
          {/snippet}
        </LineChart>
      </ChartContainer>
    </div>
  {/if}

  {#if booleanLanes.length > 0 || textLanes.length > 0}
    <div class="mt-3 space-y-2">
      {#if lineSeries.length === 0}
        <div
          class="grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] gap-2 sm:grid-cols-[7rem_minmax(0,1fr)_4rem] sm:gap-3"
        >
          <div></div>
          <div class="relative h-5" bind:clientWidth={discreteWidth}>
            {#each discreteTicks as tick (tick.left)}
              <span
                class="absolute top-0 text-[10px] tabular-nums text-muted-foreground {tick.align ===
                'middle'
                  ? '-translate-x-1/2'
                  : tick.align === 'end'
                    ? '-translate-x-full'
                    : ''}"
                style:left={`${tick.left}%`}
              >
                {formatXTick(tick.at)}
              </span>
            {/each}
          </div>
          <div></div>
        </div>
      {/if}

      {#each booleanLanes as lane (lane.key)}
        <div
          class="grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)_4rem] sm:gap-3"
        >
          <div class="flex min-w-0 items-center gap-2 text-muted-foreground">
            <span class="size-2 shrink-0 rounded-full" style:background={lane.color}></span>
            <span class="truncate">{lane.label}</span>
          </div>
          <div class="relative h-10 overflow-hidden rounded-md bg-muted/30">
            <div class="absolute inset-x-0 top-[20%] border-t border-border/50"></div>
            <div class="absolute inset-x-0 bottom-[20%] border-t border-border/50"></div>
            {#if lane.unknownWidth > 0}
              <div
                class="absolute inset-y-0 flex items-center justify-center overflow-hidden border-r border-border/60 bg-muted/40 text-[10px] text-muted-foreground"
                style:width={`${lane.unknownWidth}%`}
                role="img"
                aria-label={m.history_unknown_before_first({}, locale.messageOptions())}
              >
                {#if lane.unknownWidth >= 10}
                  <span class="truncate px-1">
                    {m.state_unknown({}, locale.messageOptions())}
                  </span>
                {/if}
              </div>
            {/if}
            {#each lane.segments as segment, index (`${lane.key}-${index}-${segment.left}`)}
              <div
                class="absolute inset-y-0 min-w-px"
                style:left={`${segment.left}%`}
                style:width={`${segment.width}%`}
                style:background={`color-mix(in srgb, ${lane.color} ${segment.value ? 12 : 5}%, var(--card))`}
                role="img"
                aria-label={`${segment.value ? lane.trueLabel : lane.falseLabel} · ${formatTimestamp(segment.start, me.user?.timeFormat ?? "24h")} – ${formatTimestamp(segment.end, me.user?.timeFormat ?? "24h")}`}
              ></div>
            {/each}
            <svg
              class="pointer-events-none absolute inset-0 size-full"
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={lane.path}
                fill="none"
                stroke={lane.color}
                stroke-width="2"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
              />
            </svg>
            {#if hoverLeft != null && hoveredAt}
              {@const hoverValue = discreteValueAt(lane.segments, hoveredAt)}
              {#if hoverValue != null}
                <span
                  class="pointer-events-none absolute z-10 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card"
                  style:left={`${hoverLeft}%`}
                  style:top={hoverValue ? "20%" : "80%"}
                  style:background={lane.color}
                ></span>
              {/if}
            {/if}
          </div>
          <div
            class="grid h-10 grid-rows-2 items-center text-[10px] leading-none text-muted-foreground"
          >
            <span class:text-foreground={lane.currentValue === true}>{lane.trueLabel}</span>
            <span class:text-foreground={lane.currentValue === false}>{lane.falseLabel}</span>
          </div>
        </div>
      {/each}

      {#each textLanes as lane (lane.key)}
        <div
          class="grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)_4rem] sm:gap-3"
        >
          <div class="flex min-w-0 items-center gap-2 text-muted-foreground">
            <span class="size-2 shrink-0 rounded-full" style:background={lane.color}></span>
            <span class="truncate">{lane.label}</span>
          </div>
          <div class="relative h-7 overflow-hidden rounded-md bg-muted/30">
            {#if lane.unknownWidth > 0}
              <div
                class="absolute inset-y-0 flex items-center justify-center overflow-hidden border-r border-border/60 bg-muted/40 text-[10px] text-muted-foreground"
                style:width={`${lane.unknownWidth}%`}
                role="img"
                aria-label={m.history_unknown_before_first({}, locale.messageOptions())}
              >
                {#if lane.unknownWidth >= 10}
                  <span class="truncate px-1">
                    {m.state_unknown({}, locale.messageOptions())}
                  </span>
                {/if}
              </div>
            {/if}
            {#each lane.segments as segment, index (`${lane.key}-${index}-${segment.left}`)}
              <div
                class="absolute inset-y-0 flex min-w-px items-center overflow-hidden border-l border-background px-1.5 text-foreground"
                style:left={`${segment.left}%`}
                style:width={`${segment.width}%`}
                style:background={`color-mix(in srgb, ${lane.color} 12%, var(--card))`}
                role="img"
                aria-label={`${fieldLabel(segment.value)} · ${formatTimestamp(segment.start, me.user?.timeFormat ?? "24h")} – ${formatTimestamp(segment.end, me.user?.timeFormat ?? "24h")}`}
              >
                {#if segment.width >= 8}<span class="truncate">{fieldLabel(segment.value)}</span
                  >{/if}
              </div>
            {/each}
            {#if hoverLeft != null && hoveredAt && discreteValueAt(lane.segments, hoveredAt) != null}
              <span
                class="pointer-events-none absolute top-1/2 z-10 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card"
                style:left={`${hoverLeft}%`}
                style:background={lane.color}
              ></span>
            {/if}
          </div>
          <span class="truncate text-[10px] text-foreground">
            {lane.currentValue
              ? identifierLabel(lane.currentValue)
              : m.state_unknown({}, locale.messageOptions())}
          </span>
        </div>
      {/each}
    </div>
  {/if}
{/if}

{#if usePinned && reading}
  <!--
		Rendered here rather than inside the tooltip snippet so its lifetime is
		ours: that is what lets it survive the finger lifting, transition out
		instead of snapping, and be dismissed on our terms. It is viewport-fixed,
		so it never lands under the finger doing the scrubbing.
	-->
  <div
    bind:this={panelEl}
    class="fixed inset-x-0 bottom-[var(--mobile-nav-height,0px)] z-50 border-t border-border/60 bg-popover/95 px-4 pt-3 pb-24 text-popover-foreground shadow-lg backdrop-blur-sm"
    role="status"
    aria-live="polite"
    transition:fly={{ y: 24, duration: 200 }}
  >
    <div class="flex items-start justify-between gap-2">
      <p class="text-xs font-medium text-muted-foreground">
        {formatTimestamp(reading.at, me.user?.timeFormat ?? "24h")}
      </p>
      <button
        type="button"
        class="-mt-1 -mr-1 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
        aria-label={m.history_dismiss_reading({}, locale.messageOptions())}
        onclick={() => (reading = null)}
      >
        <X class="size-4" />
      </button>
    </div>
    {#each reading.groups as g, gi (g.sourceKey)}
      {#if g.sourceName && reading.groups.length > 1}
        <p class="text-xs font-medium text-muted-foreground" class:mt-2={gi > 0}>
          {g.sourceName}
        </p>
      {/if}
      <!-- One column: at phone width a label + value pair already fills the row. -->
      <ul class="mt-1 flex flex-col gap-1">
        {#each g.items as sr (sr.key)}
          <li class="flex items-center gap-2 text-sm">
            <span
              class="size-2 shrink-0 rounded-full"
              style="background: {sr.color}"
              aria-hidden="true"
            ></span>
            <span class="min-w-0 flex-1 truncate text-muted-foreground">{sr.label}</span>
            <span class="shrink-0 font-medium tabular-nums"
              >{formatTooltipValue(sr.value, sr.key)}</span
            >
          </li>
        {/each}
      </ul>
    {/each}
  </div>
{/if}

{#if showChips && hasSamples}
  <div class="mt-2 flex flex-wrap gap-1.5">
    {#each allSeries as s (s.key)}
      <HiveChip
        type={s.field}
        label={s.label}
        contactRole={s.contactRole}
        active={!disabledKeys.has(s.key)}
        onclick={() => toggle(s.key)}
      />
    {/each}
  </div>
{/if}

<style>
  .history-chart {
    -webkit-touch-callout: none;
  }

  :global(
    .lc-tooltip-item-root[data-highlighted="false"] > .lc-tooltip-item-label,
    .lc-tooltip-item-root[data-highlighted="false"] > .lc-tooltip-item-value
  ) {
    opacity: 1;
  }
</style>
