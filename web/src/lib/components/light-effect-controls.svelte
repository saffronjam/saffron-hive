<script lang="ts">
  import { getContextClient, subscriptionStore } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import type { EffectSummary } from "$lib/effect-editable";
  import {
    runEffect,
    stopEffect,
    type EffectTarget,
    type EffectPickerSelection,
  } from "$lib/effect-controls";
  import EffectChoices from "./effect-choices.svelte";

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
  async function select(selection: EffectPickerSelection) {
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

<EffectChoices {effects} selectedId={playing?.id} live onselect={select} />
