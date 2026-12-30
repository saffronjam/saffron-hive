<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Palette,
    Pause,
    Play,
    Plus,
    Redo2,
    Trash2,
    Undo2,
  } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import type { PatternInput } from "$lib/gql/graphql";
  import {
    capturedPattern,
    cleanPattern,
    defaultPattern,
    frame,
    gradients,
    moveStop,
    stopPercent,
    zoneHex,
  } from "$lib/pattern";
  import { hexToRgb } from "$lib/device-tint";
  import { formatColor } from "$lib/automation-dsl/values";
  import { HistoryStack } from "$lib/stores/history.svelte";
  import { isEditableTarget } from "$lib/utils/keyboard";
  import { Button } from "./ui/button/index.js";
  import { Input } from "./ui/input/index.js";
  import { Slider } from "./ui/slider/index.js";
  import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover/index.js";
  import NumberInput from "./number-input.svelte";
  import SegmentedControl from "./segmented-control.svelte";
  import HiveColorSwatch from "./hive-color-swatch.svelte";
  import ColorPicker from "./color-picker.svelte";
  import PatternSettings from "./pattern-settings.svelte";
  import PatternStopRail from "./pattern-stop-rail.svelte";

  let {
    pattern = $bindable(),
    count = 24,
    animated = true,
    nameField,
  }: { pattern: PatternInput; count?: number; animated?: boolean; nameField?: Snippet } = $props();
  const opts = $derived(locale.messageOptions());
  let painting = $state(untrack(() => pattern.stops.length > 12));
  let first = $state(0),
    last = $state(0),
    dragging = false;
  let selected = $state(0);
  let presetsOpen = $state(false);
  let pickerOpen = $state(false);
  let editing = $state(false);
  let root: HTMLDivElement;
  const history = new HistoryStack<PatternInput>();
  $effect(() => {
    if (editing) return;
    const snapshot = cleanPattern(pattern);
    untrack(() => {
      if (JSON.stringify(snapshot) !== JSON.stringify(history.current)) history.push(snapshot);
    });
  });
  function step(back: boolean) {
    const p = back ? history.undo() : history.redo();
    if (p) {
      selected = Math.min(selected, p.stops.length - 1);
      pattern = cleanPattern(p);
    }
  }
  function shortcut(e: KeyboardEvent) {
    if (!(e.target instanceof Node) || !root.contains(e.target)) return;
    if (isEditableTarget(e.target) || !(e.metaKey || e.ctrlKey)) return;
    const k = e.key.toLowerCase();
    if (k !== "z" && k !== "y") return;
    e.preventDefault();
    e.stopPropagation();
    step(k === "z" && !e.shiftKey);
  }
  function endDrag() {
    editing = false;
    dragging = false;
  }

  let paused = $state<boolean>();
  let phase = $state(0.5);
  const stopped = $derived(paused ?? prefersReducedMotion.current);
  const moving = $derived(animated && !painting && pattern.motion !== "static");
  $effect(() => {
    if (!moving || stopped) return;
    const speed = pattern.speed;
    const start = performance.now() - untrack(() => phase) * speed * 1000;
    const timer = setInterval(() => (phase = ((performance.now() - start) / 1000 / speed) % 1), 50);
    return () => clearInterval(timer);
  });
  const zones = $derived(frame(moving ? pattern : { ...pattern, motion: "static" }, count, phase));
  const low = $derived(Math.min(first, last)),
    high = $derived(Math.max(first, last));
  const raw = $derived(frame({ ...pattern, brightness: 1, motion: "static" }, count));
  const stop = $derived(pattern.stops[selected]);
  const position = $derived(stopPercent(stop.position));
  const color = $derived(painting ? zoneHex(raw[low], false) : stop.color);
  const rgb = $derived(hexToRgb(color));
  function paint(color?: string, brightness?: number) {
    const stops = capturedPattern(raw).stops;
    for (let i = low; i <= high; i++) {
      if (color) stops[i].color = color;
      if (brightness != null) stops[i].brightness = brightness;
    }
    selected = low;
    pattern = { ...pattern, stops, reverse: false, mirror: false, repeat: 1 };
  }
  function setColor(value: string) {
    if (painting) paint(value);
    else stop.color = value;
  }
  function add() {
    let index = 1;
    for (let i = 2; i < pattern.stops.length; i++)
      if (
        pattern.stops[i].position - pattern.stops[i - 1].position >
        pattern.stops[index].position - pattern.stops[index - 1].position
      )
        index = i;
    pattern.stops.splice(index, 0, {
      position: (pattern.stops[index].position + pattern.stops[index - 1].position) / 2,
      color: "#ffffff",
      brightness: 1,
    });
    selected = index;
  }
  function remove() {
    pattern.stops.splice(selected, 1);
    selected = Math.min(selected, pattern.stops.length - 1);
  }
</script>

<svelte:window
  onkeydown={shortcut}
  onpointerdowncapture={(e) => {
    if (pickerOpen || (e.target instanceof Node && root.contains(e.target))) editing = true;
  }}
  onpointerup={endDrag}
  onpointercancel={endDrag}
  onblur={endDrag}
/>

<div
  class={[
    "grid min-w-0 gap-4 text-sm",
    animated && "items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]",
  ]}
  bind:this={root}
>
  {#if nameField}<div class="min-w-0 lg:col-start-2">{@render nameField()}</div>{/if}
  <div
    class={[
      "@container grid min-w-0 gap-4",
      animated && "lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:gap-5",
    ]}
  >
    <section
      class={[
        "grid min-w-0 gap-3",
        animated && "rounded-lg bg-card p-4 shadow-card @lg:gap-5 @lg:p-5",
      ]}
    >
      <div class="flex min-h-8 flex-wrap items-center gap-2">
        {#if animated}<h2 class="text-base font-semibold">{m.pattern_preview({}, opts)}</h2>{/if}
        <span class="text-sm text-muted-foreground">{m.pattern_zone_count({ count }, opts)}</span>
        {#if moving}
          {@const label = stopped ? m.pattern_play({}, opts) : m.pattern_pause({}, opts)}
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={label}
            onclick={() => (paused = !stopped)}
          >
            {#if stopped}<Play />{:else}<Pause />{/if}
          </Button>
        {/if}
      </div>
      <div
        class={[
          "flex touch-none overflow-hidden",
          count <= 96 && "gap-px",
          animated ? "h-16 @lg:h-24" : "h-12",
        ]}
      >
        {#each zones as z, i}
          <button
            type="button"
            aria-label={m.pattern_zone({ index: i + 1 }, opts)}
            aria-pressed={painting && i >= low && i <= high}
            class="group relative min-w-0 flex-1 touch-none cursor-pointer overflow-clip outline-none select-none first:rounded-l-md last:rounded-r-md"
            onpointerdown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return;
              painting = true;
              dragging = true;
              if (!e.shiftKey) first = i;
              last = i;
              if (e.currentTarget.hasPointerCapture(e.pointerId))
                e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onpointerenter={() => {
              if (dragging) last = i;
            }}
            onclick={(e) => {
              if (e.detail === 0) {
                painting = true;
                if (!e.shiftKey) first = i;
                last = i;
              }
            }}
          >
            <span
              class="pointer-events-none absolute inset-0 rounded-[inherit] border-white bg-clip-padding group-aria-pressed:border-2 group-focus-visible:border-2"
              style:background-color={zoneHex(z)}
            ></span>
          </button>
        {/each}
      </div>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span class="font-medium">{m.pattern_master({}, opts)}</span>
        {@render brightness(
          m.pattern_master({}, opts),
          pattern.brightness,
          (v) => (pattern.brightness = v),
        )}
      </div>
    </section>
    <section
      class={[
        "grid min-w-0 gap-4",
        animated && "rounded-lg bg-card p-4 shadow-card @lg:p-5 @lg:gap-5",
      ]}
    >
      <div class="flex flex-wrap items-center gap-2">
        <div class="flex gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            disabled={!history.canUndo}
            aria-label={m.map_undo({}, opts)}
            onclick={() => step(true)}><Undo2 /></Button
          >
          <Button
            size="icon-sm"
            variant="ghost"
            disabled={!history.canRedo}
            aria-label={m.map_redo({}, opts)}
            onclick={() => step(false)}><Redo2 /></Button
          >
        </div>
        <SegmentedControl
          value={painting ? "paint" : "gradient"}
          onchange={(value) => (painting = value === "paint")}
          options={[
            { value: "gradient", label: m.pattern_gradient({}, opts) },
            { value: "paint", label: m.pattern_paint({}, opts) },
          ]}
        />
        <Popover bind:open={presetsOpen}>
          <PopoverTrigger>
            {#snippet child({ props })}
              <Button
                {...props}
                variant="outline"
                size="sm"
                class="ml-auto"
                aria-label={m.pattern_presets({}, opts)}
              >
                <Palette /><span class="hidden @sm:inline">{m.pattern_presets({}, opts)}</span
                ><ChevronDown class="size-3.5 text-muted-foreground" />
              </Button>
            {/snippet}
          </PopoverTrigger>
          <PopoverContent align="end" class="w-56 gap-1 p-1.5">
            {#each gradients as { colors, label }}
              <Button
                variant="ghost"
                class="justify-start gap-3"
                onclick={() => {
                  selected = 0;
                  pattern.stops = defaultPattern(colors).stops;
                  presetsOpen = false;
                  painting = false;
                }}
              >
                <span
                  class="h-4 w-20 rounded-full"
                  style:background={"linear-gradient(90deg," + colors.join(",") + ")"}
                ></span>
                {label({}, opts)}
              </Button>
            {/each}
          </PopoverContent>
        </Popover>
      </div>
      {#if painting}
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-medium tabular-nums"
            >{low === high
              ? m.pattern_zone({ index: low + 1 }, opts)
              : m.pattern_positions({}, opts) + " " + (low + 1) + "–" + (high + 1)}</span
          >
          <Button
            variant="outline"
            size="sm"
            onclick={() => {
              first = 0;
              last = count - 1;
            }}>{m.shared_select_all({}, opts)}</Button
          >
        </div>
        <p class="text-sm text-muted-foreground">{m.pattern_paint_hint({}, opts)}</p>
      {:else}
        <PatternStopRail bind:stops={pattern.stops} bind:selected />
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="-ml-2 flex items-center gap-1">
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label={m.pattern_prev_stop({}, opts)}
              disabled={selected === 0}
              onclick={() => selected--}><ChevronLeft /></Button
            >
            <span class="font-medium tabular-nums"
              >{m.pattern_selected(
                { index: selected + 1, total: pattern.stops.length },
                opts,
              )}</span
            >
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label={m.pattern_next_stop({}, opts)}
              disabled={selected === pattern.stops.length - 1}
              onclick={() => selected++}><ChevronRight /></Button
            >
          </div>
          <div class="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={pattern.stops.length >= 4096}
              aria-label={m.pattern_add({}, opts)}
              onclick={add}
            >
              <Plus /><span class="hidden @xs:inline">{m.pattern_add({}, opts)}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              class="text-muted-foreground hover:text-destructive"
              disabled={pattern.stops.length <= 2}
              aria-label={m.pattern_remove_stop({}, opts)}
              onclick={remove}><Trash2 /></Button
            >
          </div>
        </div>
      {/if}
      <div class="flex flex-wrap items-end gap-4">
        <div class="grid flex-auto gap-1.5 @lg:flex-none">
          <span class="font-medium">{m.field_color({}, opts)}</span>
          <Popover bind:open={pickerOpen}>
            <PopoverTrigger>
              {#snippet child({ props })}
                <Button
                  {...props}
                  variant="outline"
                  class="justify-between gap-2 tabular-nums"
                  aria-label={m.field_color({}, opts)}
                >
                  <HiveColorSwatch {color} />{color.toUpperCase()}<ChevronDown
                    class="size-3.5 text-muted-foreground"
                  />
                </Button>
              {/snippet}
            </PopoverTrigger>
            <PopoverContent
              align="start"
              class="w-60 gap-3 p-3"
              aria-label={m.field_color({}, opts)}
            >
              {#if rgb && pickerOpen}
                <ColorPicker
                  {...rgb}
                  compact
                  showPreview={false}
                  onchange={(value) => setColor(formatColor(value))}
                />
                <div class="flex items-center gap-3">
                  <HiveColorSwatch {color} />
                  <Input
                    aria-label={m.pattern_hex({}, opts)}
                    value={color.toUpperCase()}
                    maxlength={7}
                    onkeydown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        e.currentTarget.blur();
                      }
                    }}
                    onchange={(e) => {
                      const parsed = hexToRgb(e.currentTarget.value);
                      if (parsed) setColor(formatColor(parsed));
                      e.currentTarget.value = color.toUpperCase();
                    }}
                  />
                </div>
              {/if}
            </PopoverContent>
          </Popover>
        </div>
        {#if !painting}
          <label class="grid w-24 gap-1.5 font-medium">
            {m.pattern_position({}, opts)}
            <span class="relative">
              <NumberInput
                class="pr-7 tabular-nums"
                value={position}
                min={stopPercent(pattern.stops[selected - 1]?.position ?? 0)}
                max={stopPercent(pattern.stops[selected + 1]?.position ?? 1)}
                allowDecimal
                onValueChange={(v) => {
                  if (v !== null && v !== position) moveStop(pattern.stops, selected, v / 100);
                }}
              />
              <span
                class="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground"
                >%</span
              >
            </span>
          </label>
        {/if}
        <div class="grid min-w-36 flex-1 gap-1.5">
          <span class="font-medium">{m.field_brightness({}, opts)}</span>
          {@render brightness(
            m.field_brightness({}, opts),
            painting ? raw[low].brightness : stop.brightness,
            (v) => {
              if (painting) paint(undefined, v);
              else stop.brightness = v;
            },
          )}
        </div>
      </div>
    </section>
  </div>
  <div class={["grid min-w-0 content-start gap-5", animated && "lg:col-start-2 lg:row-start-2"]}>
    <PatternSettings bind:pattern {animated} />
  </div>
</div>

{#snippet brightness(label: string, value: number, onchange: (v: number) => void)}
  <div class="flex h-9 min-w-32 flex-1 items-center gap-3">
    <Slider
      type="single"
      class="h-full"
      aria-label={label}
      min={0}
      max={1}
      step={0.01}
      {value}
      onValueChange={onchange}
    />
    <span class="w-11 shrink-0 text-right text-muted-foreground tabular-nums"
      >{Math.round(value * 100)}%</span
    >
  </div>
{/snippet}
