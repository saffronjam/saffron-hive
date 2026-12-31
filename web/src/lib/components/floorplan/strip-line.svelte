<script lang="ts">
  import type { GlowView } from "$lib/floorplan/glow";

  let { points, pxPerM }: { points: GlowView[]; pxPerM: number } = $props();
</script>

<g pointer-events="none" stroke-linecap="round">
  {#each points as point, i}
    {@const next = points[i + 1] ?? point}
    {@const { r, g, b } = point.rgb}
    {@const color = point.opacity > 0 ? `rgb(${r} ${g} ${b})` : "var(--muted-foreground)"}
    {#if point.opacity > 0}
      <line
        x1={point.x}
        y1={point.y}
        x2={next.x}
        y2={next.y}
        stroke={color}
        stroke-width={15 / pxPerM}
        opacity={0.22 * point.opacity}
      />
    {/if}
    <line
      x1={point.x}
      y1={point.y}
      x2={next.x}
      y2={next.y}
      stroke={color}
      stroke-width={5 / pxPerM}
      opacity={point.opacity || 1}
    />
  {/each}
</g>
