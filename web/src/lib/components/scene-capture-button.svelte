<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { locale } from "$lib/i18n/locale.svelte";
  import { m } from "$lib/i18n/messages";

  let {
    disabled,
    capture,
  }: {
    disabled: boolean;
    capture: () => Promise<boolean>;
  } = $props();

  const opts = $derived(locale.messageOptions());
  let captured = $state(false);

  async function captureLive() {
    captured = false;
    captured = await capture();
  }

  $effect(() => {
    if (!captured) return;
    const timer = setTimeout(() => (captured = false), 2000);
    return () => clearTimeout(timer);
  });
</script>

<Button variant="outline" size="sm" onclick={captureLive} {disabled}>
  <span
    aria-live="polite"
    class="grid place-items-center *:col-start-1 *:row-start-1 *:transition-opacity *:duration-150 motion-reduce:*:transition-none"
  >
    <span aria-hidden={captured} class:opacity-0={captured}>
      {m.scene_editor_capture_all({}, opts)}
    </span>
    <span aria-hidden={!captured} class:opacity-0={!captured}>
      {m.scene_editor_captured({}, opts)}
    </span>
  </span>
</Button>
