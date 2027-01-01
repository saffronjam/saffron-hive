<script lang="ts">
  import type { Component } from "svelte";
  import { deviceDisplayName } from "$lib/utils";
  import EntityCard from "$lib/components/entity-card.svelte";
  import { controlIntents } from "$lib/stores/control-intents.svelte";
  import BulkBrightnessSlider from "$lib/components/bulk-brightness-slider.svelte";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import AnimatedIcon from "$lib/components/icons/animated-icon.svelte";
  import { compatibleEffects } from "$lib/effect-controls";
  import LightColorPicker from "$lib/components/light-color-picker.svelte";
  import DashboardLightCard from "$lib/components/dashboard-light-card.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover/index.js";
  import { Lightbulb, Maximize2 } from "@lucide/svelte";
  import { throttle, flushThrottle, type Throttle } from "$lib/throttle";
  import { markPopoverDismissed, popoverDismissedRecently } from "$lib/popover-guard";
  import { onDestroy } from "svelte";
  import {
    aggregateLightAppearance,
    lightTintTransitionSeconds,
    rememberedLightPalette,
  } from "$lib/device-tint";
  import { isLightControlDevice, type Device } from "$lib/stores/devices";
  import { type Client } from "@urql/svelte";
  import {
    commitGroupBrightness,
    commitGroupColor,
    commitGroupTemp,
    commitGroupToggle,
    groupPower,
  } from "$lib/group-commands";
  import { haptics } from "$lib/stores/haptics.svelte";
  import { CommandTargetType } from "$lib/gql/graphql";
  import { compareLocalized } from "$lib/i18n/format";
  import { m } from "$lib/i18n/messages";

  interface Entity {
    id: string;
    name: string;
    icon?: string | null;
  }

  interface Props {
    entity: Entity;
    devices: Device[];
    isGroup: boolean;
    fallbackIcon?: Component;
    client: Client;
    class?: string;
    explicitControls?: boolean;
  }

  let {
    entity,
    devices: members,
    isGroup,
    fallbackIcon,
    client,
    class: extraClass = "",
    explicitControls = false,
  }: Props = $props();
  const devices = $derived(members.filter(isLightControlDevice));
  const commandTarget = $derived(
    isGroup && devices.length === members.length
      ? { targetType: CommandTargetType.Group, targetId: entity.id }
      : undefined,
  );

  const FallbackIcon = $derived(fallbackIcon ?? Lightbulb);

  const sortedDevices = $derived(
    [...devices].sort((a, b) => compareLocalized(deviceDisplayName(a), deviceDisplayName(b))),
  );
  const onOffDevices = $derived(
    devices.filter((d) => d.capabilities.some((c) => c.name === "on_off")),
  );
  const power = $derived(groupPower(devices));
  const isOn = $derived(
    isGroup ? power.on : controlIntents.devices(onOffDevices).some((d) => d.state?.on),
  );

  const dimmableLights = $derived(
    devices.filter((d) => d.type === "light" && d.state?.brightness != null),
  );
  const onLights = $derived(controlIntents.devices(dimmableLights).filter((d) => d.state?.on));
  const avgBrightness = $derived.by((): number => {
    if (onLights.length === 0) return 0;
    let sum = 0;
    for (const d of onLights) sum += d.state!.brightness!;
    return sum / onLights.length;
  });

  let previewBrightness = $state<number | null>(null);
  let interactingTimer: ReturnType<typeof setTimeout> | null = null;
  const INTERACT_COOLDOWN_MS = 1500;
  const appearance = $derived(
    aggregateLightAppearance(
      controlIntents.devices(isGroup ? power.targets : devices),
      previewBrightness == null ? {} : { brightnessPreview: previewBrightness },
    ),
  );
  const tintColors = $derived(appearance.colors);
  const inactiveTintColors = $derived(rememberedLightPalette(devices));
  const tintStrength = $derived(appearance.tintStrength);
  const tintTransitionSeconds = $derived(lightTintTransitionSeconds(devices));

  function noteInteract() {
    if (interactingTimer) clearTimeout(interactingTimer);
    interactingTimer = setTimeout(() => {
      interactingTimer = null;
      previewBrightness = null;
    }, INTERACT_COOLDOWN_MS);
  }
  onDestroy(() => {
    if (interactingTimer) clearTimeout(interactingTimer);
    flushThrottle(brightnessThrottle);
    flushThrottle(colorThrottle);
    flushThrottle(tempThrottle);
  });

  const brightnessFill = $derived(appearance.hasDimmable ? appearance.outputRatio : null);
  const brightnessActive = $derived(appearance.active);

  const brightnessThrottle: Throttle = { lastSent: 0, trailing: null };

  const dragOpts = $derived({
    initial: () => (isOn ? avgBrightness : 0),
    onpreview: (v: number) => {
      if (interactingTimer) clearTimeout(interactingTimer);
      interactingTimer = null;
      previewBrightness = v;
      throttle(brightnessThrottle, () => commitGroupBrightness(client, devices, v, commandTarget));
    },
    oncommit: (v: number) => {
      flushThrottle(brightnessThrottle);
      commitGroupBrightness(client, devices, v, commandTarget);
      previewBrightness = v;
      noteInteract();
    },
    enabled: () => dimmableLights.length > 0,
  });

  const hasColor = $derived(devices.some((d) => d.capabilities.some((c) => c.name === "color")));
  const hasColorTemp = $derived(
    devices.some((d) => d.capabilities.some((c) => c.name === "color_temp")),
  );
  const hasPicker = $derived(hasColor || hasColorTemp || compatibleEffects(devices).length > 0);

  const aggregatedColor = $derived.by((): { r: number; g: number; b: number } | null => {
    const onWithColor = devices.find((d) => d.state?.on && d.state?.color);
    if (!onWithColor?.state?.color) return null;
    const c = onWithColor.state.color;
    return { r: c.r, g: c.g, b: c.b };
  });

  const aggregatedTemp = $derived.by((): number | null => {
    const onWithTemp = devices.find((d) => d.state?.on && d.state?.colorTemp != null);
    return onWithTemp?.state?.colorTemp ?? null;
  });

  let pickerOpen = $state(false);

  const colorThrottle: Throttle = { lastSent: 0, trailing: null };
  const tempThrottle: Throttle = { lastSent: 0, trailing: null };
  $effect(() => {
    if (!controlIntents.has(devices, "power")) return;
    previewBrightness = null;
    flushThrottle(brightnessThrottle);
    flushThrottle(colorThrottle);
    flushThrottle(tempThrottle);
  });

  function handleColorChange(c: { r: number; g: number; b: number }) {
    throttle(colorThrottle, () => commitGroupColor(client, devices, c, commandTarget));
  }
  function handleTempChange(mired: number) {
    throttle(tempThrottle, () => commitGroupTemp(client, devices, mired, commandTarget));
  }

  async function handleToggle(_entity: typeof entity, event: MouseEvent | KeyboardEvent) {
    if (popoverDismissedRecently() || (isGroup && !power.targets.length)) return;
    haptics.play("selection", event);
    await setOn(!isOn);
  }

  async function setOn(next: boolean) {
    await commitGroupToggle(client, devices, next, commandTarget, isGroup ? "aggregate" : "direct");
  }

  let popoverOpen = $state(false);

  function onPopoverChange(open: boolean) {
    if (!open) markPopoverDismissed();
  }
</script>

<EntityCard
  {entity}
  fallbackIcon={FallbackIcon}
  tintZones={devices.length === 1 ? controlIntents.device(devices[0]).state?.zones : null}
  tintColors={tintColors.length > 0 ? tintColors : null}
  inactiveTintColors={inactiveTintColors.length > 0 ? inactiveTintColors : null}
  {tintStrength}
  {tintTransitionSeconds}
  tintInactive={!brightnessActive}
  brightnessFill={explicitControls ? null : brightnessFill}
  dragOpts={explicitControls ? undefined : dragOpts}
  readOnly
  size="sm"
  pressFeedback={!explicitControls}
  onclick={explicitControls ? undefined : handleToggle}
  class={extraClass}
>
  {#snippet iconArea({ iconGradient, iconTextClass, hasTint, tintInactive: ti })}
    {#if hasPicker}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <span onclick={(e: MouseEvent) => e.stopPropagation()} class="shrink-0">
        <Popover bind:open={pickerOpen} onOpenChange={onPopoverChange}>
          <PopoverTrigger>
            {#snippet child({ props })}
              <button
                type="button"
                {...props}
                class="relative flex size-7 shrink-0 items-center justify-center rounded-icon bg-muted/50 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={m.device_adjust_named({ name: entity.name })}
              >
                {#if hasTint}
                  <div
                    class="pointer-events-none absolute inset-0 rounded-icon transition-opacity duration-300 ease-out"
                    style="background: {iconGradient}; opacity: {ti === true ? 1 : 0}"
                    aria-hidden="true"
                  ></div>
                {/if}
                <AnimatedIcon icon={entity.icon} class="relative size-3.5 {iconTextClass}">
                  {#snippet fallback()}
                    <FallbackIcon class="relative size-3.5 {iconTextClass}" />
                  {/snippet}
                </AnimatedIcon>
              </button>
            {/snippet}
          </PopoverTrigger>
          <PopoverContent class="w-72 p-3" align="start">
            <LightColorPicker
              target={{ type: isGroup ? "group" : "device", id: entity.id, devices }}
              color={aggregatedColor}
              colorTemp={aggregatedTemp}
              {hasColor}
              {hasColorTemp}
              hasBrightness={false}
              oncolorchange={handleColorChange}
              ontempchange={handleTempChange}
            />
          </PopoverContent>
        </Popover>
      </span>
    {:else}
      <div
        class="relative flex size-7 shrink-0 items-center justify-center rounded-icon bg-muted/50"
      >
        {#if hasTint}
          <div
            class="pointer-events-none absolute inset-0 rounded-icon transition-opacity duration-300 ease-out"
            style="background: {iconGradient}; opacity: {ti === true ? 1 : 0}"
            aria-hidden="true"
          ></div>
        {/if}
        <AnimatedIcon icon={entity.icon} class="relative size-3.5 {iconTextClass}">
          {#snippet fallback()}
            <FallbackIcon class="relative size-3.5 {iconTextClass}" />
          {/snippet}
        </AnimatedIcon>
      </div>
    {/if}
  {/snippet}
  {#snippet leadingActions()}
    {#if explicitControls && onOffDevices.length > 0}
      <Switch
        checked={isOn}
        disabled={isGroup && !power.targets.length}
        onCheckedChange={setOn}
        aria-label={m.device_toggle_named({ name: entity.name })}
      />
    {/if}
    {#if isGroup && devices.length > 1}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <span onclick={(e: MouseEvent) => e.stopPropagation()}>
        <Popover bind:open={popoverOpen} onOpenChange={onPopoverChange}>
          <PopoverTrigger>
            {#snippet child({ props })}
              <Button
                {...props}
                variant="ghost"
                size="icon-sm"
                aria-label={m.shared_show_members({ name: entity.name })}
              >
                <Maximize2 class="size-4" />
              </Button>
            {/snippet}
          </PopoverTrigger>
          <PopoverContent class="w-80 space-y-2 p-3" align="end">
            {#each sortedDevices as d (d.id)}
              <DashboardLightCard
                entity={{ id: d.id, name: deviceDisplayName(d), icon: null }}
                devices={[d]}
                isGroup={false}
                {client}
                {explicitControls}
                class="p-2"
              />
            {/each}
          </PopoverContent>
        </Popover>
      </span>
    {/if}
  {/snippet}
  {#snippet footer()}
    {#if explicitControls && dimmableLights.length > 0}
      <div class="pt-3">
        <BulkBrightnessSlider
          devices={isGroup ? power.targets : devices}
          onbrightness={(value) => {
            previewBrightness = value;
            noteInteract();
            void commitGroupBrightness(client, devices, value, commandTarget);
          }}
        />
      </div>
    {/if}
  {/snippet}
</EntityCard>
