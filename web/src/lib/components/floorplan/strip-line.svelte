<script lang="ts">
  import { straightPath, zonePositions, type StripPoint } from "$lib/strip-path";
  import { zoneHex } from "$lib/pattern";
  import type { Device } from "$lib/gql/graphql";
  let {
    device,
    path,
    x,
    y,
    pxPerM,
  }: { device: Device; path?: StripPoint[]; x: number; y: number; pxPerM: number } = $props();
  const positions = $derived(
    zonePositions(
      path?.length ? path : straightPath(),
      device.capabilities.find((c) => c.name === "multizone")?.valueMax ?? 0,
    ),
  );
</script>

<g transform={"translate(" + x + " " + y + ")"} pointer-events="none" stroke-linecap="round">
  {#each positions as point, i}
    {@const next = positions[i + 1] ?? point}
    {@const zone = device.state?.zones?.[i]}
    {@const color = zone && device.state?.on ? zoneHex(zone) : "var(--muted-foreground)"}
    {#if zone && device.state?.on}
      <line
        x1={point.x}
        y1={point.y}
        x2={next.x}
        y2={next.y}
        stroke={color}
        stroke-width={15 / pxPerM}
        opacity=".22"
      />
    {/if}
    <line
      x1={point.x}
      y1={point.y}
      x2={next.x}
      y2={next.y}
      stroke={color}
      stroke-width={5 / pxPerM}
    />
  {/each}
</g>
