<script lang="ts">
  import { RefreshCw, TriangleAlert } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  let { onreload, class: className }: { onreload: () => void; class?: string } = $props();
  const options = $derived(locale.messageOptions());
</script>

<div
  class={[
    "@container min-w-0 shrink-0 rounded-lg bg-amber-500/15 text-amber-950 dark:bg-amber-400/10 dark:text-amber-200",
    className,
  ]}
>
  <div
    class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 px-4 py-3 text-sm @xl:grid-cols-[auto_minmax(0,1fr)_auto]"
  >
    <TriangleAlert class="size-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
    <div role="alert" class="space-y-0.5">
      <p class="font-semibold">{m.editor_changed_elsewhere({}, options)}</p>
      <p class="text-amber-900 dark:text-amber-100/85">{m.editor_reload_warning({}, options)}</p>
    </div>
    <Button
      variant="ghost"
      size="sm"
      class="col-start-2 h-auto min-h-8 justify-self-start self-center bg-amber-600/10 whitespace-normal hover:bg-amber-600/20 hover:text-amber-950 @xl:col-start-3 dark:bg-amber-400/10 dark:hover:bg-amber-400/20 dark:hover:text-amber-100"
      onclick={onreload}
    >
      <RefreshCw />{m.editor_reload_saved({}, options)}
    </Button>
  </div>
</div>
