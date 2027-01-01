<script lang="ts">
  import { Loader2, RefreshCw, Save } from "@lucide/svelte";
  import IntegrationEditor from "$lib/components/integration-editor.svelte";
  import UnsavedGuard from "$lib/components/unsaved-guard.svelte";
  import { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import { withMinimumFeedback } from "$lib/minimum-feedback";
  import type { LifxSettingsQuery } from "$lib/gql/graphql";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import ProviderDevices from "$lib/components/provider-devices.svelte";
  import { toast } from "svelte-sonner";
  const client = getContextClient();
  const opts = $derived(locale.messageOptions());
  let inventory = $state<ProviderDevices>();
  let revision = $state(0);
  let addresses = $state("");
  let enabled = $state(true);
  let active = $state(false);
  let loaded = $state(false);
  let saving = $state(false);
  let syncing = $state(false);
  let original = $state("");
  const dirty = $derived(loaded && JSON.stringify({ enabled, addresses }) !== original);
  async function read() {
    const r = await client.query(
      graphql(`
        query LifxSettings {
          lifxConfig {
            revision
            enabled
            addresses
          }
        }
      `),
      {},
      { requestPolicy: "network-only" },
    );
    if (r.error) throw r.error;
    if (!r.data) throw new Error(m.common_error_load_data({}, opts));
    return r.data.lifxConfig;
  }

  function apply(config: LifxSettingsQuery["lifxConfig"]) {
    revision = config.revision;
    addresses = config.addresses.join(", ");
    active = revision > 0 && config.enabled;
    enabled = revision === 0 || config.enabled;
    original = JSON.stringify({ enabled, addresses });
  }
  const guard = createEditorRefresh({
    read,
    apply,
    dirty: () => dirty,
    busy: () => saving || !loaded,
  });

  const canSave = $derived(loaded && (revision === 0 || dirty) && !saving && !guard.conflict);
  $effect(() => {
    pageHeader.actions = [
      {
        label: m.common_save({}, opts),
        icon: Save,
        onclick: save,
        disabled: !canSave,
        hideLabelOnMobile: true,
      },
    ];
    pageHeader.viewToggle = null;
    pageHeader.breadcrumbs = [
      { label: m.nav_integrations({}, opts), href: "/integrations" },
      { label: "LIFX" },
    ];
  });
  async function sync() {
    syncing = true;
    try {
      const result = await withMinimumFeedback(
        client
          .mutation(
            graphql(`
              mutation LifxScan {
                refreshLifx
              }
            `),
            {},
          )
          .toPromise(),
      );
      if (result.error) throw result.error;
      await inventory?.refresh();
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.inventory_sync_failed({}, opts)));
    } finally {
      syncing = false;
    }
  }

  async function save() {
    if (!canSave) return;
    saving = true;
    try {
      const r = await client.mutation(
        graphql(`
          mutation SaveLifx($enabled: Boolean!, $addresses: [String!]!, $expectedRevision: Int!) {
            updateLifxConfig(
              expectedRevision: $expectedRevision
              enabled: $enabled
              addresses: $addresses
            ) {
              revision
              enabled
              addresses
            }
          }
        `),
        {
          enabled,
          addresses: addresses.split(/[,\s]+/).filter(Boolean),
          expectedRevision: revision,
        },
      );
      if (r.error || !r.data) throw r.error;
      const config = r.data.updateLifxConfig;
      apply(config);
      guard.accept(config);
      void inventory?.refresh();
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.inventory_save_failed({}, opts)));
    } finally {
      saving = false;
    }
  }
</script>

<UnsavedGuard {dirty} />
<IntegrationEditor
  {revision}
  provider="lifx"
  name={m.lifx_name({}, opts)}
  {guard}
  bind:loaded
  bind:enabled
  {saving}
>
  <form
    class="grid min-w-0 gap-4"
    onsubmit={(e) => {
      e.preventDefault();
      void save();
    }}
  >
    <div class="grid gap-1.5">
      <label for="lifx-addresses" class="text-sm font-medium">{m.lifx_addresses({}, opts)}</label>
      <Input id="lifx-addresses" bind:value={addresses} placeholder="192.168.1.46, 192.168.1.47" />
    </div>
    <div class="flex justify-end pt-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        aria-busy={syncing}
        disabled={!active || dirty || syncing}
        onclick={sync}
      >
        {#if syncing}<Loader2
            class="size-4 animate-spin motion-reduce:animate-none"
          />{:else}<RefreshCw class="size-4" />{/if}
        {m.integration_sync_devices({}, opts)}
      </Button>
    </div>
  </form>
  {#snippet help()}
    <h2 class="text-sm font-semibold">{m.lifx_connecting({}, opts)}</h2>
    <ol class="mt-3 space-y-2 text-sm text-muted-foreground">
      <li>{m.lifx_connect_network({}, opts)}</li>
      <li>{m.lifx_connect_save({}, opts)}</li>
      <li>{m.lifx_connect_missing({}, opts)}</li>
    </ol>
  {/snippet}
</IntegrationEditor>
{#if loaded}
  <ProviderDevices bind:this={inventory} provider="lifx" />
{/if}
