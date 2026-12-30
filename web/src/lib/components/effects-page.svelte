<script lang="ts">
  import { toast } from "svelte-sonner";
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { measureMount } from "$lib/perf";
  import { getContextClient, queryStore, subscriptionStore } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { onGraphQLRecovered } from "$lib/graphql/app-recovery";
  import { prefetchDetail } from "$lib/prefetch-detail";
  import { effectsStore, type Effect as StoredEffect } from "$lib/stores/effects.svelte";
  import { matchesEffectFilter } from "$lib/effect-search";
  import { uniqueFilterOptions } from "$lib/list-helpers";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { Button } from "$lib/components/ui/button/index.js";
  import EffectCapabilityChip from "$lib/components/effect-capability-chip.svelte";
  import { Input } from "$lib/components/ui/input/index.js";
  import HiveChip from "$lib/components/hive-chip.svelte";
  import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
  } from "$lib/components/ui/dialog/index.js";
  import EntityCard from "$lib/components/entity-card.svelte";
  import EffectTable from "$lib/components/effect-table.svelte";
  import EffectRunTargetDrawer from "$lib/components/effect-run-target-drawer.svelte";
  import TableSelectionToolbar from "$lib/components/table-selection-toolbar.svelte";
  import { createTableSelection } from "$lib/utils/table-selection.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig } from "$lib/components/hive-searchbar";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import AnimatedGrid from "$lib/components/animated-grid.svelte";
  import ListView from "$lib/components/list-view.svelte";
  import ConfirmDialog from "$lib/components/confirm-dialog.svelte";
  import { Check, Plus, Sparkles, Play, Zap } from "@lucide/svelte";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { profile, type ListView as ListViewMode } from "$lib/stores/profile.svelte";
  import { EffectKind, type Effect, type NativeEffectOption } from "$lib/gql/graphql";
  import { nativeEffectSupportSummary } from "$lib/native-effect";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { localizedNamesStore } from "$lib/stores/localized-names.svelte";
  import { entityDisplayName } from "$lib/utils";

  interface Props {
    /**
     * Whether this is the page the user is on. The component outlives
     * navigation — the layout keeps it mounted after the first visit — so
     * shared surfaces (the page header) and timers gate on this.
     */
    visible: boolean;
  }

  let { visible }: Props = $props();

  type EffectSummary = Pick<
    Effect,
    | "revision"
    | "id"
    | "name"
    | "source"
    | "icon"
    | "pattern"
    | "kind"
    | "nativeName"
    | "loop"
    | "durationMs"
    | "requiredCapabilities"
  > & {
    tracks: { id: string; clips: { id: string }[] }[];
  };

  interface CreatedBy {
    id: string;
    username: string;
    name: string;
  }

  interface EffectRow extends EffectSummary {
    createdBy?: CreatedBy | null;
  }

  type NativeOption = Pick<
    NativeEffectOption,
    | "name"
    | "displayName"
    | "source"
    | "confirmedDeviceCount"
    | "untestedDeviceCount"
    | "unsupportedDeviceCount"
  >;

  interface NativeCardEntity {
    id: string;
    name: string;
    icon?: string | null;
    nativeName: string;
  }

  const NATIVE_OPTIONS_QUERY = graphql(`
    query EffectsPageNativeOptions {
      nativeEffectOptions {
        name
        displayName
        source
        confirmedDeviceCount
        untestedDeviceCount
        unsupportedDeviceCount
      }
    }
  `);
  const NATIVE_SUPPORT_CHANGED = graphql(`
    subscription EffectsPageNativeSupportChanged {
      nativeEffectSupportChanged
    }
  `);

  const clientRef = getContextClient();
  const effects = $derived(effectsStore.items);
  const nativeOptionsQuery = queryStore({ client: clientRef, query: NATIVE_OPTIONS_QUERY });
  const nativeSupportUpdates = subscriptionStore({
    client: clientRef,
    query: NATIVE_SUPPORT_CHANGED,
  });
  const nativeOptions = $derived<NativeOption[]>(
    $nativeOptionsQuery.data?.nativeEffectOptions ?? [],
  );
  $effect(() => {
    if (!$nativeSupportUpdates.data?.nativeEffectSupportChanged) return;
    nativeOptionsQuery.reexecute({ requestPolicy: "network-only" });
  });
  onGraphQLRecovered(() => {
    nativeOptionsQuery.reexecute({ requestPolicy: "network-only" });
  });
  let createDialogOpen = $state(false);
  import { defaultPattern, patternLabel, frame, stripBackground } from "$lib/pattern";
  let newKind = $state<EffectKind>(EffectKind.Timeline);
  const creationOptions = $derived([
    {
      kind: EffectKind.Timeline,
      title: m.effects_timeline({}, locale.messageOptions()),
      description: m.effects_timeline_description({}, locale.messageOptions()),
    },
    {
      kind: EffectKind.Pattern,
      title: m.pattern_name({}, locale.messageOptions()),
      description: m.effects_pattern_description({}, locale.messageOptions()),
    },
  ]);
  let newEffectName = $state("");
  let createLoading = $state(false);
  let newEffectNameInput = $state<HTMLInputElement | null>(null);
  let deleteConfirm = $state<EffectRow | null>(null);
  let deleteLoading = $state(false);
  let view = $state<ListViewMode>(profile.get("view.effects", "card"));
  const selection = createTableSelection();
  let batchDeleteConfirm = $state(false);
  let batchDeleteLoading = $state(false);
  let runDrawer = $state<
    | { mode: "timeline"; effectId: string; requiredCapabilities: readonly string[] }
    | { mode: "native"; nativeName: string; requiredCapabilities: readonly string[] }
    | null
  >(null);

  $effect(() => {
    if (!visible) return;
    void locale.currentLanguage;
    pageHeader.breadcrumbs = [{ label: m.effects_title({}, locale.messageOptions()) }];
    pageHeader.actions = [
      {
        label: m.effects_create({}, locale.messageOptions()),
        mobileLabel: m.effects_create_short({}, locale.messageOptions()),
        icon: Plus,
        onclick: () => (createDialogOpen = true),
      },
    ];
    pageHeader.viewToggle = {
      value: view,
      onchange: (nextView) => {
        view = nextView;
        profile.set("view.effects", nextView);
      },
    };
  });

  async function handleRename(effect: EffectRow, newName: string) {
    if (!clientRef) return;

    try {
      await effectsStore.update(clientRef, {
        expectedRevision: effect.revision,
        id: effect.id,
        name: newName,
      });
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.effects_error_rename({}, locale.messageOptions())));
    }
  }

  async function handleIconChange(effect: EffectRow, icon: string | null) {
    if (!clientRef) return;

    try {
      await effectsStore.update(clientRef, {
        expectedRevision: effect.revision,
        id: effect.id,
        icon,
      });
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.effects_error_icon({}, locale.messageOptions())));
    }
  }

  async function handleDelete() {
    if (!clientRef || !deleteConfirm) return;
    deleteLoading = true;

    try {
      await effectsStore.delete(clientRef, deleteConfirm.id);
    } catch (e) {
      deleteLoading = false;
      toast.error(graphqlErrorMessage(e, m.effects_error_delete({}, locale.messageOptions())));
      return;
    }
    deleteLoading = false;
    deleteConfirm = null;
  }

  async function handleBatchDelete() {
    if (!clientRef) return;
    const ids = selection.selectedIds();
    if (ids.length === 0) {
      batchDeleteConfirm = false;
      return;
    }
    batchDeleteLoading = true;

    try {
      await effectsStore.deleteMany(clientRef, ids);
    } catch (e) {
      batchDeleteLoading = false;
      toast.error(graphqlErrorMessage(e, m.effects_error_delete_many({}, locale.messageOptions())));
      return;
    }
    batchDeleteLoading = false;
    batchDeleteConfirm = false;
    selection.clear();
  }

  async function handleCreate(options: { keepOpen?: boolean } = {}) {
    if (!clientRef || !newEffectName.trim()) return;
    createLoading = true;

    let created: StoredEffect;
    try {
      created = await effectsStore.create(clientRef, {
        name: newEffectName.trim(),
        kind: newKind,
        pattern: newKind === EffectKind.Pattern ? defaultPattern() : undefined,
        loop: false,
        durationMs: 0,
        tracks: [],
        nativeName: null,
      });
    } catch (e) {
      createLoading = false;
      toast.error(graphqlErrorMessage(e, m.effects_error_create({}, locale.messageOptions())));
      return;
    }

    createLoading = false;
    newEffectName = "";

    if (options.keepOpen) {
      newEffectNameInput?.focus();
      return;
    }

    createDialogOpen = false;
    goto(`/effects/${created.id}`);
  }

  function openTimelineRun(effect: EffectRow) {
    runDrawer = {
      mode: "timeline",
      effectId: effect.id,
      requiredCapabilities: effect.requiredCapabilities,
    };
  }

  function openNativeRun(opt: NativeOption) {
    runDrawer = {
      mode: "native",
      nativeName: opt.name,
      requiredCapabilities: [],
    };
  }

  const searchController = createUrlSearchState({
    active: () => visible && page.url.pathname === "/effects",
  });

  const sourceOptions = $derived(
    uniqueFilterOptions([...effects, ...nativeOptions].map((effect) => effect.source)),
  );
  const kindOptions = $derived.by(() => [
    { value: "pattern", label: m.pattern_name({}, locale.messageOptions()) },
    { value: "timeline", label: m.effects_timeline({}, locale.messageOptions()) },
    { value: "native", label: m.effects_zigbee_effect({}, locale.messageOptions()) },
  ]);

  const searchChipConfigs: ChipConfig[] = $derived.by(() => [
    {
      keyword: "kind",
      label: m.effects_kind({}, locale.messageOptions()),
      variant: "secondary",
      options: () => kindOptions,
      resolveLabel: (value: string) =>
        kindOptions.find((option) => option.value === value)?.label ?? null,
    },
    {
      keyword: "source",
      label: m.effects_source({}, locale.messageOptions()),
      variant: "secondary",
      options: () => sourceOptions,
      resolveLabel: (value: string) =>
        sourceOptions.find((option) => option.value === value)?.label ?? null,
    },
  ]);

  const filteredEffects = $derived.by(() => {
    const kindValues = searchController.value.chips
      .filter((c) => c.keyword === "kind")
      .map((c) => c.value);

    const sourceValues = searchController.value.chips
      .filter((c) => c.keyword === "source")
      .map((c) => c.value);
    const query = searchController.value.freeText;
    return effects.filter(
      (e) =>
        (!kindValues.length || kindValues.includes(e.kind.toLowerCase())) &&
        matchesEffectFilter(
          e.source,
          localizedNamesStore.searchValues("effect", e.id, e.name),
          sourceValues,
          query,
        ),
    );
  });

  const filteredNativeOptions = $derived.by(() => {
    const kindValues = searchController.value.chips
      .filter((c) => c.keyword === "kind")
      .map((c) => c.value);
    if (kindValues.length > 0 && !kindValues.includes("native")) return [];
    const sourceValues = searchController.value.chips
      .filter((c) => c.keyword === "source")
      .map((c) => c.value);
    const query = searchController.value.freeText;
    return nativeOptions.filter((opt) =>
      matchesEffectFilter(opt.source, [opt.displayName, opt.name], sourceValues, query),
    );
  });

  function nativeEntity(opt: NativeOption): NativeCardEntity {
    return {
      id: `native:${opt.name}`,
      name: opt.displayName,
      nativeName: opt.name,
    };
  }

  const filteredIds = $derived([
    ...filteredEffects.map((effect) => effect.id),
    ...filteredNativeOptions.map((option) => `native:${option.name}`),
  ]);
  $effect(() => {
    selection.setDisabled(nativeOptions.map((option) => `native:${option.name}`));
    selection.pruneTo(filteredIds);
  });

  const hasAnyContent = $derived(effects.length > 0 || nativeOptions.length > 0);
  const hasAnyMatch = $derived(filteredEffects.length > 0 || filteredNativeOptions.length > 0);

  const mountTimer = measureMount("effects", {
    ready: () => effectsStore.hydrated,
    items: () => filteredEffects.length,
  });
  $effect(() => mountTimer.tick());
</script>

<div>
  {#if effectsStore.hydrated}
    <div class="page-enter">
      {#if !hasAnyContent}
        <div class="rounded-lg shadow-card bg-card p-12 text-center">
          <div
            class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted"
          >
            <Sparkles class="size-6 text-muted-foreground" />
          </div>
          <p class="text-muted-foreground">{m.effects_empty({}, locale.messageOptions())}</p>
          <Button class="mt-4" onclick={() => (createDialogOpen = true)}>
            <Plus class="size-4" />
            <span>{m.effects_create_first({}, locale.messageOptions())}</span>
          </Button>
        </div>
      {:else}
        <div class="mb-6 flex items-stretch gap-2">
          <div class="min-w-0 flex-1">
            <HiveSearchbar
              controller={searchController}
              chips={searchChipConfigs}
              placeholder={m.effects_search({}, locale.messageOptions())}
            />
          </div>
          <div
            class="flex shrink-0 items-stretch overflow-hidden transition-[max-width,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style:max-width={view === "table" && selection.count > 0 ? "32rem" : "0px"}
            style:opacity={view === "table" && selection.count > 0 ? "1" : "0"}
            aria-hidden={!(view === "table" && selection.count > 0)}
          >
            <TableSelectionToolbar count={selection.count} onclear={() => selection.clear()}>
              {#snippet actions()}
                <Button variant="destructive" size="sm" onclick={() => (batchDeleteConfirm = true)}>
                  {m.common_delete({}, locale.messageOptions())}
                </Button>
              {/snippet}
            </TableSelectionToolbar>
          </div>
        </div>

        {#if !hasAnyMatch}
          <div class="rounded-lg shadow-card bg-card p-12 text-center">
            <p class="text-muted-foreground">{m.effects_no_match({}, locale.messageOptions())}</p>
          </div>
        {:else}
          <ListView mode={view}>
            {#snippet card()}
              <AnimatedGrid>
                {#each filteredEffects as effect (effect.id)}
                  {@const trackCount = effect.tracks.length}
                  {@const clipCount = effect.tracks.reduce((s, t) => s + t.clips.length, 0)}
                  <EntityCard
                    entity={effect}
                    entityType="effect"
                    onpointerenter={(e) => prefetchDetail(clientRef, "effect", e.id)}
                    fallbackIcon={Sparkles}
                    subtitle={effect.pattern
                      ? patternLabel(effect.pattern)
                      : m.effects_summary(
                          {
                            mode: effect.loop
                              ? m.effects_loop({}, locale.messageOptions())
                              : m.effects_once({}, locale.messageOptions()),
                            tracks: trackCount,
                            clips: clipCount,
                          },
                          locale.messageOptions(),
                        )}
                    onrename={handleRename}
                    oniconchange={handleIconChange}
                    editHref={`/effects/${effect.id}`}
                    ondelete={(e) => (deleteConfirm = e)}
                  >
                    {#snippet leadingActions()}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onclick={() => openTimelineRun(effect)}
                        aria-label={m.effects_run({}, locale.messageOptions())}
                      >
                        <Play class="size-4" />
                      </Button>
                    {/snippet}
                    {#snippet footer()}
                      <div class="mt-3 flex flex-wrap items-center gap-1.5">
                        <HiveChip type="hive" />
                        {#each effect.requiredCapabilities as cap (cap)}
                          <EffectCapabilityChip capability={cap} />
                        {/each}
                        {#if effect.pattern}
                          <span
                            class="h-4 flex-1 rounded-full"
                            style:background={stripBackground(frame(effect.pattern, 32))}
                          ></span>
                        {:else if effect.requiredCapabilities.length === 0}
                          <span class="text-[11px] text-muted-foreground"
                            >{m.effects_no_required_capabilities({}, locale.messageOptions())}</span
                          >
                        {/if}
                      </div>
                    {/snippet}
                  </EntityCard>
                {/each}
                {#each filteredNativeOptions as opt (opt.name)}
                  {@const entity = nativeEntity(opt)}
                  <EntityCard
                    {entity}
                    fallbackIcon={Zap}
                    subtitle={nativeEffectSupportSummary(opt)}
                    readOnly
                  >
                    {#snippet leadingActions()}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onclick={() => openNativeRun(opt)}
                        aria-label={m.effects_run_zigbee({}, locale.messageOptions())}
                      >
                        <Play class="size-4" />
                      </Button>
                    {/snippet}
                    {#snippet footer()}
                      <div class="mt-3 flex flex-wrap items-center gap-1.5">
                        <HiveChip type="hub" label={opt.source === "lifx" ? "LIFX" : "Zigbee"} />
                      </div>
                    {/snippet}
                  </EntityCard>
                {/each}
              </AnimatedGrid>
            {/snippet}
            {#snippet table()}
              <EffectTable
                effects={filteredEffects}
                nativeOptions={filteredNativeOptions}
                {selection}
                onrun={openTimelineRun}
                onrunnative={openNativeRun}
                ondelete={(effect) => (deleteConfirm = effect)}
                oniconchange={handleIconChange}
              />
            {/snippet}
          </ListView>
        {/if}
      {/if}
    </div>
  {/if}

  <Dialog bind:open={createDialogOpen}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{m.effects_create({}, locale.messageOptions())}</DialogTitle>
      </DialogHeader>
      <form
        onsubmit={(e) => {
          e.preventDefault();
          handleCreate();
        }}
      >
        <Input
          aria-label={m.effects_name_placeholder({}, locale.messageOptions())}
          bind:ref={newEffectNameInput}
          bind:value={newEffectName}
          placeholder={m.effects_name_placeholder({}, locale.messageOptions())}
          autofocus
        />
        <div class="mt-3 grid grid-cols-2 gap-3">
          {#each creationOptions as choice}
            <Button
              type="button"
              variant="outline"
              class="h-auto min-w-0 flex-col items-start justify-start gap-1.5 px-3 py-3 text-left whitespace-normal aria-pressed:border-foreground/60 aria-pressed:bg-muted dark:aria-pressed:bg-muted"
              aria-pressed={newKind === choice.kind}
              aria-label={choice.title}
              aria-describedby={`effect-${choice.kind}-description`}
              onclick={() => (newKind = choice.kind)}
            >
              <span class="flex w-full items-center justify-between gap-1"
                >{choice.title}
                {#if newKind === choice.kind}<Check class="size-4 shrink-0" />{/if}
              </span>
              <span
                id={`effect-${choice.kind}-description`}
                class="text-sm font-normal text-muted-foreground">{choice.description}</span
              >
            </Button>
          {/each}
        </div>
        <DialogFooter class="mt-4">
          <Button
            variant="outline"
            type="button"
            onclick={() => {
              createDialogOpen = false;
              newEffectName = "";
            }}
          >
            {m.common_cancel({}, locale.messageOptions())}
          </Button>
          <Button
            variant="secondary"
            type="button"
            disabled={!newEffectName.trim() || createLoading}
            onclick={() => handleCreate({ keepOpen: true })}
          >
            {m.effects_create_more({}, locale.messageOptions())}
          </Button>
          <Button type="submit" disabled={!newEffectName.trim() || createLoading}>
            {createLoading
              ? m.effects_creating({}, locale.messageOptions())
              : m.effects_create_short({}, locale.messageOptions())}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>

  {#if runDrawer}
    {#if runDrawer.mode === "timeline"}
      <EffectRunTargetDrawer
        open={true}
        mode="timeline"
        effectId={runDrawer.effectId}
        requiredCapabilities={runDrawer.requiredCapabilities}
        onclose={() => (runDrawer = null)}
      />
    {:else}
      <EffectRunTargetDrawer
        open={true}
        mode="native"
        nativeName={runDrawer.nativeName}
        requiredCapabilities={runDrawer.requiredCapabilities}
        onclose={() => (runDrawer = null)}
        onstarted={() => nativeOptionsQuery.reexecute({ requestPolicy: "network-only" })}
      />
    {/if}
  {/if}

  <ConfirmDialog
    bind:open={
      () => deleteConfirm !== null,
      (v) => {
        if (!v) deleteConfirm = null;
      }
    }
    title={m.effects_delete_title({}, locale.messageOptions())}
    description={m.effects_delete_description(
      { name: deleteConfirm ? entityDisplayName("effect", deleteConfirm) : "" },
      locale.messageOptions(),
    )}
    confirmLabel={m.common_delete({}, locale.messageOptions())}
    loading={deleteLoading}
    onconfirm={handleDelete}
    oncancel={() => (deleteConfirm = null)}
  />

  <ConfirmDialog
    open={batchDeleteConfirm}
    title={m.effects_delete_many_title({ count: selection.count }, locale.messageOptions())}
    description={m.effects_delete_many_description({}, locale.messageOptions())}
    confirmLabel={m.common_delete({}, locale.messageOptions())}
    loading={batchDeleteLoading}
    onconfirm={handleBatchDelete}
    oncancel={() => (batchDeleteConfirm = false)}
  />
</div>
