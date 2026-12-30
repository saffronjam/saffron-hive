<script lang="ts">
  import type { LightZone } from "$lib/gql/graphql";
  import { kelvinToRgb } from "$lib/device-tint";
  import { zoneHex } from "$lib/pattern";

  let {
    zones,
    strength,
    fill = 100,
  }: {
    zones: LightZone[];
    strength: number;
    fill?: number;
  } = $props();

  const gradient = $props.id();
  const peak = $derived(zones.reduce((max, zone) => Math.max(max, zone.brightness), 0));

  function color(zone: LightZone) {
    if (zone.saturation || !zone.kelvin) return zoneHex(zone, false);
    const { r, g, b } = kelvinToRgb(zone.kelvin);
    return `rgb(${r} ${g} ${b})`;
  }
</script>

<svg
  aria-hidden="true"
  class="pointer-events-none absolute inset-0 -z-10 h-full"
  style:width={fill + "%"}
>
  <defs>
    <linearGradient id={gradient}>
      {#each zones as zone, i}
        <stop
          offset={i / Math.max(1, zones.length - 1)}
          stop-color={color(zone)}
          stop-opacity={peak ? 0.5 * strength * Math.sqrt(zone.brightness / peak) : 0}
        />
      {/each}
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill={`url(#${gradient})`} />
</svg>

<style>
  @media (prefers-reduced-motion: no-preference) {
    svg {
      transition: width 300ms linear;
    }
    stop {
      transition:
        stop-color 180ms linear,
        stop-opacity 180ms linear;
    }
  }
</style>
