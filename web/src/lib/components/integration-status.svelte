<script lang="ts">
  import { getContextClient } from "@urql/svelte";
  import { Loader2, RefreshCw } from "@lucide/svelte";
  import { motionDuration } from "$lib/motion-duration";
  import { slide } from "svelte/transition";
  import { Button } from "$lib/components/ui/button";
  import { graphql } from "$lib/gql";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { withMinimumFeedback } from "$lib/minimum-feedback";
  import IntegrationPhase from "./integration-phase.svelte";
  import { failureLabel } from "$lib/i18n/connection";
  import type { Connection } from "$lib/stores/integration-connections.svelte";

  const RETRY = graphql(`
    mutation RetryIntegration($provider: String!) {
      retryIntegration(provider: $provider)
    }
  `);
  let { status, compact = false }: { status: Connection; compact?: boolean } = $props();
  const client = getContextClient();
  const options = $derived(locale.messageOptions());
  let pending = $state(false);
  let failedFor = $state.raw<Connection | null>(null);
  const actionFailed = $derived(failedFor === status);
  const message = $derived(
    actionFailed
      ? m.common_error_server_unreachable({}, options)
      : status.failure && failureLabel(status.failure),
  );
  const busy = $derived(pending || status.phase === "CONNECTING");
  const showRetry = $derived(pending || status.canRetry || (busy && !!message));
  const disabled = $derived(busy || !status.canRetry);

  async function retry(event: MouseEvent) {
    event.stopPropagation();
    if (disabled) return;
    const requested = status;
    pending = true;
    failedFor = null;
    try {
      const result = await withMinimumFeedback(
        client.mutation(RETRY, { provider: status.provider }).toPromise(),
      );
      if (result.error) failedFor = requested;
    } catch {
      failedFor = requested;
    } finally {
      pending = false;
    }
  }
</script>

{#if !compact}
  <div class="mt-5 text-sm font-medium"><IntegrationPhase phase={status.phase} /></div>
{/if}
<div class="flex flex-wrap items-center justify-end gap-x-3 text-sm">
  {#if message}
    <p
      transition:slide={{ duration: motionDuration(200) }}
      role={actionFailed ? "alert" : undefined}
      class={[
        "min-w-0 flex-1",
        actionFailed ? "text-destructive" : "text-muted-foreground",
        compact
          ? "mt-1 basis-full leading-4 @min-[26rem]:basis-0 @lg:mt-2 @lg:leading-5"
          : "mt-2 basis-56",
      ]}
    >
      {message}
    </p>
  {/if}
  {#if showRetry}
    <div transition:slide={{ duration: motionDuration(200) }} class="mt-2 ml-auto">
      <Button variant="outline" size="sm" onclick={retry} aria-busy={busy} {disabled}>
        {#if busy}
          <Loader2 class="size-3.5 motion-safe:animate-spin" />
        {:else}
          <RefreshCw class="size-3.5" />
        {/if}
        {m.connection_retry_now({}, options)}
      </Button>
    </div>
  {/if}
</div>
