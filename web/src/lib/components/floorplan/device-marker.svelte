<script lang="ts">
  import ChargingIndicator from "$lib/components/charging-indicator.svelte";
  import { deviceChargeState } from "$lib/device-charging";
  import type { Device, DeviceState } from "$lib/gql/graphql";
  import HiveIcon from "$lib/components/hive-icon.svelte";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import { isLightControlDevice } from "$lib/stores/devices";
  import { me } from "$lib/stores/me.svelte";
  import {
    aggregateSensorReadings,
    brightnessToTintStrength,
    deviceTintBase,
    tintCardBg,
  } from "$lib/device-tint";
  import { deviceDisplayName } from "$lib/utils";
  import MarkerLightPicker from "./marker-light-picker.svelte";

  interface Props {
    activePicker?: symbol | null;
    device: Device;
    x: number;
    y: number;
    /** Screen pixels per world meter; the marker keeps a constant screen size. */
    pxPerM: number;
    selected?: boolean;
    /** Render as a translucent in-flight marker while being dragged in. */
    draft?: boolean;
    /** Live map mode: tinted disc, swatch popover, sensor chip; no editing. */
    live?: boolean;
    /** The armed brush cannot paint this device: muted and stroke-inert. */
    inert?: boolean;
    /** Whether a sensor shows its reading chip; connectivity hides it. */
    showReading?: boolean;
    /** Picker interaction feeds the page's preview map (anti-flicker). */
    onpreviewstate?: (partial: Partial<DeviceState>) => void;
  }

  let {
    activePicker = $bindable(null),
    device,
    x,
    y,
    pxPerM,
    selected = false,
    draft = false,
    live = false,
    inert = false,
    showReading = true,
    onpreviewstate,
  }: Props = $props();

  const muted = $derived(device.disabled || !device.available);

  const tintBase = $derived(deviceTintBase(device));
  const tintStrength = $derived(
    device.state?.on
      ? brightnessToTintStrength(device.state?.brightness ?? device.displayBrightness)
      : 0,
  );
  const discFill = $derived(
    live && tintBase && tintStrength > 0
      ? tintCardBg(tintBase, Math.round(20 + 45 * tintStrength))
      : "var(--card)",
  );

  const isSensor = $derived(device.type === "sensor");
  const reading = $derived(
    live && showReading && isSensor
      ? (aggregateSensorReadings([device], me.user?.temperatureUnit ?? "celsius", {
          includeGeneralContact: true,
        })[0] ?? null)
      : null,
  );
</script>

<g
  transform="translate({x} {y}) scale({1 / pxPerM})"
  data-plan-hit={draft ? undefined : "marker"}
  data-device-id={device.id}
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
  <ChargingIndicator state={deviceChargeState(device)} radius={14} />
  <foreignObject x="-8" y="-8" width="16" height="16" class="pointer-events-none">
    <div class="flex h-4 w-4 items-center justify-center text-foreground">
      <HiveIcon
        type={device.type}
        contactRole={device.roles.contact}
        iconOverride={device.icon}
        class="size-4"
      />
    </div>
  </foreignObject>

  {#if live && !draft && isLightControlDevice(device)}
    <MarkerLightPicker
      type="device"
      id={device.id}
      name={deviceDisplayName(device)}
      devices={[device]}
      {tintBase}
      bind:activePicker
      {onpreviewstate}
    />
  {/if}

  {#if reading}
    <foreignObject x="-45" y="17" width="90" height="28" class="pointer-events-none">
      <div class="flex justify-center">
        <HiveChip
          type={reading.field}
          label="{reading.value} {reading.unit}"
          contactRole={device.roles.contact}
        />
      </div>
    </foreignObject>
  {/if}
</g>
