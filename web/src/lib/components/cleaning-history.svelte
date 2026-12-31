<script lang="ts">
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { getContextClient } from "@urql/svelte";
  import { Loader2 } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button";
  import { CLEANING_HISTORY, cleaningStore } from "$lib/stores/cleaning.svelte";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { cleaningStatus } from "$lib/cleaning";
  import { CleaningScope, type CleaningHistoryQuery } from "$lib/gql/graphql";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { formatTimestamp } from "$lib/time-format";
  import { me } from "$lib/stores/me.svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  let { deviceId, limit = 10 }: { deviceId: string; limit?: number } = $props();
  const client = getContextClient(),
    options = $derived(locale.messageOptions());
  let loading = $state(false),
    error = $state(""),
    more = $state(false);
  let rows = $state<CleaningHistoryQuery["cleaningHistory"]>([]);
  let requestId = 0;
  let loadedDeviceId = "";
  async function load(before?: string) {
    const request = ++requestId;
    const id = deviceId;
    if (loadedDeviceId !== id) {
      rows = [];
      more = false;
      loadedDeviceId = id;
    }
    loading = true;
    error = "";
    try {
      const result = await client
        .query(CLEANING_HISTORY, { id, before, limit }, { requestPolicy: "network-only" })
        .toPromise();
      if (request !== requestId || id !== deviceId) return;
      if (result.error) throw result.error;
      const page = result.data?.cleaningHistory ?? [];
      const items = page.filter((item) => item.cleanedArea != null && item.cleanedArea > 0);
      rows = [
        ...new Map((before ? [...rows, ...items] : items).map((item) => [item.id, item])).values(),
      ];
      more = page.length === limit;
    } catch (e) {
      if (request === requestId) error = graphqlErrorMessage(e, m.cleaning_failed({}, options));
    } finally {
      if (request === requestId) loading = false;
    }
  }
  const activeTaskId = $derived(cleaningStore.byId.get(deviceId)?.activeTask?.id);
  $effect(() => {
    void activeTaskId;
    void load();
  });
  watchErrorToast(() => error);
</script>

<div>
  {#if loading && !rows.length}
    <Loader2
      class="size-4 animate-spin motion-reduce:animate-none"
      aria-label={m.common_loading({}, options)}
    />
  {:else}
    <div class="divide-y">
      {#each rows as task (task.id)}<div
          class="flex items-center justify-between gap-3 py-3 text-sm"
        >
          <div>
            <time datetime={task.createdAt}
              >{formatTimestamp(new Date(task.createdAt), me.user?.timeFormat ?? "24h")}</time
            >
            <p class="text-xs text-muted-foreground">
              {task.scope === CleaningScope.Apartment
                ? m.cleaning_whole_apartment({}, options)
                : task.roomIds.map((id) => roomsStore.byId.get(id)?.name ?? id).join(", ") ||
                  m.cleaning_external_origin({}, options)}
            </p>
          </div>
          <div class="text-right">
            <p class="tabular-nums">
              {task.elapsedMinutes != null ? `${task.elapsedMinutes} min` : ""}{task.cleanedArea !=
              null
                ? ` · ${task.cleanedArea} m²`
                : ""}
            </p>
            <p class="text-xs text-muted-foreground">
              {cleaningStatus(task.state)}
            </p>
          </div>
        </div>{/each}
    </div>
    {#if more}<Button
        size="sm"
        variant="ghost"
        class="mt-3 px-0"
        disabled={loading}
        onclick={() => load(rows.at(-1)?.createdAt)}>{m.cleaning_load_more({}, options)}</Button
      >{/if}
    {#if !error && !rows.length}<p class="text-sm text-muted-foreground">
        {m.cleaning_no_history({}, options)}
      </p>{/if}
  {/if}
</div>
