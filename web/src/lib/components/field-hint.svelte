<script lang="ts">
  import { Info, TriangleAlert } from "@lucide/svelte";

  let { message, warning = false }: { message: string; warning?: boolean } = $props();
  const Icon = $derived(warning ? TriangleAlert : Info);
</script>

<p
  role="status"
  class={[
    "flex items-start gap-2 text-sm",
    warning ? "text-amber-800 dark:text-amber-300" : "text-muted-foreground",
  ]}
>
  <Icon class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
  {message}
</p>
