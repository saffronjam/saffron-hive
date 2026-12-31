<script lang="ts">
  import { Group } from "@lucide/svelte";
  import type { DeviceState } from "$lib/gql/graphql";
  import AnimatedIcon from "$lib/components/icons/animated-icon.svelte";
  import { isLightControlDevice, isRuntimeEnabledDevice, type Device } from "$lib/stores/devices";
  import { aggregateLightAppearance, tintCardBg } from "$lib/device-tint";
  import MarkerLightPicker from "./marker-light-picker.svelte";

  interface Props {
    activePicker?: symbol | null;
    group: { id: string; name: string; icon?: string | null };
    /** The group's resolved device list — what the marker tints and commands. */
    devices: Device[];
    x: number;
    y: number;
    /** Screen pixels per world meter; the marker keeps a constant screen size. */
    pxPerM: number;
    selected?: boolean;
    /** Render as a translucent in-flight marker while being dragged in. */
    draft?: boolean;
    /** Live map mode: tinted disc and swatch popover; no editing. */
    live?: boolean;
    /** The armed brush cannot paint this group: muted and stroke-inert. */
    inert?: boolean;
    /** Picker interaction feeds the page's preview map (anti-flicker). */
    onpreviewstate?: (partial: Partial<DeviceState>) => void;
  }

  let {
    activePicker = $bindable(null),
    group,
    devices,
    x,
    y,
    pxPerM,
    selected = false,
    draft = false,
    live = false,
    inert = false,
    onpreviewstate,
  }: Props = $props();

  const muted = $derived(devices.every((d) => !isRuntimeEnabledDevice(d) || !d.available));

  const appearance = $derived(aggregateLightAppearance(devices));
  const tintBase = $derived(appearance.dominantColor);
  const tintStrength = $derived(appearance.tintStrength);
  const discFill = $derived(
    live && tintBase && tintStrength > 0
      ? tintCardBg(tintBase, Math.round(20 + 45 * tintStrength))
      : "var(--card)",
  );
</script>

<g
  transform="translate({x} {y}) scale({1 / pxPerM})"
  data-plan-hit={draft ? undefined : "marker"}
  data-group-id={group.id}
  class="transition-opacity duration-200 {muted || inert ? 'opacity-60' : ''} {draft
    ? 'opacity-70'
    : ''}"
>
  <circle
    r="14"
    style="fill: {discFill}; transition: fill 300ms ease"
    stroke={selected ? "var(--primary)" : "var(--border)"}
    stroke-width={selected ? 2 : 1}
  />
  <foreignObject x="-8" y="-8" width="16" height="16" class="pointer-events-none">
    <div class="flex h-4 w-4 items-center justify-center text-foreground">
      <AnimatedIcon icon={group.icon} class="size-4">
        {#snippet fallback()}<Group class="size-4" />{/snippet}
      </AnimatedIcon>
    </div>
  </foreignObject>

  {#if live && !draft && devices.some(isLightControlDevice)}
    <MarkerLightPicker
      type="group"
      id={group.id}
      name={group.name}
      {devices}
      {tintBase}
      bind:activePicker
      {onpreviewstate}
    />
  {/if}
</g>
