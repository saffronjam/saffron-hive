<script lang="ts">
  import { onMount, onDestroy, untrack } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import { fade, slide } from "svelte/transition";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { getContextClient } from "@urql/svelte";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { profile } from "$lib/stores/profile.svelte";
  import { formatTimestamp } from "$lib/time-format";
  import { me } from "$lib/stores/me.svelte";
  import { assistantAvailability } from "$lib/stores/assistant-availability.svelte";
  import { auth } from "$lib/stores/auth.svelte";
  import {
    boundSessionSnapshotList,
    loadSessionSnapshot,
    saveSessionSnapshot,
  } from "$lib/session-cache";
  import HiveLogo from "$lib/components/icons/hive-logo.svelte";
  import ActivityNavigationTable from "$lib/components/activity-navigation-table.svelte";
  import ActivityEvidence from "$lib/components/activity-evidence.svelte";
  import ActivityConditionPicker from "$lib/components/activity-condition.svelte";
  import ActivityRange from "$lib/components/activity-range.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig, SearchChip, ChipOption } from "$lib/components/hive-searchbar";
  import {
    createUrlSearchState,
    searchStateFromUrl,
    type UrlSearchState,
  } from "$lib/search-state.svelte";
  import { Switch } from "$lib/components/ui/switch";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Pause, Play, MessageCircle, X, LoaderCircle } from "@lucide/svelte";
  import { activityAnswer, activityTypeOptions } from "$lib/i18n/activity";
  import { m } from "$lib/i18n/messages";
  import { chipLabel } from "$lib/i18n/vocabulary";
  import { compareLocalized } from "$lib/i18n/format";
  import { capabilityLabel } from "$lib/target-resolve";
  import { locale } from "$lib/i18n/locale.svelte";
  import {
    activityQuery,
    activityStream,
    activitySearch,
    catalogQuery,
    reportQuery,
    askActivity,
    chatAboutActivity,
  } from "$lib/activity";
  import type {
    ActivityQuery,
    ActivityFilter,
    ActivityCondition,
    ActivityCatalogQuery,
    ActivityReportQuery,
    AskActivityMutation,
  } from "$lib/gql/graphql";

  type ActivityEvent = ActivityQuery["activity"][number];
  type Report = ActivityReportQuery["activityReport"];
  const PAGE_SIZE = 50;
  const client = getContextClient();
  const messageOptions = $derived(locale.messageOptions());
  let catalog = $state.raw<ActivityCatalogQuery>();
  const sources = $derived(catalog?.activityCatalog.sources ?? []);
  const claude = $derived(assistantAvailability.enabled);
  const zone = $derived.by(() => {
    const zone = catalog?.activityCatalog.timezone;
    return zone && zone !== "Local" ? zone : Intl.DateTimeFormat().resolvedOptions().timeZone;
  });
  function timestamp(date: Date) {
    return formatTimestamp(date, me.user?.timeFormat ?? "24h", zone);
  }
  const search = createUrlSearchState({ active: () => page.url.pathname === "/activity" });
  const defaultAdvanced = profile.get("activity.advanced", false);
  const query = $derived(activitySearch(search.value, defaultAdvanced));
  const { filter, conditions, live, filtered } = $derived(query);
  const history = $derived(conditions.length > 0);
  const selectedFields = $derived([...new Set(conditions.map((c) => c.field))]);
  const advanced = $derived(!!filter.advanced);
  const fields = $derived.by(() => {
    const all = catalog?.activityCatalog.fields ?? [];
    const selected = sources.filter(
      (s) =>
        search.value.chips.some((c) => c.keyword === s.kind && c.value === s.id) && s.fields.length,
    );
    const options = all.filter(
      (f) => selected.some((d) => d.fields.includes(f.name)) || selectedFields.includes(f.name),
    );
    return selected.length && options.length ? options : all;
  });

  const visible = [
    "type",
    "room",
    "device",
    "device-type",
    "role",
    "capability",
    "scene",
    "effect",
    "automation",
    "webhook",
  ];
  const barState = $derived({
    freeText: search.value.freeText,
    chips: search.value.chips.filter((c) => visible.includes(c.keyword)),
  });
  const searchController: UrlSearchState = {
    get value() {
      return barState;
    },
    set(next, options) {
      const hidden = search.value.chips.filter(
        (c) =>
          !visible.includes(c.keyword) &&
          (c.keyword !== "label" || search.value.freeText === next.freeText),
      );
      search.set({ ...next, chips: [...next.chips, ...hidden] }, options);
    },
  };
  function replace(keys: string[], next: SearchChip[]) {
    search.set({
      ...search.value,
      chips: [...search.value.chips.filter((c) => !keys.includes(c.keyword)), ...next],
    });
  }
  function toggleAdvanced(next: boolean) {
    profile.set("activity.advanced", next);
    const available = activityTypeOptions([], next).map((item) => item.value);
    search.set({
      ...search.value,
      chips: [
        ...search.value.chips.filter(
          (c) => c.keyword !== "advanced" && (c.keyword !== "type" || available.includes(c.value)),
        ),
        { keyword: "advanced", value: String(next) },
      ],
    });
  }
  function setCondition(index: number, next?: ActivityCondition) {
    const updated = conditions.slice();
    if (next) updated[index] = next;
    else updated.splice(index, 1);
    replace(
      ["field", "op", "value", "type", "scene", "effect", "automation", "webhook"],
      updated.flatMap((c) => [
        { keyword: "field", value: c.field },
        { keyword: "op", value: c.comparison },
        ...c.values.map((value) => ({ keyword: "value", value })),
      ]),
    );
  }
  function setRange(period?: string, from?: string, to?: string) {
    replace(
      ["since", "from", "to"],
      period
        ? [{ keyword: "since", value: period }]
        : from && to
          ? [
              { keyword: "from", value: from },
              { keyword: "to", value: to },
            ]
          : [],
    );
  }
  const searchChipConfigs = $derived.by<ChipConfig[]>(() => {
    const o = messageOptions;
    function optionLabel(kind: string, id: string, name: string) {
      if (kind === "capability") return capabilityLabel(id);
      if (kind === "role" || kind === "device-type") return chipLabel(id);
      return name;
    }
    function config(
      keyword: string,
      label: string,
      items: ChipOption[] = sources
        .filter((s) => s.kind === keyword)
        .map((s) => ({ value: s.id, label: optionLabel(keyword, s.id, s.name) }))
        .sort((a, b) => compareLocalized(a.label, b.label)),
    ): ChipConfig {
      return {
        keyword,
        label,
        variant: "secondary",
        options: (input) =>
          items.filter((t) =>
            (t.label + " " + t.value).toLowerCase().includes(input.toLowerCase()),
          ),
        resolveLabel: (id) => items.find((t) => t.value === id)?.label ?? null,
      };
    }
    const common = [
      config("device", m.activity_filter_device({}, o)),
      config("room", m.activity_filter_room({}, o)),
      config("device-type", m.target_subject_device_type({}, o)),
      config("role", m.target_subject_device_role({}, o)),
      config("capability", m.activity_filter_capability({}, o)),
    ];
    return history
      ? common
      : [
          config("type", m.activity_filter_type({}, o), activityTypeOptions([], advanced)),
          ...common,
          config("scene", m.activity_type_scene({}, o)),
          config("effect", m.field_effect({}, o)),
          config("automation", m.activity_type_automation({}, o)),
          config("webhook", m.activity_type_webhook({}, o)),
        ];
  });

  let events = $state.raw<ActivityEvent[]>([]);
  let report = $state.raw<Report>();
  let recentIds = $state(new Set<string>());
  let paused = $state<string>();
  let ready = $state(false);
  const loading = delayedLoading(() => !ready && !error);
  let hasMore = $state(false);
  let loadingMore = $state(false);
  let error = $state(false);
  let version = 0;
  let unsubscribe: (() => void) | undefined;
  let refreshTimer: ReturnType<typeof setTimeout> | undefined;

  function merge(next: ActivityEvent[]) {
    const seen = new Set<string>();
    return next.filter((event) => {
      const key =
        !advanced && event.type.startsWith("effect.") && event.runId
          ? "run:" + event.runId
          : event.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  function stop() {
    version++;
    clearTimeout(refreshTimer);
    unsubscribe?.();
    unsubscribe = undefined;
    loadingMore = false;
  }
  function currentFilter(): ActivityFilter {
    return { ...filter, limit: PAGE_SIZE, until: filter.until ?? (live ? paused : undefined) };
  }
  function snapshot(r: Report): ActivityFilter {
    return { ...filter, period: undefined, since: r.since, until: r.until, limit: PAGE_SIZE };
  }
  async function loadReport(id: number) {
    const result = await client
      .query(
        reportQuery,
        { filter: currentFilter(), conditions },
        { requestPolicy: "network-only" },
      )
      .toPromise();
    if (id !== version) return;
    if (result.data) report = result.data.activityReport;
    else error = true;
    if (history) ready = true;
  }
  function subscribe(id: number) {
    const sub = client
      .subscription(activityStream, { filter: currentFilter() })
      .subscribe((result) => {
        const event = result.data?.activityStream;
        if (!event || id !== version || paused || events.some((e) => e.id === event.id)) return;
        const next = merge([event, ...events]);
        const limit = Math.max(events.length, 500);
        if (next.length > limit) hasMore = true;
        events = next.slice(0, limit);
        recentIds = new Set([...recentIds, event.id]);
        setTimeout(() => {
          const ids = new Set(recentIds);
          ids.delete(event.id);
          recentIds = ids;
        }, 1800);
        if (filtered && !refreshTimer)
          refreshTimer = setTimeout(() => {
            refreshTimer = undefined;
            void loadReport(id);
          }, 2000);
      });
    unsubscribe = sub.unsubscribe;
  }
  async function load(reset: boolean) {
    stop();
    refreshTimer = undefined;
    const id = version;
    error = false;
    if (reset) {
      report = undefined;
      events = [];
      ready = false;
    }
    if (filtered) void loadReport(id);
    if (history) return;
    if (live && !paused) subscribe(id);
    const head = BigInt(events[0]?.id ?? 0);
    const result = await client
      .query(activityQuery, { filter: currentFilter() }, { requestPolicy: "network-only" })
      .toPromise();
    if (id !== version) return;
    ready = true;
    if (!result.data) {
      error = true;
      return;
    }
    const page = result.data.activity;
    const newer = events.filter(
      (e) => BigInt(e.id) > head && BigInt(e.id) > BigInt(page[0]?.id ?? 0),
    );
    const overlap = events.findIndex((e) => e.id === page.at(-1)?.id);
    events = merge([...newer, ...page, ...(overlap >= 0 ? events.slice(overlap + 1) : [])]);
    hasMore = page.length === PAGE_SIZE;
  }
  async function loadMore() {
    if (loadingMore || (!hasMore && !report?.next)) return;
    const id = version;
    loadingMore = true;
    try {
      if (history && report?.next) {
        const res = await client
          .query(reportQuery, { filter: snapshot(report), conditions, cursor: report.next })
          .toPromise();
        if (version !== id) return;
        const next = res.data?.activityReport;
        if (next) report = { ...report, next: next.next, items: [...report.items, ...next.items] };
        else error = true;
      } else if (!history && events.length) {
        const res = await client
          .query(
            activityQuery,
            { filter: { ...currentFilter(), before: events.at(-1)!.id } },
            { requestPolicy: "network-only" },
          )
          .toPromise();
        if (version !== id) return;
        if (!res.data) {
          error = true;
          hasMore = false;
          return;
        }
        const more = res.data.activity;
        hasMore = more.length === PAGE_SIZE;
        events = merge([...events, ...more]);
      }
    } finally {
      if (version === id) loadingMore = false;
    }
  }
  function toggleLive() {
    if (paused) {
      paused = undefined;
      void load(false);
    } else {
      paused = new Date().toISOString();
      stop();
      if (filtered) void loadReport(version);
    }
  }
  async function loadCatalog() {
    const result = await client
      .query(catalogQuery, {}, { requestPolicy: "network-only" })
      .toPromise();
    if (result.data) catalog = result.data;
    else error = true;
  }
  onMount(() => {
    void loadCatalog();
  });
  $effect(() => {
    pageHeader.breadcrumbs = [{ label: m.nav_activity({}, messageOptions) }];
  });
  const queryKey = $derived(JSON.stringify(query));
  $effect(() => {
    if (!queryKey) return;
    untrack(() => {
      cancelAsk();
      chatError = false;
      if (!live) paused = undefined;
      void load(true);
    });
  });
  onGraphQLRecovered(() => {
    void loadCatalog();
    if (!paused && live) void load(false);
  });
  onDestroy(stop);

  let prompt = $state("");
  type Question = { key: string; text: string };
  const questionCache = `activity-questions:${auth.user?.id}`;
  const cached = loadSessionSnapshot<Question[]>(sessionStorage, questionCache, 1);
  let questions = $state.raw<Question[]>(Array.isArray(cached) ? cached : []);
  let suggestion = $state.raw<AskActivityMutation["askActivity"]>();
  let thinking = $state(false);
  let importing = $state(false);
  let assistantError = $state("");
  let chatError = $state(false);
  let attempt = 0;
  const asked = $derived(questions.find((entry) => entry?.key === queryKey)?.text);
  let lastQuestion: string | undefined;
  $effect(() => {
    const submitted = asked;
    if (submitted || untrack(() => prompt.trim()) === lastQuestion) prompt = submitted ?? "";
    lastQuestion = submitted;
  });
  function cancelAsk() {
    attempt++;
    thinking = false;
    assistantError = "";
    suggestion = undefined;
  }
  function clearQuery() {
    cancelAsk();
    if (asked === prompt.trim()) prompt = "";
    search.set({
      chips: search.value.chips.filter((c) => c.keyword === "advanced"),
      freeText: "",
    });
  }
  async function ask(source?: string) {
    const text = prompt.trim();
    if (!text || thinking) return;
    const id = ++attempt;
    thinking = true;
    assistantError = "";
    suggestion = undefined;
    const result = await client
      .mutation(askActivity, {
        question: text,
        selection: source,
        unit: me.user?.temperatureUnit ?? "celsius",
      })
      .toPromise();
    if (id !== attempt) return;
    thinking = false;
    const data = result.data?.askActivity;
    if (data?.href) {
      const next = searchStateFromUrl(new URL(data.href, page.url));
      const key = JSON.stringify(activitySearch(next, defaultAdvanced));
      questions = boundSessionSnapshotList(
        1,
        [{ key, text }, ...questions.filter((entry) => entry?.key !== key)],
        20,
        64 * 1024,
      );
      saveSessionSnapshot(sessionStorage, questionCache, 1, questions);
      search.set(next, { replaceState: false });
    } else if (data?.clarification || data?.choices.length) suggestion = data;
    else assistantError = m.activity_query_ask_error({}, messageOptions);
  }
  async function chat() {
    if (!filtered || importing) return;
    importing = true;
    chatError = false;
    const result = await client
      .mutation(chatAboutActivity, {
        filter: report ? snapshot(report) : currentFilter(),
        conditions,
        question: asked,
        clientId: crypto.randomUUID(),
      })
      .toPromise();
    importing = false;
    if (result.data)
      await goto("/assistant?chat=" + encodeURIComponent(result.data.chatAboutActivity.id));
    else chatError = true;
  }
  const lights = $derived(
    (filter.roles?.length === 1 && filter.roles[0] === "light") ||
      (filter.deviceTypes?.length === 1 && filter.deviceTypes[0] === "light"),
  );
  const numeric = $derived(conditions.length === 1 && report?.items[0]?.end == null);
  const answer = $derived(report && activityAnswer(report, conditions, numeric, timestamp, lights));
  const querySlide = $derived({ duration: prefersReducedMotion.current ? 0 : 180 });
  const aiResult = $derived(claude && !!asked);
</script>

{#snippet result()}
  <p
    role="status"
    class="mt-3 border-t pt-3 text-sm font-medium wrap-anywhere"
    in:slide={querySlide}
  >
    {answer}
  </p>
{/snippet}

<div class="page-enter @container flex h-[calc(100dvh-8rem)] min-h-0 flex-col gap-3">
  <div class="grid shrink-0 grid-cols-1 gap-3 @4xl:grid-cols-2">
    <section
      class="@container min-w-0 rounded-lg bg-card p-3 shadow-card sm:p-4"
      aria-labelledby="activity-query"
    >
      <div class="mb-3 flex min-h-8 flex-wrap items-center gap-2">
        <h2 class="mr-auto text-base font-medium" id="activity-query">
          {m.shared_filters({}, messageOptions)}
        </h2>
        {#if filtered}
          <Button
            variant="ghost"
            size="sm"
            class="@max-lg:size-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
            onclick={clearQuery}
          >
            <X /><span class="@max-lg:sr-only"
              >{m.activity_query_filters_clear({}, messageOptions)}</span
            >
          </Button>
        {/if}
        {#if !history}
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-2">
              <Switch id="advanced-toggle" checked={advanced} onCheckedChange={toggleAdvanced} />
              <label for="advanced-toggle" class="text-sm select-none"
                >{m.activity_advanced({}, messageOptions)}</label
              >
            </div>
            {#if live}
              <Button
                variant={paused ? "secondary" : "outline"}
                size="sm"
                class="min-w-24"
                onclick={toggleLive}
                disabled={!ready && !paused}
              >
                {#if paused}<Play />{m.common_resume({}, messageOptions)}{:else}<Pause
                  />{m.common_pause({}, messageOptions)}{/if}
              </Button>
            {/if}
          </div>
        {/if}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <div class="min-w-0 grow basis-52" oninput={cancelAsk}>
          <HiveSearchbar
            controller={searchController}
            filterControls
            surface="card"
            chips={searchChipConfigs}
            placeholder={history
              ? m.activity_query_device_search({}, messageOptions)
              : m.activity_search({}, messageOptions)}
            debounceMs={350}
            commitOnBlur
          />
        </div>
        {#if !history}
          <ActivityConditionPicker {fields} onchange={(next) => setCondition(0, next)} />
        {/if}
        <ActivityRange {filter} {zone} {history} onchange={setRange} />
      </div>
      {#if history}
        <div class="mt-3 flex flex-wrap items-center gap-2" in:slide={querySlide}>
          {#each conditions as condition, i}
            {#if i > 0}<span class="text-xs text-muted-foreground"
                >{m.target_connector_and({}, messageOptions)}</span
              >{/if}
            <ActivityConditionPicker
              {fields}
              {condition}
              onchange={(next) => setCondition(i, next)}
            />
          {/each}
          <ActivityConditionPicker
            {fields}
            adding
            onchange={(next) => setCondition(conditions.length, next)}
          />
        </div>
      {/if}
      {#if error}
        <p class="mt-3 text-sm text-destructive" role="alert" in:slide={querySlide}>
          {m.common_error_load_data({}, messageOptions)}
        </p>
      {/if}
      {#if answer && !aiResult}
        {@render result()}
      {/if}
    </section>
    {#if claude}
      <section
        class="@container min-w-0 rounded-lg bg-card p-3 shadow-card sm:p-4"
        aria-labelledby="activity-agent"
      >
        <div class="mb-3 flex min-h-8 flex-wrap items-center gap-2">
          <h2 class="flex items-center gap-2 text-base font-medium" id="activity-agent">
            <HiveLogo class="size-5" />
            {m.activity_query_agent({}, messageOptions)}
          </h2>
          {#if thinking}
            <span
              class="flex items-center gap-2 text-sm text-muted-foreground"
              role="status"
              transition:fade={querySlide}
            >
              <LoaderCircle class="size-4 motion-safe:animate-spin" />
              <span class="@max-lg:sr-only">{m.assistant_thinking({}, messageOptions)}</span>
            </span>
          {/if}
          <Button
            class="ml-auto"
            size="sm"
            variant="ghost"
            onclick={chat}
            disabled={!filtered || importing}
          >
            {#if importing}<LoaderCircle class="motion-safe:animate-spin" />{:else}<MessageCircle
              />{/if}
            {m.activity_query_chat({}, messageOptions)}
          </Button>
        </div>
        <form
          aria-busy={thinking}
          onsubmit={(e) => {
            e.preventDefault();
            void ask();
          }}
        >
          <Input
            bind:value={prompt}
            enterkeyhint="send"
            aria-label={m.activity_query_ask({}, messageOptions)}
            placeholder={m.assistant_placeholder({}, messageOptions)}
            onkeydown={(e) => {
              if (e.key === "Escape") cancelAsk();
            }}
            oninput={cancelAsk}
          />
        </form>
        {#if suggestion}
          <div
            class="mt-3 flex flex-wrap items-center gap-2 border-t pt-3 text-sm"
            role="status"
            transition:slide={querySlide}
          >
            <span class="min-w-0 wrap-anywhere"
              >{suggestion.clarification || m.activity_query_choose({}, messageOptions)}</span
            >
            {#each suggestion.choices as choice}
              <Button
                class="max-w-full"
                size="sm"
                variant="outline"
                onclick={() => ask(choice.kind + ":" + choice.id)}
              >
                <span class="truncate">{choice.name}</span>
              </Button>
            {/each}
          </div>
        {:else if assistantError || chatError}
          <p class="mt-3 text-sm text-destructive" role="alert" in:slide={querySlide}>
            {assistantError || m.common_error_generic({}, messageOptions)}
          </p>
        {:else if answer && aiResult && !thinking}
          {@render result()}
        {/if}
      </section>
    {/if}
  </div>
  {#if !ready && !error}
    {#if loading.visible}
      <div class="flex justify-center p-8 text-muted-foreground">
        <LoaderCircle class="size-5 motion-safe:animate-spin" />
      </div>
    {/if}
  {:else if history && report?.items.length}
    <div class="editor-enter-body flex-1 min-h-0">
      <ActivityEvidence
        {report}
        {timestamp}
        {numeric}
        fields={selectedFields}
        {loadingMore}
        onLoadMore={loadMore}
      />
    </div>
  {:else if events.length}
    <div class="editor-enter-body flex-1 min-h-0">
      <ActivityNavigationTable
        {events}
        {timestamp}
        showDates={!!filter.period || !!filter.since || !live}
        {advanced}
        {recentIds}
        {hasMore}
        {loadingMore}
        onLoadMore={loadMore}
      />
    </div>
  {:else if !error && !report}
    <div
      class="editor-enter-body rounded-lg shadow-card bg-card p-12 text-center text-muted-foreground"
    >
      {filtered ? m.activity_no_match({}, messageOptions) : m.activity_empty({}, messageOptions)}
    </div>
  {/if}
</div>
