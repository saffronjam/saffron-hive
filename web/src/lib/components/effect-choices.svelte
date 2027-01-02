<script lang="ts">
  import { ChevronRight, Sparkles, Square } from "@lucide/svelte";
  import type { EffectSummary } from "$lib/effect-editable";
  import { effectName, effectSelection, type EffectPickerSelection } from "$lib/effect-controls";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import { frame, stripBackground } from "$lib/pattern";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { Button } from "./ui/button/index.js";
  import AnimatedIcon from "./icons/animated-icon.svelte";
  import EffectPickerDrawer from "./effect-picker-drawer.svelte";

  let {
    effects,
    selectedId,
    live = false,
    onselect,
  }: {
    effects: EffectSummary[];
    selectedId?: string;
    live?: boolean;
    onselect: (selection: EffectPickerSelection) => void;
  } = $props();

  function select(selection: EffectPickerSelection) {
    open = false;
    onselect(selection);
  }

  const selected = $derived(effects.find((effect) => effect.id === selectedId));
  const visible = $derived(
    selected && effects.indexOf(selected) >= 4
      ? [...effects.slice(0, 3), selected]
      : effects.slice(0, 4),
  );
  let open = $state(false);
</script>

<div class="grid grid-cols-2 gap-2 max-[17rem]:grid-cols-1">
  {#each visible as effect (effect.id)}
    {@const chosen = selectedId === effect.id}
    {@const running = live && chosen}
    {@const name = effectName(effect)}
    {@const pattern = effectsStore.byId.get(effect.id)?.pattern}
    <Button
      type="button"
      variant={chosen ? "secondary" : "outline"}
      class="min-w-0 justify-start gap-2"
      aria-label={running ? m.effects_stop_named({ name }, locale.messageOptions()) : name}
      aria-pressed={chosen}
      onclick={() => select(effectSelection(effect))}
    >
      <div class="grid size-4 shrink-0 place-items-center" aria-hidden="true">
        {#if running}
          <Square class="size-4 fill-current" />
        {:else if pattern}
          <span
            class="size-full rounded-full"
            style:background={stripBackground(frame(pattern, 16))}
          ></span>
        {:else}
          <AnimatedIcon icon={effect.icon} class="size-4">
            {#snippet fallback()}<Sparkles class="size-4 text-muted-foreground" />{/snippet}
          </AnimatedIcon>
        {/if}
      </div>
      <span class="truncate">{name}</span>
    </Button>
  {/each}
</div>
{#if effects.length > 4}
  <Button type="button" variant="ghost" size="sm" class="w-full" onclick={() => (open = true)}>
    {m.effects_view_all({ count: effects.length }, locale.messageOptions())}
    <ChevronRight class="size-3.5" />
  </Button>
  <EffectPickerDrawer
    {open}
    {effects}
    playingId={live ? selectedId : undefined}
    onselect={select}
    onclose={() => (open = false)}
  />
{/if}
