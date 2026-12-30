<script lang="ts">
  import type { Snippet } from "svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { X } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  interface Props {
    count: number;
    onclear: () => void;
    actions: Snippet;
  }

  let { count, onclear, actions }: Props = $props();
  let lastCount = $state(0);
  $effect.pre(() => {
    if (count > 0) lastCount = count;
  });
</script>

<div
  class="flex h-9 items-center gap-3 whitespace-nowrap rounded-md shadow-card bg-card pl-3 pr-1"
  role="toolbar"
  inert={count === 0}
  aria-label={m.shared_batch_actions({}, locale.messageOptions())}
>
  <span class="text-sm font-medium">
    {m.shared_selected_count({ count: count || lastCount }, locale.messageOptions())}
  </span>
  <div class="flex items-center gap-1">
    {@render actions()}
    <Button
      variant="ghost"
      size="icon-sm"
      onclick={onclear}
      aria-label={m.shared_clear_selection({}, locale.messageOptions())}
    >
      <X class="size-4" />
    </Button>
  </div>
</div>
