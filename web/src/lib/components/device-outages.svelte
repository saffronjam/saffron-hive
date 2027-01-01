<script lang="ts">
  import { untrack } from "svelte";
  import { getContextClient, queryStore, subscriptionStore } from "@urql/svelte";
  import { activityQuery, activityStream } from "$lib/activity";
  import { recentOutages } from "$lib/device-outages";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { activityDuration } from "$lib/i18n/activity";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { me } from "$lib/stores/me.svelte";
  import { formatTimestamp, formatTime, formatDate } from "$lib/time-format";

  let { deviceId }: { deviceId: string } = $props();
  const options = $derived(locale.messageOptions());
  const clock = $derived(me.user?.timeFormat ?? "24h");
  const client = getContextClient();
  const variables = {
    filter: {
      devices: [untrack(() => deviceId)],
      types: ["device.availability_changed"],
      limit: 50,
    },
  };
  const changes = subscriptionStore({ client, query: activityStream, variables });
  const history = queryStore({
    client,
    query: activityQuery,
    variables,
    requestPolicy: "network-only",
  });
  function refresh() {
    history.reexecute({ requestPolicy: "network-only" });
  }
  onGraphQLRecovered(refresh);
  $effect(() => {
    if ($changes.data?.activityStream) refresh();
  });
  function interval(start: Date, end?: Date) {
    const from = formatTimestamp(start, clock);
    if (!end) return from;
    const to =
      formatDate(start) === formatDate(end) ? formatTime(end, clock) : formatTimestamp(end, clock);
    return `${from} – ${to}`;
  }
  const incidents = $derived(recentOutages($history.data?.activity ?? []));
</script>

<section class="mt-5 space-y-3">
  <h3 class="text-sm font-medium">{m.device_recent_outages({}, options)}</h3>
  {#if $history.error}
    <p class="text-sm text-destructive">{m.history_load_failed({}, options)}</p>
  {:else if !incidents.length}
    <p class="text-sm text-muted-foreground">
      {$history.fetching ? m.common_loading({}, options) : m.device_no_outages({}, options)}
    </p>
  {:else}
    <ul class="space-y-2 text-sm tabular-nums">
      {#each incidents as { start, end } (start.getTime())}
        <li class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span class="text-muted-foreground">{interval(start, end)}</span>
          {#if end}<span>{activityDuration((end.getTime() - start.getTime()) / 1000)}</span>
          {:else}<span class="text-destructive">{m.device_outage_ongoing({}, options)}</span>{/if}
        </li>
      {/each}
    </ul>
  {/if}
</section>
