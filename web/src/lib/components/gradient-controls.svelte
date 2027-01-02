<script lang="ts">
  import { getContextClient } from "@urql/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { graphql } from "$lib/gql";
  import {
    EffectKind,
    CommandTargetType,
    type LightZoneInput,
    type PatternInput,
  } from "$lib/gql/graphql";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { deviceStore, type Device } from "$lib/stores/devices";
  import { controlIntents } from "$lib/stores/control-intents.svelte";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import { auth } from "$lib/stores/auth.svelte";
  import { capturedPattern, defaultPattern, frame, gradients } from "$lib/pattern";
  import PatternEditor from "./pattern-editor.svelte";
  import { Dialog, DialogContent, DialogTitle, DialogFooter } from "./ui/dialog/index.js";
  import { Button } from "./ui/button/index.js";
  import { Input } from "./ui/input/index.js";
  import { toast } from "svelte-sonner";
  let {
    device,
    count,
    draft,
  }: {
    device: Device;
    count: number;
    draft?: { zones?: LightZoneInput[] | null; onapply: (colors: LightZoneInput[]) => void };
  } = $props();
  const client = getContextClient();
  const opts = $derived(locale.messageOptions());
  const zones = $derived(
    draft ? (draft.zones ?? device.state?.zones) : controlIntents.device(device).state?.zones,
  );
  let open = $state(false),
    busy = $state(false),
    name = $state("");
  let pattern = $state(defaultPattern());
  function fail(e: unknown) {
    toast.error(graphqlErrorMessage(e, m.common_error_generic({}, opts)));
  }
  async function apply(p: PatternInput) {
    const colors = frame(p, count);
    if (draft) {
      draft.onapply(colors);
      open = false;
      return;
    }
    const editing = open;
    if (editing) busy = true;
    try {
      await controlIntents.zones(
        device,
        colors,
        false,
        async () => {
          const result = await client.mutation(
            graphql(`
              mutation SetGradient($target: CommandTargetInput!, $state: DeviceStateInput!) {
                setTargetState(target: $target, state: $state)
              }
            `),
            {
              target: { type: CommandTargetType.Device, id: device.id },
              state: { on: true, zones: colors, transition: 0.5 },
            },
          );
          if (result.error) fail(result.error);
          else if (editing) open = false;
          return result;
        },
        () => deviceStore.refresh(client),
      );
    } finally {
      if (editing) busy = false;
    }
  }
  async function save() {
    busy = true;
    try {
      await effectsStore.create(client, {
        name: name.trim(),
        pattern,
        kind: EffectKind.Pattern,
        loop: false,
        durationMs: 0,
        tracks: [],
      });
      name = "";
      open = false;
    } catch (e) {
      fail(e);
    } finally {
      busy = false;
    }
  }
</script>

<section class="grid gap-2">
  <div class="flex items-center justify-between text-sm">
    <span>{m.pattern_zone_count({ count }, opts)}</span>
    <Button
      type="button"
      size="sm"
      variant="ghost"
      onclick={() => {
        pattern = zones?.length ? capturedPattern(zones) : defaultPattern();
        open = true;
      }}>{m.common_edit({}, opts)}</Button
    >
  </div>
  <div class="grid grid-cols-3 gap-2">
    {#each gradients as { colors, label }}<button
        type="button"
        class="h-8 cursor-pointer rounded-lg"
        aria-label={label({}, opts)}
        style:background={"linear-gradient(90deg," + colors.join(",") + ")"}
        disabled={busy}
        onclick={() => apply(defaultPattern(colors))}
      ></button>{/each}
  </div>
</section>
<Dialog bind:open>
  <DialogContent
    class="max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)_auto] gap-4 p-4 sm:max-w-lg sm:p-5"
  >
    <DialogTitle>{m.pattern_gradient({}, opts)}</DialogTitle>
    <div class="-mx-3 min-w-0 space-y-4 overflow-y-auto px-3 py-1">
      <PatternEditor bind:pattern {count} animated={false} />
      {#if !draft && !auth.isGuest()}<Input
          bind:value={name}
          aria-label={m.effect_name_label({}, opts)}
          placeholder={m.effects_name_placeholder({}, opts)}
        />{/if}
    </div>
    <DialogFooter class="flex-row flex-wrap justify-end">
      {#if !draft && !auth.isGuest()}<Button
          type="button"
          variant="outline"
          disabled={busy || !name.trim()}
          onclick={save}>{m.pattern_save({}, opts)}</Button
        >{/if}
      <Button type="button" disabled={busy} onclick={() => apply(pattern)}
        >{m.pattern_apply({}, opts)}</Button
      >
    </DialogFooter>
  </DialogContent>
</Dialog>
