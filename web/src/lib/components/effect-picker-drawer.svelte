<script lang="ts">
  import HiveDrawer from "$lib/components/hive-drawer.svelte";
  import type { DrawerGroup } from "$lib/components/hive-drawer";
  import { effectName, effectSelection, type EffectPickerSelection } from "$lib/effect-controls";
  import { Sparkles, Square } from "@lucide/svelte";
  import { EffectKind } from "$lib/gql/graphql";
  import type { EffectSummary } from "$lib/effect-editable";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { localizedNamesStore } from "$lib/stores/localized-names.svelte";

  interface Props {
    open: boolean;
    effects: EffectSummary[];
    playingId?: string;
    caps?: string[];
    onselect: (selection: EffectPickerSelection) => void;
    onclose: () => void;
  }

  let { open, effects, playingId, caps = [], onselect, onclose }: Props = $props();

  let drawerOpen = $state(false);

  $effect(() => {
    drawerOpen = open;
  });

  $effect(() => {
    if (!drawerOpen && open) {
      onclose();
    }
  });

  const filtered = $derived.by(() => {
    if (caps.length === 0) return effects;
    return effects.filter((e) => {
      if (e.kind === EffectKind.Native) return true;
      return e.requiredCapabilities.every((c) => caps.includes(c));
    });
  });

  function item(effect: EffectSummary) {
    const name = effectName(effect);
    const playing = effect.id === playingId;
    return {
      type: "effect" as const,
      id: effect.id,
      name: playing ? m.effects_stop_named({ name }, locale.messageOptions()) : name,
      icon: playing ? Square : Sparkles,
    };
  }

  const groups = $derived.by((): DrawerGroup<"effect">[] => {
    const timeline = filtered.filter((e) => e.kind !== EffectKind.Native);
    const native = filtered.filter((e) => e.kind === EffectKind.Native);
    const out: DrawerGroup<"effect">[] = [];
    if (timeline.length > 0) {
      out.push({
        heading: m.effects_hive_group({}, locale.messageOptions()),
        items: timeline.map((e) => ({
          ...item(e),
          searchValue: `${localizedNamesStore.searchValues("effect", e.id, e.name).join(" ")} ${e.requiredCapabilities.join(" ")}`,
        })),
      });
    }
    if (native.length > 0) {
      out.push({
        heading: m.effects_zigbee_group({}, locale.messageOptions()),
        items: native.map((e) => ({
          ...item(e),
          badge: m.effects_zigbee_effect({}, locale.messageOptions()),
        })),
      });
    }
    return out;
  });

  function handleSelect(_type: "effect", id: string) {
    const picked = effects.find((e) => e.id === id);
    if (!picked) return;
    onselect(effectSelection(picked));
  }
</script>

<HiveDrawer
  bind:open={drawerOpen}
  title={m.effects_picker_title({}, locale.messageOptions())}
  description={m.effects_picker_description({}, locale.messageOptions())}
  {groups}
  onselect={handleSelect}
/>
