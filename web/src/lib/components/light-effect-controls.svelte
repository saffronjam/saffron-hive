<script lang="ts">
  import { getContextClient, subscriptionStore } from "@urql/svelte";
  import { ChevronRight, Sparkles, Square } from "@lucide/svelte";
  import { graphql } from "$lib/gql";
  import type { EffectSummary } from "$lib/effect-editable";
  import {
    effectName,
    effectSelection,
    runEffect,
    stopEffect,
    type EffectTarget,
    type EffectPickerSelection,
  } from "$lib/effect-controls";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import { frame, stripBackground } from "$lib/pattern";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { Button } from "./ui/button/index.js";
  import AnimatedIcon from "./icons/animated-icon.svelte";
  import EffectPickerDrawer from "./effect-picker-drawer.svelte";

  let { target, effects }: { target: EffectTarget; effects: EffectSummary[] } = $props();
  const client = getContextClient();
  const playback = subscriptionStore({
    client,
    query: graphql(`
      subscription LightEffectPlayback($type: String!, $id: ID!) {
        effectPlayback(targetType: $type, targetId: $id) {
          effectId
          nativeName
        }
      }
    `),
    // svelte-ignore state_referenced_locally
    variables: { type: target.type, id: target.id },
  });
  const active = $derived($playback.data?.effectPlayback);
  let intent = $state.raw<{ id: string | null } | null>(null);
  const playing = $derived(
    intent
      ? effects.find((e) => e.id === intent?.id)
      : effects.find(
          (e) => active?.effectId === e.id || (e.nativeName && active?.nativeName === e.nativeName),
        ),
  );
  const visible = $derived(
    playing && effects.indexOf(playing) >= 4
      ? [...effects.slice(0, 3), playing]
      : effects.slice(0, 4),
  );
  let open = $state(false);

  async function select(selection: EffectPickerSelection) {
    open = false;
    const id = selection.kind === "native" ? "native:" + selection.nativeName : selection.effectId;
    const request = { id: playing?.id === id ? null : id };
    intent = request;
    try {
      if (request.id === null) await stopEffect(client, target);
      else await runEffect(client, target, selection);
    } finally {
      if (intent === request) intent = null;
    }
  }
</script>

<div class="grid grid-cols-2 gap-2">
  {#each visible as effect (effect.id)}
    {@const running = playing?.id === effect.id}
    {@const name = effectName(effect)}
    {@const pattern = effectsStore.byId.get(effect.id)?.pattern}
    <Button
      type="button"
      variant={running ? "secondary" : "outline"}
      class="min-w-0 justify-start gap-2"
      aria-label={running ? m.effects_stop_named({ name }, locale.messageOptions()) : name}
      aria-pressed={running}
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
    playingId={playing?.id}
    onselect={select}
    onclose={() => (open = false)}
  />
{/if}
