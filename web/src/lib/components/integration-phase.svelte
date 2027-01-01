<script lang="ts">
  import { CircleAlert, Clock, Loader2, CircleCheck, TriangleAlert } from "@lucide/svelte";
  import { connectionLabel } from "$lib/i18n/connection";
  import type { ConnectionPhase } from "$lib/gql/graphql";
  let { phase }: { phase: ConnectionPhase } = $props();
</script>

<span role="status" class="inline-flex items-center gap-1.5 align-middle">
  {#if phase === "CONNECTED"}
    <CircleCheck class="size-[1.1em] shrink-0 text-status-online" />
  {:else if phase === "LOCAL_ONLY"}
    <TriangleAlert class="size-[1.1em] shrink-0 text-amber-700 dark:text-amber-300" />
  {:else if phase === "CONNECTING"}
    <Loader2 class="size-[1.1em] shrink-0 motion-safe:animate-spin" />
  {:else if phase === "RETRYING"}
    <Clock class="size-[1.1em] shrink-0" />
  {:else if phase === "NEEDS_ATTENTION"}
    <CircleAlert class="size-[1.1em] shrink-0 text-destructive" />
  {/if}
  {connectionLabel(phase)}
</span>
