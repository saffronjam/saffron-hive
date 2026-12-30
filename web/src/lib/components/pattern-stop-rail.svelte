<script lang="ts">
  import type { PatternStopInput } from "$lib/gql/graphql";
  import { moveStop, stopPercent } from "$lib/pattern";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  let {
    stops = $bindable(),
    selected = $bindable(),
  }: {
    stops: PatternStopInput[];
    selected: number;
  } = $props();

  let rail: HTMLDivElement;
  let drag: { x: number; position: number; width: number } | null = null;
  const gradient = $derived(
    "linear-gradient(90deg, " +
      stops.map((s) => s.color + " " + s.position * 100 + "%").join(", ") +
      ")",
  );

  function keydown(event: KeyboardEvent, i: number) {
    const step = event.shiftKey ? 0.1 : 0.01;
    const position = stops[i].position;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        moveStop(stops, i, position - step);
        break;
      case "ArrowRight":
      case "ArrowUp":
        moveStop(stops, i, position + step);
        break;
      case "Home":
        moveStop(stops, i, 0);
        break;
      case "End":
        moveStop(stops, i, 1);
        break;
      default:
        return;
    }
    event.preventDefault();
  }
</script>

<div class="mx-4 flex h-11 items-center">
  <div bind:this={rail} class="relative h-3 w-full rounded-full" style:background={gradient}>
    {#each stops as stop, i}
      <div
        role="slider"
        tabindex="0"
        aria-label={m.pattern_stop({ index: i + 1 }, locale.messageOptions())}
        aria-valuemin={stopPercent(stops[i - 1]?.position ?? 0)}
        aria-valuemax={stopPercent(stops[i + 1]?.position ?? 1)}
        aria-valuenow={stopPercent(stop.position)}
        class="absolute top-1/2 grid h-9 max-w-9 grid-cols-1 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-ring cursor-grab active:cursor-grabbing"
        style:width={100 / (stops.length - 1) + "%"}
        class:z-10={i === selected}
        style:left={stop.position * 100 + "%"}
        onfocus={() => (selected = i)}
        onkeydown={(e) => keydown(e, i)}
        onpointerdown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          selected = i;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag = { x: e.clientX, position: stop.position, width: rail.clientWidth };
        }}
        onpointermove={(e) => {
          if (!drag || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          if (e.clientX === drag.x) stop.position = drag.position;
          else moveStop(stops, i, drag.position + (e.clientX - drag.x) / drag.width);
        }}
        onlostpointercapture={() => (drag = null)}
      >
        <span
          class={[
            "rounded-full border-2 border-white shadow-sm transition-[width,height] duration-150 motion-reduce:transition-none",
            i === selected ? "size-7" : "size-5 max-w-[90%]",
          ]}
          style:background-color={stop.color}
        ></span>
      </div>
    {/each}
  </div>
</div>
