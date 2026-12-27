<script lang="ts">
  import type { Snippet } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import { Button } from "$lib/components/ui/button";
  import { CircleCheck, CircleX, Loader2, Unplug } from "@lucide/svelte";
  import { connectionResultMessage, type ConnectionResult } from "$lib/i18n/connection";

  let {
    label,
    testing,
    disabled = false,
    result,
    ontest,
    children,
  }: {
    label: string;
    testing: boolean;
    disabled?: boolean;
    result: ConnectionResult | null;
    ontest: () => void;
    children?: Snippet;
  } = $props();

  function revealResult(message: HTMLElement) {
    const row = message.parentElement?.getBoundingClientRect();
    if (!row?.height || row.top < 0 || row.top >= window.innerHeight) return;
    message.scrollIntoView({
      block: "nearest",
      behavior: prefersReducedMotion.current ? "instant" : "smooth",
    });
  }
</script>

<div class="flex flex-wrap items-center gap-3 pt-2">
  <Button variant="outline" size="sm" onclick={ontest} disabled={disabled || testing}>
    {#if testing}<Loader2 class="size-4 animate-spin motion-reduce:animate-none" />{:else}<Unplug
        class="size-4"
      />{/if}
    {label}
  </Button>
  {@render children?.()}
  {#if result && !testing}
    {@const Icon = result.success ? CircleCheck : CircleX}
    <div
      class={[
        "flex min-w-0 scroll-mb-[calc(var(--mobile-nav-height,0px)+0.75rem)] items-center gap-1.5 text-sm",
        "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-1 motion-safe:duration-150",
        result.success ? "text-green-600 dark:text-green-400" : "text-destructive",
      ]}
      role={result.success ? "status" : "alert"}
      {@attach revealResult}
    >
      <Icon class="size-5 shrink-0" aria-hidden="true" />
      <span>{connectionResultMessage(result)}</span>
    </div>
  {/if}
</div>
