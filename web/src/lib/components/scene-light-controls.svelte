<script lang="ts">
  import { Sparkles, Sun } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import { Popover, PopoverContent, PopoverTrigger } from "$lib/components/ui/popover/index.js";
  import { rgbToXy } from "$lib/color";
  import { miredToRgb } from "$lib/device-tint";
  import { compatibleEffects, effectName, type EffectPickerSelection } from "$lib/effect-controls";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { stripBackground } from "$lib/pattern";
  import {
    displayedSceneState,
    sceneStateInput,
    stateEmpty,
    type DesiredSceneState,
    type SceneLightOverride,
  } from "$lib/scene-editable";
  import { deviceSceneCapabilities, type Device } from "$lib/stores/devices";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import { deviceDisplayName } from "$lib/utils";
  import EffectChoices from "./effect-choices.svelte";
  import GradientControls from "./gradient-controls.svelte";
  import HiveColorSwatch from "./hive-color-swatch.svelte";
  import LightColorPicker from "./light-color-picker.svelte";
  import SegmentedControl from "./segmented-control.svelte";

  let {
    device,
    live,
    override,
    onchange,
    defaultBrightness,
  }: {
    device: Device;
    live: boolean;
    override?: SceneLightOverride;
    onchange: (value: SceneLightOverride | null) => void;
    defaultBrightness: () => Promise<number | null | undefined>;
  } = $props();

  const opts = $derived(locale.messageOptions());
  const name = $derived(deviceDisplayName(device));
  const caps = $derived(deviceSceneCapabilities(device));
  const count = $derived(
    device.capabilities.find((c) => c.name === "multizone" && c.canSet)?.valueMax ?? 0,
  );
  const hasColor = $derived(caps.hasColor || caps.hasColorTemp);
  const hasLight = $derived(hasColor || caps.hasBrightness || count > 0);
  const state = $derived<DesiredSceneState>(
    live ? (displayedSceneState(device) ?? {}) : override?.kind === "state" ? override.state : {},
  );
  const swatch = $derived.by(() => {
    if (count && state.zones?.length) return stripBackground(state.zones);
    if (!hasColor) return null;
    const c = state.color ?? (state.colorTemp != null ? miredToRgb(state.colorTemp) : null);
    return c ? `rgb(${c.r}, ${c.g}, ${c.b})` : null;
  });
  const effects = $derived(live ? [] : compatibleEffects([device]));
  const effectId = $derived(
    override?.kind === "effect"
      ? override.effectId
      : override?.kind === "native_effect"
        ? "native:" + override.nativeEffectName
        : undefined,
  );
  const showSwatch = $derived(!effectId && (hasColor || count > 0));
  const effectLabel = $derived.by(() => {
    if (!effectId) return null;
    const effect = effects.find((e) => e.id === effectId) ?? effectsStore.byId.get(effectId);
    if (effect) return effectName(effect);
    return override?.kind === "native_effect"
      ? override.nativeEffectName
      : m.scene_editor_effect({}, opts);
  });

  function patch(changes: DesiredSceneState) {
    const next = { ...sceneStateInput(state), ...changes };
    if (changes.color || changes.colorTemp || changes.brightness != null) delete next.zones;
    if (changes.zones) {
      delete next.color;
      delete next.colorTemp;
      delete next.brightness;
    }
    if (next.brightness == null && !next.color && next.colorTemp == null && !next.zones)
      delete next.transition;
    onchange(stateEmpty(next) ? null : { kind: "state", deviceId: device.id, state: next });
  }

  function pickEffect(selection: EffectPickerSelection) {
    const deviceId = device.id;
    onchange(
      selection.kind === "timeline"
        ? { kind: "effect", deviceId, effectId: selection.effectId }
        : { kind: "native_effect", deviceId, nativeEffectName: selection.nativeName },
    );
  }

  function setColor(color: { r: number; g: number; b: number }) {
    patch({ color: { ...color, ...rgbToXy(color.r, color.g, color.b) }, colorTemp: null });
  }

  async function toggleBrightness() {
    if (state.brightness != null) return patch({ brightness: null });
    const before = override;
    const brightness = await defaultBrightness();
    if (brightness != null && override === before) patch({ brightness });
  }
</script>

{#snippet clearOverride()}
  <Button variant="ghost" size="xs" class="ml-auto flex" onclick={() => onchange(null)}
    >{m.scene_editor_clear({}, opts)}</Button
  >
{/snippet}

{#snippet solidFooter()}
  <div class="flex flex-wrap gap-1 border-t border-border pt-3">
    {#if caps.hasOnOff}
      <Button
        variant={state.on != null ? "secondary" : "outline"}
        size="xs"
        aria-pressed={state.on != null}
        onclick={() => patch({ on: state.on != null ? null : true })}
      >
        {m.scene_editor_power({}, opts)}
      </Button>
    {/if}
    {#if caps.hasBrightness}
      <Button
        variant={state.brightness != null ? "secondary" : "outline"}
        size="xs"
        aria-pressed={state.brightness != null}
        onclick={toggleBrightness}
      >
        {m.scene_editor_brightness({}, opts)}
      </Button>
    {/if}
    {#if hasColor}
      {@const selected = state.color != null || state.colorTemp != null}
      <Button
        variant={selected ? "secondary" : "outline"}
        size="xs"
        aria-pressed={selected}
        onclick={() => {
          if (selected) patch({ color: null, colorTemp: null });
          else if (caps.hasColorTemp) patch({ colorTemp: 370 });
          else setColor({ r: 255, g: 255, b: 255 });
        }}>{m.scene_editor_color({}, opts)}</Button
      >
    {/if}
    {#if override}{@render clearOverride()}{/if}
  </div>
{/snippet}

{#snippet zonePanel()}
  {#if state.zones?.length}
    <div class="h-5 rounded-md" style:background={swatch}></div>
  {/if}
  <GradientControls
    {device}
    {count}
    draft={{ zones: state.zones, onapply: (zones) => patch({ zones, on: state.on ?? true }) }}
  />
  {#if state.zones?.length}{@render clearOverride()}{/if}
{/snippet}

{#snippet effectPanel()}
  <EffectChoices {effects} selectedId={effectId} onselect={pickEffect} />
  {#if effectId}{@render clearOverride()}{/if}
{/snippet}

{#if live}
  {#if swatch}<HiveColorSwatch color={swatch} class="border border-border" />{/if}
  {#if caps.hasOnOff}
    {#if state.on == null}
      <span class="text-xs text-muted-foreground">{m.state_unknown({}, opts)}</span>
    {:else}
      <Switch checked={state.on} disabled aria-label={m.scene_editor_live_power({ name }, opts)} />
    {/if}
  {/if}
{:else}
  {#if effectLabel}
    <span class="max-w-32 truncate text-sm text-muted-foreground">{effectLabel}</span>
  {/if}
  {#if hasLight || effects.length || effectId}
    <Popover>
      <PopoverTrigger>
        {#snippet child({ props })}
          <Button
            {...props}
            variant="ghost"
            size="icon-sm"
            class="rounded-full"
            aria-label={hasLight
              ? m.scene_editor_adjust_device({ name }, opts)
              : m.scene_editor_choose_effect({ name }, opts)}
            disabled={!hasLight && !effects.length}
          >
            {#if showSwatch}
              <HiveColorSwatch
                color={swatch}
                class={swatch
                  ? "border border-border"
                  : "border border-dashed border-muted-foreground"}
              />
            {:else if effectId || !hasLight}
              <Sparkles class="size-4" />
            {:else}
              <Sun class="size-4" />
            {/if}
          </Button>
        {/snippet}
      </PopoverTrigger>
      <PopoverContent
        class="w-72 max-w-[94vw] max-h-(--bits-popover-content-available-height) overflow-y-auto p-3"
        align="end"
        collisionPadding={8}
      >
        <LightColorPicker
          color={state.color ?? null}
          colorTemp={state.colorTemp ?? null}
          brightness={state.brightness ?? null}
          hasColor={caps.hasColor}
          hasColorTemp={caps.hasColorTemp}
          hasBrightness={caps.hasBrightness}
          oncolorchange={setColor}
          ontempchange={(colorTemp) => patch({ colorTemp, color: null })}
          onbrightnesschange={(brightness) => patch({ brightness })}
          preferredView={effectId ? "effects" : state.zones?.length ? "zones" : "solid"}
          zonePanel={count ? zonePanel : undefined}
          effectPanel={effects.length ? effectPanel : undefined}
          {solidFooter}
        />
      </PopoverContent>
    </Popover>
  {/if}
  {#if !effectId && caps.hasOnOff}
    {#if state.on == null}
      <SegmentedControl
        ariaLabel={m.scene_editor_set_power({ name }, opts)}
        value=""
        options={[
          { value: "on", label: m.state_on({}, opts) },
          { value: "off", label: m.state_off({}, opts) },
        ]}
        onchange={(choice) => patch({ on: choice === "on" })}
      />
    {:else}
      <Switch
        checked={state.on}
        class="after:inset-x-0"
        onCheckedChange={(on) => patch({ on })}
        aria-label={m.scene_editor_set_power({ name }, opts)}
      />
    {/if}
  {/if}
{/if}
