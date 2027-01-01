<script lang="ts">
  import { integrationConnections } from "$lib/stores/integration-connections.svelte";
  import type { IntegrationsPageQuery } from "$lib/gql/graphql";
  import IntegrationStatus from "$lib/components/integration-status.svelte";
  import IntegrationPhase from "$lib/components/integration-phase.svelte";
  import { assistantAvailability } from "$lib/stores/assistant-availability.svelte";
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { getContextClient } from "@urql/svelte";
  import { toast } from "svelte-sonner";
  import { graphql } from "$lib/gql";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import AnimatedGrid from "$lib/components/animated-grid.svelte";
  import { deviceStore } from "$lib/stores/devices";
  import RemoveDevices from "$lib/components/remove-devices.svelte";
  import ConfirmDialog from "$lib/components/confirm-dialog.svelte";
  import EntityCard from "$lib/components/entity-card.svelte";
  import HiveSearchbar from "$lib/components/hive-searchbar.svelte";
  import type { ChipConfig } from "$lib/components/hive-searchbar";
  import { createUrlSearchState } from "$lib/search-state.svelte";
  import { loadSessionSnapshot, saveSessionSnapshot } from "$lib/session-cache";
  import { integrationMeta } from "$lib/integrations";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Switch } from "$lib/components/ui/switch";
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
  } from "$lib/components/ui/dialog/index.js";
  import { Plus, PlugZap } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  const INTEGRATIONS_QUERY = graphql(`
    query IntegrationsPage {
      integrations {
        provider
        name
        configured
        deviceCount
        connection {
          provider
          phase
          failure
          canRetry
        }
      }
    }
  `);

  const DELETE_INTEGRATION = graphql(`
    mutation DeleteIntegration($provider: String!) {
      deleteIntegration(provider: $provider)
    }
  `);

  type Integration = IntegrationsPageQuery["integrations"][number];

  const client = getContextClient();
  const messageOptions = $derived(locale.messageOptions());
  const searchChipConfigs: ChipConfig[] = [];
  const live = integrationConnections();
  const INTEGRATIONS_CACHE_VERSION = 3;
  const restoredIntegrations = loadSessionSnapshot<Integration[]>(
    typeof window === "undefined" ? null : window.sessionStorage,
    "integrations",
    INTEGRATIONS_CACHE_VERSION,
  );

  let integrations = $state<Integration[]>(restoredIntegrations ?? []);
  let hydrated = $state(restoredIntegrations !== null);
  let deleteConfirmIntegration = $state<Integration | null>(null);
  let deleteLoading = $state(false);
  let removeAllDevices = $state(false);
  let removeIds = $state<string[]>([]);
  const addDialogOpen = $derived(
    page.url.pathname === "/integrations" && page.url.searchParams.get("add") === "1",
  );
  const searchController = createUrlSearchState({
    active: () => addDialogOpen,
  });

  const configuredIntegrations = $derived(integrations.filter((i) => i.configured));
  const availableProviders = $derived(integrations.filter((i) => !i.configured));
  const canAddIntegration = $derived(hydrated && availableProviders.length > 0);
  const filteredAvailable = $derived.by(() => {
    const q = searchController.value.freeText.trim().toLowerCase();
    if (!q) return availableProviders;
    return availableProviders.filter((i) => i.name.toLowerCase().includes(q));
  });

  async function loadIntegrations() {
    try {
      const result = await client
        .query(INTEGRATIONS_QUERY, {}, { requestPolicy: "network-only" })
        .toPromise();
      if (result.data) {
        integrations = result.data.integrations;
        saveSessionSnapshot(
          window.sessionStorage,
          "integrations",
          INTEGRATIONS_CACHE_VERSION,
          integrations,
        );
      }
    } finally {
      hydrated = true;
    }
  }

  function openAddDialog() {
    if (!canAddIntegration) return;
    const url = new URL(page.url);
    url.searchParams.set("add", "1");
    void goto(url, { noScroll: true, keepFocus: true });
  }

  function closeAddDialog() {
    const url = new URL(page.url);
    url.searchParams.delete("add");
    void goto(url, { replaceState: true, noScroll: true, keepFocus: true });
  }

  function openProvider(provider: string) {
    void goto(`/integrations/${provider}`);
  }

  async function handleDeleteIntegration() {
    if (!deleteConfirmIntegration || deleteLoading) return;
    const { provider } = deleteConfirmIntegration;
    if (removeAllDevices) {
      removeIds = Object.values($deviceStore)
        .filter((device) => device.source === provider)
        .map((device) => device.id);
      if (!removeIds.length) toast.error(m.common_error_load_data({}, messageOptions));
      return;
    }

    deleteLoading = true;
    try {
      const result = await client.mutation(DELETE_INTEGRATION, { provider }).toPromise();
      if (result.error) {
        toast.error(
          graphqlErrorMessage(result.error, m.integrations_delete_failed({}, messageOptions)),
        );
        return;
      }
      deleteConfirmIntegration = null;
      await loadIntegrations();
      await assistantAvailability.refresh(client);
      await deviceStore.refresh(client);
    } finally {
      deleteLoading = false;
    }
  }

  $effect(() => {
    pageHeader.actions = [
      {
        label: m.integrations_add({}, messageOptions),
        mobileLabel: m.integrations_add_short({}, messageOptions),
        icon: Plus,
        disabled: !canAddIntegration,
        onclick: openAddDialog,
      },
    ];
    pageHeader.viewToggle = null;
    pageHeader.breadcrumbs = [{ label: m.nav_integrations({}, messageOptions) }];
  });

  onMount(() => {
    void loadIntegrations();
  });
</script>

{#if hydrated}
  <div class="page-enter">
    {#if configuredIntegrations.length === 0}
      <div class="rounded-lg shadow-card bg-card p-12 text-center">
        <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <PlugZap class="size-6 text-muted-foreground" />
        </div>
        <p class="text-muted-foreground">{m.integrations_empty({}, messageOptions)}</p>
        <Button class="mt-4" disabled={!canAddIntegration} onclick={openAddDialog}>
          <Plus class="size-4" />
          <span>{m.integrations_add({}, messageOptions)}</span>
        </Button>
      </div>
    {:else}
      <AnimatedGrid>
        {#each configuredIntegrations as integration (integration.provider)}
          {@const meta = integrationMeta(integration.provider)}
          {@const status = live(integration.provider) ?? integration.connection}
          <div class="@container">
            <EntityCard
              entity={{ id: integration.provider, name: integration.name, icon: null }}
              fallbackIcon={meta.icon}
              editHref={`/integrations/${integration.provider}`}
              ondelete={() => {
                removeAllDevices = false;
                deleteConfirmIntegration = integration;
              }}
              editLabel={m.integrations_configure({}, messageOptions)}
              deleteLabel={m.integrations_delete({}, messageOptions)}
              iconEditable={false}
              readOnly={false}
              class="min-h-42 justify-center @min-[26rem]:min-h-32"
            >
              {#snippet iconArea()}
                <meta.icon class="size-10 shrink-0" />
              {/snippet}
              {#snippet subtitleTrailing()}
                {#if status}<IntegrationPhase phase={status.phase} />{/if}
              {/snippet}
              {#snippet footer()}
                {#if status}<IntegrationStatus {status} compact />{/if}
              {/snippet}
            </EntityCard>
          </div>
        {/each}
      </AnimatedGrid>
    {/if}
  </div>
{/if}

<Dialog
  open={addDialogOpen}
  onOpenChange={(open) => {
    if (!open && addDialogOpen) closeAddDialog();
  }}
>
  <DialogContent class="sm:max-w-lg">
    <DialogHeader>
      <DialogTitle>{m.integrations_add({}, messageOptions)}</DialogTitle>
      <DialogDescription>{m.integrations_add_description({}, messageOptions)}</DialogDescription>
    </DialogHeader>

    <div class="space-y-3">
      <HiveSearchbar
        surface="card"
        controller={searchController}
        chips={searchChipConfigs}
        placeholder={m.integrations_search({}, messageOptions)}
      />

      {#if availableProviders.length === 0}
        <div class="rounded-lg bg-muted/30 p-8 text-center">
          <p class="text-sm text-muted-foreground">
            {m.integrations_none_available({}, messageOptions)}
          </p>
        </div>
      {:else if filteredAvailable.length === 0}
        <div class="rounded-lg bg-muted/30 p-8 text-center">
          <p class="text-sm text-muted-foreground">{m.integrations_no_match({}, messageOptions)}</p>
        </div>
      {:else}
        <div class="space-y-2">
          {#each filteredAvailable as integration (integration.provider)}
            {@const meta = integrationMeta(integration.provider)}
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-lg bg-muted/30 p-3 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onclick={() => openProvider(integration.provider)}
            >
              <meta.icon class="size-8 shrink-0" />
              <div class="min-w-0">
                <div class="font-medium">{integration.name}</div>
                <div class="text-xs text-muted-foreground">
                  {meta.description}
                </div>
              </div>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  </DialogContent>
</Dialog>

{#if deleteConfirmIntegration}
  {#if removeIds.length}
    <RemoveDevices
      ids={removeIds}
      provider={deleteConfirmIntegration.provider}
      oncancel={() => (removeIds = [])}
      onremoved={() => {
        removeIds = [];
        deleteConfirmIntegration = null;
        void loadIntegrations();
      }}
    />
  {:else}
    <ConfirmDialog
      bind:open={
        () => true,
        (v) => {
          if (!v) deleteConfirmIntegration = null;
        }
      }
      title={m.integrations_delete_title({}, messageOptions)}
      description={integrationMeta(deleteConfirmIntegration.provider).deleteDescription}
      confirmLabel={removeAllDevices
        ? m.common_continue({}, messageOptions)
        : m.common_delete({}, messageOptions)}
      variant={removeAllDevices ? "default" : "destructive"}
      loading={deleteLoading}
      onconfirm={handleDeleteIntegration}
      oncancel={() => (deleteConfirmIntegration = null)}
    >
      {#if deleteConfirmIntegration.deviceCount > 0}
        <div class="flex items-start gap-3">
          <Switch
            class="mt-px after:hidden"
            bind:checked={removeAllDevices}
            disabled={deleteLoading}
            aria-label={m.remove_all_devices({}, messageOptions)}
            aria-describedby="remove-devices-hint"
          />
          <div class="grid gap-1">
            <span class="text-sm font-medium">{m.remove_all_devices({}, messageOptions)}</span>
            <p id="remove-devices-hint" class="text-xs text-muted-foreground" aria-live="polite">
              {removeAllDevices
                ? m.integrations_delete_remove_devices({}, messageOptions)
                : m.integrations_delete_keep_devices({}, messageOptions)}
            </p>
          </div>
        </div>
      {/if}
    </ConfirmDialog>
  {/if}
{/if}
