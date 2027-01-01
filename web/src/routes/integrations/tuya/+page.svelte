<script lang="ts">
  import ProviderDevices from "$lib/components/provider-devices.svelte";
  import { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import IntegrationEditor from "$lib/components/integration-editor.svelte";
  import ConnectionTest from "$lib/components/connection-test.svelte";
  import { getContextClient } from "@urql/svelte";
  import { toast } from "svelte-sonner";
  import { graphql } from "$lib/gql";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import type { ConnectionResult } from "$lib/i18n/connection";
  import { hasStoredSecret as secretIsStored, secretToSend } from "$lib/redacted-secret";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import IntegrationSecretField from "$lib/components/integration-secret-field.svelte";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
  } from "$lib/components/ui/select/index.js";
  import { ExternalLink, Loader2, RefreshCw, Save } from "@lucide/svelte";
  import { withMinimumFeedback } from "$lib/minimum-feedback";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  const TUYA_CONFIG_QUERY = graphql(`
    query TuyaConfigPage {
      managedCredentials {
        tuyaAccessSecret
      }
      tuyaConfig {
        revision
        accessId
        accessSecret
        region
        enabled
      }
    }
  `);

  const UPDATE_TUYA_CONFIG = graphql(`
    mutation UpdateTuyaConfig($input: TuyaConfigInput!, $expectedRevision: Int!) {
      updateTuyaConfig(input: $input, expectedRevision: $expectedRevision) {
        config {
          revision
          accessId
          accessSecret
          region
          enabled
        }
      }
    }
  `);

  const TEST_TUYA_CONNECTION = graphql(`
    mutation TestTuyaConnection($input: TuyaConfigInput!) {
      testTuyaConnection(input: $input) {
        success
        code
        diagnostic
      }
    }
  `);

  const SYNC_TUYA_DEVICES = graphql(`
    mutation SyncTuyaDevices {
      syncTuyaDevices {
        id
      }
    }
  `);

  type TestResult = ConnectionResult;

  const client = getContextClient();
  const messageOptions = $derived(locale.messageOptions());

  let managed = $state(false);
  let loaded = $state(false);
  let saving = $state(false);
  let savedRevision = $state(0);
  let testing = $state(false);
  let syncing = $state(false);
  let accessId = $state("");
  let accessSecret = $state("");
  let region = $state("eu");
  let enabled = $state(true);
  let original = $state("");
  let testResult = $state<TestResult | null>(null);
  let hasStoredSecret = $state(false);

  const regionOptions = $derived.by(() => [
    { value: "eu", label: m.tuya_region_eu({}, messageOptions) },
    { value: "us", label: m.tuya_region_us({}, messageOptions) },
    { value: "cn", label: m.tuya_region_cn({}, messageOptions) },
    { value: "in", label: m.tuya_region_in({}, messageOptions) },
  ]);

  function snapshot(): string {
    return JSON.stringify({ accessId, accessSecret, region, enabled });
  }

  const isDirty = $derived(loaded && snapshot() !== original);

  function mutationInput() {
    return {
      accessId: accessId.trim(),
      accessSecret: secretToSend(accessSecret, hasStoredSecret),
      region,
      enabled,
    };
  }

  function applyConfig(
    config:
      | {
          revision: number;
          accessId: string;
          accessSecret: string;
          region: string;
          enabled: boolean;
        }
      | null
      | undefined,
  ) {
    savedRevision = config?.revision ?? 0;
    accessId = config?.accessId ?? "";
    accessSecret = "";
    region = config?.region || "eu";
    enabled = config?.enabled ?? true;
    hasStoredSecret = secretIsStored(config?.accessSecret);
    original = snapshot();
  }

  const refreshGuard = createEditorRefresh({
    read: async () => {
      const result = await client
        .query(TUYA_CONFIG_QUERY, {}, { requestPolicy: "network-only" })
        .toPromise();
      if (result.error) throw result.error;
      managed = result.data?.managedCredentials?.tuyaAccessSecret ?? false;
      return result.data?.tuyaConfig ?? null;
    },
    apply: applyConfig,
    dirty: () => isDirty,
    busy: () => saving || !loaded,
  });

  async function saveConfig() {
    if (refreshGuard.conflict) return;
    saving = true;
    try {
      const result = await client
        .mutation(UPDATE_TUYA_CONFIG, { input: mutationInput(), expectedRevision: savedRevision })
        .toPromise();
      if (result.error) throw result.error;
      applyConfig(result.data?.updateTuyaConfig.config ?? null);
      refreshGuard.accept(result.data?.updateTuyaConfig.config ?? null);
      testResult = null;
    } catch (e) {
      console.error(e);
      toast.error(graphqlErrorMessage(e, m.tuya_save_failed({}, messageOptions)));
    } finally {
      saving = false;
    }
  }

  async function testConnection() {
    testing = true;
    try {
      const result = await withMinimumFeedback(
        client
          .mutation(TEST_TUYA_CONNECTION, {
            input: mutationInput(),
            expectedRevision: savedRevision,
          })
          .toPromise(),
      );
      if (result.error) throw result.error;
      testResult = result.data?.testTuyaConnection ?? null;
    } catch (e) {
      console.error(e);
      testResult = { success: false, code: "FAILED", diagnostic: null };
    } finally {
      testing = false;
    }
  }

  async function syncDevices() {
    syncing = true;
    try {
      const result = await withMinimumFeedback(client.mutation(SYNC_TUYA_DEVICES, {}).toPromise());
      if (result.error) throw result.error;
    } catch (e) {
      console.error(e);
      toast.error(graphqlErrorMessage(e, m.inventory_sync_failed({}, messageOptions)));
    } finally {
      syncing = false;
    }
  }

  $effect(() => {
    pageHeader.actions = [
      {
        label: m.common_save({}, messageOptions),
        icon: Save,
        onclick: saveConfig,
        disabled: refreshGuard.conflict || !isDirty || saving,
        hideLabelOnMobile: true,
      },
    ];
    pageHeader.viewToggle = null;
    pageHeader.breadcrumbs = [
      { label: m.nav_integrations({}, messageOptions), href: "/integrations" },
      { label: "Tuya" },
    ];
  });
</script>

<IntegrationEditor
  revision={savedRevision}
  provider="tuya"
  name="Tuya"
  guard={refreshGuard}
  bind:loaded
  bind:enabled
  {saving}
>
  {#snippet children(status)}
    <div class="grid gap-1.5">
      <label for="tuya-access-id" class="text-sm font-medium"
        >{m.tuya_access_id({}, messageOptions)}</label
      >
      <Input id="tuya-access-id" bind:value={accessId} autocomplete="off" />
    </div>

    <IntegrationSecretField
      id="tuya-access-secret"
      label={m.tuya_access_secret({}, messageOptions)}
      {managed}
      bind:value={accessSecret}
      autocomplete="off"
      placeholder={hasStoredSecret ? m.tuya_secret_keep({}, messageOptions) : ""}
    />

    <div class="grid gap-1.5">
      <span class="text-sm font-medium">{m.tuya_region({}, messageOptions)}</span>
      <Select type="single" bind:value={region}>
        <SelectTrigger class="w-full" aria-label={m.tuya_region({}, messageOptions)}>
          {regionOptions.find((r) => r.value === region)?.label ??
            m.tuya_select_region({}, messageOptions)}
        </SelectTrigger>
        <SelectContent>
          {#each regionOptions as option (option.value)}
            <SelectItem value={option.value}>{option.label}</SelectItem>
          {/each}
        </SelectContent>
      </Select>
    </div>

    <ConnectionTest {testing} result={testResult} ontest={testConnection}
      ><Button
        variant="outline"
        size="sm"
        onclick={syncDevices}
        aria-busy={syncing}
        disabled={syncing || isDirty || status?.phase !== "CONNECTED"}
      >
        {#if syncing}
          <Loader2 class="size-4 animate-spin motion-reduce:animate-none" />
        {:else}
          <RefreshCw class="size-4" />
        {/if}
        {m.integration_sync_devices({}, messageOptions)}
      </Button></ConnectionTest
    >
  {/snippet}
  {#snippet help()}
    <li>{m.tuya_cloud_step_app({}, messageOptions)}</li>
    <li>{m.tuya_cloud_step_project({}, messageOptions)}</li>
    <li>{m.tuya_cloud_step_account({}, messageOptions)}</li>
    <li>
      {managed
        ? m.tuya_cloud_step_managed({}, messageOptions)
        : m.tuya_cloud_step_keys({}, messageOptions)}
    </li>
  {/snippet}
  {#snippet helpFooter()}
    <p>{m.tuya_local_control({}, messageOptions)}</p>
    <a
      class="inline-flex items-center gap-1.5 font-medium text-foreground hover:underline"
      href="https://platform.tuya.com/cloud/products?productTabs=opened&productType=all"
      target="_blank"
      rel="noopener noreferrer"
    >
      {m.tuya_cloud_services({}, messageOptions)}
      <ExternalLink class="size-3.5" />
    </a>
  {/snippet}
</IntegrationEditor>

{#if loaded}
  <ProviderDevices provider="tuya" />
{/if}
