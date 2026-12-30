<script lang="ts">
  import { onMount, onDestroy, untrack } from "svelte";
  import { page } from "$app/state";
  import { deviceDisplayName, entityDisplayName } from "$lib/utils";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { profile } from "$lib/stores/profile.svelte";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { deviceStore, isHiveVisibleDevice } from "$lib/stores/devices";
  import ActivityNavigationTable, {
    type ActivityEvent,
  } from "$lib/components/activity-navigation-table.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig } from "$lib/components/hive-searchbar";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import {
    boundSessionSnapshotList,
    loadSessionSnapshot,
    saveSessionSnapshot,
  } from "$lib/session-cache";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import TableSelectionToolbar from "$lib/components/table-selection-toolbar.svelte";
  import { createTableSelection } from "$lib/utils/table-selection.svelte";
  import { parseSince } from "$lib/time-format";
  import { Copy } from "@lucide/svelte";
  import { activityMessage, activityTypeOptions } from "$lib/i18n/activity";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  const ACTIVITY_QUERY = graphql(`
    query Activity($filter: ActivityFilter) {
      activity(filter: $filter) {
        id
        type
        timestamp
        payload
        source {
          kind
          id
          name
          type
          roomId
          roomName
        }
      }
    }
  `);

  const ACTIVITY_STREAM = graphql(`
    subscription ActivityStream($advanced: Boolean) {
      activityStream(advanced: $advanced) {
        id
        type
        timestamp
        payload
        source {
          kind
          id
          name
          type
          roomId
          roomName
        }
      }
    }
  `);

  const PAGE_SIZE = 50;
  const ACTIVITY_CACHE_VERSION = 2;
  const MAX_CACHED_EVENTS = 500;
  const MAX_ACTIVITY_CACHE_BYTES = 2 * 1024 * 1024;

  function activityCacheName(advancedMode: boolean): string {
    return advancedMode ? "activity-advanced" : "activity-basic";
  }

  function activityStorage(): Storage | null {
    return typeof window === "undefined" ? null : window.sessionStorage;
  }

  function loadActivitySnapshot(advancedMode: boolean): ActivityEvent[] | null {
    return loadSessionSnapshot<ActivityEvent[]>(
      activityStorage(),
      activityCacheName(advancedMode),
      ACTIVITY_CACHE_VERSION,
    );
  }

  function boundActivityEvents(next: ActivityEvent[]): ActivityEvent[] {
    return boundSessionSnapshotList(
      ACTIVITY_CACHE_VERSION,
      next,
      MAX_CACHED_EVENTS,
      MAX_ACTIVITY_CACHE_BYTES,
    );
  }

  function persistActivitySnapshot(advancedMode: boolean, next: ActivityEvent[]): void {
    saveSessionSnapshot(
      activityStorage(),
      activityCacheName(advancedMode),
      ACTIVITY_CACHE_VERSION,
      next,
      MAX_ACTIVITY_CACHE_BYTES,
    );
  }

  const client = getContextClient();
  const messageOptions = $derived(locale.messageOptions());
  let recentIds = $state(new Set<string>());
  const rooms = $derived(roomsStore.items);
  const initialAdvanced = profile.get("activity.advanced", false);
  let advanced = $state<boolean>(initialAdvanced);
  const restoredEvents = loadActivitySnapshot(initialAdvanced);
  let events = $state.raw<ActivityEvent[]>(restoredEvents ?? []);
  const searchController = createUrlSearchState({
    active: () => page.url.pathname === "/activity",
  });
  let subUnsub: (() => void) | null = null;
  let hasMore = $state(false);
  let loadingMore = $state(false);
  let ready = $state(restoredEvents !== null);

  const typeOptions = $derived(
    activityTypeOptions(
      events.map((event) => event.type),
      advanced,
    ),
  );

  const sinceOptions = $derived.by(() => [
    { value: "5m", label: m.activity_since_minutes({ count: 5 }, messageOptions) },
    { value: "1h", label: m.activity_since_hour({}, messageOptions) },
    { value: "6h", label: m.activity_since_hours({ count: 6 }, messageOptions) },
    { value: "24h", label: m.activity_since_hours({ count: 24 }, messageOptions) },
    { value: "7d", label: m.activity_since_days({ count: 7 }, messageOptions) },
    { value: "30d", label: m.activity_since_days({ count: 30 }, messageOptions) },
  ]);

  function filterOptions<T extends { value: string; label: string }>(
    input: string,
    options: T[],
  ): T[] {
    const q = input.toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.value.toLowerCase().includes(q) || o.label.toLowerCase().includes(q),
    );
  }

  const searchChipConfigs = $derived.by<ChipConfig[]>(() => [
    {
      keyword: "type",
      label: m.activity_filter_type({}, messageOptions),
      variant: "secondary",
      options: (input) => {
        return filterOptions(input, typeOptions);
      },
      resolveLabel: (value) => {
        return typeOptions.find((t) => t.value === value)?.label ?? null;
      },
    },
    {
      keyword: "device",
      label: m.activity_filter_device({}, messageOptions),
      variant: "secondary",
      options: (input) => {
        const devices = Object.values($deviceStore)
          .filter(isHiveVisibleDevice)
          .map((d) => ({
            value: d.id,
            label: deviceDisplayName(d),
          }));
        return filterOptions(input, devices);
      },
      resolveLabel: (id) => {
        const d = $deviceStore[id];
        return d && isHiveVisibleDevice(d) ? deviceDisplayName(d) : null;
      },
    },
    {
      keyword: "room",
      label: m.activity_filter_room({}, messageOptions),
      variant: "secondary",
      options: (input) =>
        filterOptions(
          input,
          rooms.map((r) => ({ value: r.id, label: entityDisplayName("room", r) })),
        ),
      resolveLabel: (id) => {
        const room = rooms.find((r) => r.id === id);
        return room ? entityDisplayName("room", room) : null;
      },
    },
    {
      keyword: "since",
      label: m.activity_filter_since({}, messageOptions),
      variant: "secondary",
      options: (input) => filterOptions(input, sinceOptions),
      resolveLabel: (value) => sinceOptions.find((o) => o.value === value)?.label ?? null,
    },
  ]);

  const selection = createTableSelection();

  function safeParsePayload(raw: string): unknown {
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  async function copySelectedAsJson() {
    const ids = new Set(selection.selectedIds());
    if (ids.size === 0) return;
    const items = events
      .filter((e) => ids.has(e.id))
      .map((e) => ({
        id: e.id,
        type: e.type,
        timestamp: e.timestamp,
        message: activityMessage(e),
        source: e.source,
        payload: safeParsePayload(e.payload),
      }));
    await navigator.clipboard.writeText(JSON.stringify(items, null, 2));
  }

  const filteredEvents = $derived.by(() => {
    const typeChips = searchController.value.chips
      .filter((c) => c.keyword === "type")
      .map((c) => c.value);
    const deviceChips = searchController.value.chips
      .filter((c) => c.keyword === "device")
      .map((c) => c.value);
    const roomChips = searchController.value.chips
      .filter((c) => c.keyword === "room")
      .map((c) => c.value);
    const sinceChip = searchController.value.chips.find((c) => c.keyword === "since");
    const sinceCutoff = sinceChip ? parseSince(sinceChip.value) : null;
    const free = searchController.value.freeText.toLowerCase();

    return events.filter((e) => {
      const sourceDevice = e.source.id ? $deviceStore[e.source.id] : undefined;
      if (sourceDevice && !isHiveVisibleDevice(sourceDevice)) return false;
      if (typeChips.length > 0 && !typeChips.includes(e.type)) return false;
      if (deviceChips.length > 0 && (!e.source.id || !deviceChips.includes(e.source.id)))
        return false;
      if (roomChips.length > 0 && (!e.source.roomId || !roomChips.includes(e.source.roomId)))
        return false;
      if (sinceCutoff && new Date(e.timestamp) < sinceCutoff) return false;
      if (free) {
        const hay =
          `${activityMessage(e)} ${e.type} ${e.source.name ?? ""} ${e.source.roomName ?? ""} ${e.payload}`.toLowerCase();
        if (!hay.includes(free)) return false;
      }
      return true;
    });
  });

  let displayed = $state.raw<ActivityEvent[]>([]);
  const searching = $derived(
    !!searchController.value.freeText || searchController.value.chips.length > 0,
  );

  $effect(() => {
    const matches = filteredEvents;
    if (searching && hasMore && matches.length < PAGE_SIZE) {
      if (!loadingMore) untrack(() => void loadMore());
      return;
    }
    displayed = matches;
    untrack(() => selection.pruneTo(matches.map((event) => event.id)));
  });

  function markNew(id: string) {
    const next = new Set(recentIds);
    next.add(id);
    recentIds = next;
    setTimeout(() => {
      const cleared = new Set(recentIds);
      cleared.delete(id);
      recentIds = cleared;
    }, 1800);
  }

  async function loadInitial(advancedMode = advanced, mergeCurrent = false) {
    const res = await client
      .query<{ activity: ActivityEvent[] }>(
        ACTIVITY_QUERY,
        {
          filter: { advanced: advancedMode, limit: PAGE_SIZE },
        },
        { requestPolicy: "network-only" },
      )
      .toPromise();
    if (res.data) {
      const queried = res.data.activity;
      const combined =
        mergeCurrent && advanced === advancedMode
          ? [...new Map([...queried, ...events].map((event) => [event.id, event])).values()]
          : queried;
      const next = boundActivityEvents(combined);
      persistActivitySnapshot(advancedMode, next);
      if (advanced !== advancedMode) return;
      events = next;
      hasMore = next.length < MAX_CACHED_EVENTS && queried.length === PAGE_SIZE;
    }
    if (advanced === advancedMode) ready = true;
  }

  async function loadMore() {
    if (loadingMore || !hasMore) return;
    const mode = advanced;
    const limit = searching
      ? Math.min(PAGE_SIZE * 3, MAX_CACHED_EVENTS - events.length)
      : PAGE_SIZE;
    const oldest = events[events.length - 1];
    if (!oldest || limit <= 0) return;
    loadingMore = true;
    try {
      const res = await client
        .query<{ activity: ActivityEvent[] }>(
          ACTIVITY_QUERY,
          {
            filter: { advanced, limit, before: oldest.id },
          },
          { requestPolicy: "network-only" },
        )
        .toPromise();
      if (advanced !== mode) return;
      if (res.data) {
        const seen = new Set(events.map((e) => e.id));
        const fresh = res.data.activity.filter((e) => !seen.has(e.id));
        const combined = [...events, ...fresh];
        events = boundActivityEvents(combined);
        persistActivitySnapshot(advanced, events);
        hasMore =
          fresh.length > 0 &&
          events.length === combined.length &&
          events.length < MAX_CACHED_EVENTS &&
          res.data.activity.length === limit;
      } else {
        hasMore = false;
      }
    } finally {
      loadingMore = false;
    }
  }

  function startSubscription() {
    if (!client) return;
    if (subUnsub) {
      subUnsub();
      subUnsub = null;
    }
    const subscriptionMode = advanced;
    const sub = client
      .subscription<{ activityStream: ActivityEvent }>(ACTIVITY_STREAM, {
        advanced: subscriptionMode,
      })
      .subscribe((result) => {
        if (advanced !== subscriptionMode) return;
        if (!result.data) return;
        const evt = result.data.activityStream;
        if (events.some((e) => e.id === evt.id)) return;
        const next = [evt, ...events];
        events = boundActivityEvents(next);
        if (events.length !== next.length) hasMore = false;
        persistActivitySnapshot(subscriptionMode, events);
        markNew(evt.id);
      });
    subUnsub = sub.unsubscribe;
  }

  function toggleAdvanced(next: boolean) {
    advanced = next;
    profile.set("activity.advanced", next);
    const restored = loadActivitySnapshot(next);
    hasMore = false;
    events = restored ?? [];
    ready = restored !== null;
    void loadInitial(next);
    startSubscription();
  }

  onMount(() => {
    const mountedMode = advanced;
    void loadInitial(mountedMode).then(() => {
      if (advanced === mountedMode) startSubscription();
    });
  });

  $effect(() => {
    pageHeader.breadcrumbs = [{ label: m.nav_activity({}, messageOptions) }];
  });

  onGraphQLRecovered(() => {
    void loadInitial(advanced, true);
  });

  onDestroy(() => {
    if (subUnsub) {
      subUnsub();
      subUnsub = null;
    }
  });
</script>

<div class="page-enter flex h-[calc(100vh-8rem)] flex-col gap-4">
  <div class="flex items-center gap-4">
    <div class="min-w-0 flex-1">
      <HiveSearchbar
        controller={searchController}
        chips={searchChipConfigs}
        placeholder={m.activity_search({}, messageOptions)}
        debounceMs={500}
        commitOnBlur
      />
    </div>
    <div
      class="flex shrink-0 items-stretch overflow-hidden transition-[max-width,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
      style:max-width={selection.count > 0 ? "24rem" : "0px"}
      style:opacity={selection.count > 0 ? "1" : "0"}
      aria-hidden={selection.count === 0}
    >
      <TableSelectionToolbar count={selection.count} onclear={() => selection.clear()}>
        {#snippet actions()}
          <Button variant="secondary" size="sm" onclick={copySelectedAsJson}>
            <Copy class="mr-1 size-3.5" />
            {m.common_copy({}, messageOptions)}
          </Button>
        {/snippet}
      </TableSelectionToolbar>
    </div>
    <div class="flex items-center gap-2">
      <Switch id="advanced-toggle" checked={advanced} onCheckedChange={toggleAdvanced} />
      <label for="advanced-toggle" class="text-sm text-foreground select-none"
        >{m.activity_advanced({}, messageOptions)}</label
      >
    </div>
  </div>

  {#if ready && events.length === 0}
    <div class="rounded-lg shadow-card bg-card p-12 text-center">
      <p class="text-muted-foreground">{m.activity_empty({}, messageOptions)}</p>
    </div>
  {:else if ready && !loadingMore && displayed.length === 0}
    <div class="rounded-lg shadow-card bg-card p-12 text-center">
      <p class="text-muted-foreground">{m.activity_no_match({}, messageOptions)}</p>
    </div>
  {:else if displayed.length}
    <div class="flex-1 min-h-0">
      <ActivityNavigationTable
        events={displayed}
        {recentIds}
        {hasMore}
        {loadingMore}
        {selection}
        onLoadMore={loadMore}
      />
    </div>
  {/if}
</div>
