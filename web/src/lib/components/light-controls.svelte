<script lang="ts">
  import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card/index.js";
  import { onDestroy } from "svelte";
  import { rgbToXy } from "$lib/color";
  import { throttle, flushThrottle, type Throttle } from "$lib/throttle";
  import { createConfirmationHold } from "$lib/utils/confirmation-hold";
  import BulkBrightnessSlider from "./bulk-brightness-slider.svelte";
  import LightColorPicker from "$lib/components/light-color-picker.svelte";
  import { deviceSceneCapabilities, type Device, type DeviceState } from "$lib/stores/devices";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { formatPercent } from "$lib/i18n/format";

  interface CommandInput {
    on?: boolean;
    brightness?: number;
    colorTemp?: number;
    color?: { r: number; g: number; b: number; x: number; y: number };
  }

  interface Props {
    device: Device;
    lightState: DeviceState;
    oncommand: (input: CommandInput) => void;
  }

  let { device, lightState, oncommand }: Props = $props();

  const brightnessHold = createConfirmationHold<number>({ matches: (a, b) => a === b });
  let localBrightness = $state(127);
  $effect(() => {
    const value = lightState.brightness;
    if (value != null && !brightnessHold.shouldSuppress(value)) localBrightness = value;
  });

  function send(input: CommandInput) {
    oncommand(lightState.on ? input : { ...input, on: true });
  }

  function channel() {
    const timer: Throttle = { lastSent: 0, trailing: null };
    let pending: CommandInput | undefined;
    function fire() {
      if (pending) send(pending);
      pending = undefined;
    }
    onDestroy(() => flushThrottle(timer));
    return {
      change(input: CommandInput) {
        pending = input;
        throttle(timer, fire);
      },
      commit() {
        if (!pending) return;
        flushThrottle(timer);
        fire();
      },
    };
  }

  const wheel = channel();
  const level = channel();
  onDestroy(() => brightnessHold.reset());

  function handleBrightnessChange(value: number) {
    brightnessHold.hold(value);
    localBrightness = value;
    level.change({ brightness: value });
  }

  function handleColorChange(color: { r: number; g: number; b: number }) {
    wheel.change({ color: { ...color, ...rgbToXy(color.r, color.g, color.b) } });
  }

  const brightnessPercent = $derived(Math.round((localBrightness / 254) * 100));

  const caps = $derived(deviceSceneCapabilities(device));
  const hasColor = $derived(caps.hasColor || lightState.color != null);
  const hasColorTemp = $derived(caps.hasColorTemp || lightState.colorTemp != null);
</script>

{#if hasColor || hasColorTemp || lightState.brightness != null}
  <div class="space-y-4">
    {#if hasColor || hasColorTemp}
      <Card>
        <CardHeader>
          <CardTitle>{m.device_color({}, locale.messageOptions())}</CardTitle>
        </CardHeader>
        <CardContent>
          <LightColorPicker
            target={{ type: "device", id: device.id, devices: [device] }}
            color={lightState.color ?? null}
            colorTemp={lightState.colorTemp ?? null}
            {hasColor}
            {hasColorTemp}
            hasBrightness={lightState.brightness != null}
            brightness={localBrightness}
            oncolorchange={handleColorChange}
            ontempchange={(colorTemp) => wheel.change({ colorTemp })}
            oncommit={() => {
              wheel.commit();
              level.commit();
            }}
            onbrightnesschange={handleBrightnessChange}
          />
        </CardContent>
      </Card>
    {:else if lightState.brightness != null}
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <CardTitle>{m.device_brightness({}, locale.messageOptions())}</CardTitle>
            <span class="text-sm tabular-nums text-muted-foreground">
              {formatPercent(brightnessPercent / 100)}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <BulkBrightnessSlider
            devices={[device]}
            bind:value={localBrightness}
            onbrightness={(brightness) => send({ brightness })}
          />
        </CardContent>
      </Card>
    {/if}
  </div>
{/if}
