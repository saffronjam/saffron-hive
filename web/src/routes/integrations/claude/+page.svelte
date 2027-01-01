<script lang="ts">
  import { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import IntegrationEditor from "$lib/components/integration-editor.svelte";
  import { getContextClient } from "@urql/svelte";
  import { toast } from "svelte-sonner";
  import { graphql } from "$lib/gql";
  import type { ClaudeAvailableModel } from "$lib/gql/graphql";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import type { ConnectionResult } from "$lib/i18n/connection";
  import { hasStoredSecret, secretToSend } from "$lib/redacted-secret";
  import { assistantAvailability } from "$lib/stores/assistant-availability.svelte";
  import { pageHeader } from "$lib/stores/page-header.svelte";
  import { withMinimumFeedback } from "$lib/minimum-feedback";
  import { Button } from "$lib/components/ui/button";
  import IntegrationSecretField from "$lib/components/integration-secret-field.svelte";
  import { Select, SelectContent, SelectItem, SelectTrigger } from "$lib/components/ui/select";
  import ConnectionTest from "$lib/components/connection-test.svelte";
  import { Loader2, RefreshCw, Save } from "@lucide/svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  const CONFIG = graphql(`
    query ClaudeIntegrationConfig {
      managedCredentials {
        claudeToken
      }
      claudeConfig {
        revision
        token
        enabled
        model
        ready
      }
    }
  `);
  const SAVE = graphql(`
    mutation ClaudeIntegrationSave($input: ClaudeConfigInput!, $expectedRevision: Int!) {
      updateClaudeConfig(input: $input, expectedRevision: $expectedRevision) {
        revision
        token
        enabled
        model
        ready
      }
    }
  `);
  const TEST = graphql(`
    mutation ClaudeIntegrationTest($input: ClaudeConfigInput!) {
      testClaudeConnection(input: $input) {
        success
        code
        diagnostic
      }
    }
  `);
  const MODELS = graphql(`
    mutation ClaudeIntegrationModels($token: String!) {
      discoverClaudeModels(token: $token) {
        id
        name
        resolvedModel
      }
    }
  `);
  const client = getContextClient();
  const messageOptions = $derived(locale.messageOptions());
  let token = $state("");
  let stored = $state(false);
  let enabled = $state(true);
  let model = $state("");
  let managed = $state(false);
  let loaded = $state(false);
  let saving = $state(false);
  let savedRevision = $state(0);
  let testing = $state(false);
  let discovering = $state(false);
  let models = $state<ClaudeAvailableModel[]>([]);
  let modelNames = $state<Record<string, string>>({});
  let modelsFailed = $state(false);
  let original = $state("");
  let testResult = $state<ConnectionResult | null>(null);
  let discoveryGeneration = 0;
  const hasToken = $derived(managed || stored || token.trim() !== "");
  const isDirty = $derived(loaded && (snapshot() !== original || token !== ""));
  function snapshot() {
    return JSON.stringify({ enabled, model });
  }
  function input() {
    return { token: secretToSend(token.trim(), stored), enabled, model };
  }
  async function discoverModels() {
    if (!hasToken) return;
    const generation = ++discoveryGeneration;
    discovering = true;
    try {
      const request = client.mutation(MODELS, { token: input().token }).toPromise();
      const r = await (modelsFailed ? withMinimumFeedback(request) : request);
      if (generation !== discoveryGeneration) return;
      if (r.error) throw r.error;
      modelsFailed = false;
      models = r.data?.discoverClaudeModels ?? [];
      modelNames = {
        ...modelNames,
        ...Object.fromEntries(models.map(({ id, name }) => [id, name])),
      };
      if (!model) model = models[0]?.id ?? "";
    } catch {
      if (generation === discoveryGeneration) modelsFailed = true;
    } finally {
      if (generation === discoveryGeneration) discovering = false;
    }
  }
  type Config = { revision: number; token: string; enabled: boolean; model: string } | null;
  function applyConfig(c: Config) {
    savedRevision = c?.revision ?? 0;
    stored = hasStoredSecret(c?.token);
    token = "";
    enabled = c?.enabled ?? true;
    model = c?.model ?? "";
    original = snapshot();
    if (managed || stored) void discoverModels();
  }
  async function readConfig(): Promise<Config> {
    const result = await client.query(CONFIG, {}, { requestPolicy: "network-only" }).toPromise();
    if (result.error) throw result.error;
    managed = result.data?.managedCredentials?.claudeToken ?? false;
    const c = result.data?.claudeConfig;
    return c ? { revision: c.revision, token: c.token, enabled: c.enabled, model: c.model } : null;
  }
  const refreshGuard = createEditorRefresh({
    read: readConfig,
    apply: applyConfig,
    dirty: () => isDirty,
    busy: () => saving || !loaded,
  });
  async function save() {
    if (refreshGuard.conflict) return;
    saving = true;
    try {
      const r = await client
        .mutation(SAVE, { input: input(), expectedRevision: savedRevision })
        .toPromise();
      if (r.error) throw r.error;
      stored = hasStoredSecret(r.data?.updateClaudeConfig.token);
      token = "";
      original = snapshot();
      savedRevision = r.data?.updateClaudeConfig.revision ?? savedRevision;
      refreshGuard.accept({
        revision: savedRevision,
        token: r.data?.updateClaudeConfig.token ?? "",
        enabled,
        model,
      });
      testResult = null;
      void assistantAvailability.refresh(client).catch(() => {});
    } catch (e) {
      toast.error(graphqlErrorMessage(e, m.assistant_error({}, messageOptions)));
    } finally {
      saving = false;
    }
  }
  async function test() {
    testing = true;
    try {
      const r = await withMinimumFeedback(
        client.mutation(TEST, { input: { ...input(), model: model || "default" } }).toPromise(),
      );
      if (r.error) throw r.error;
      testResult = r.data?.testClaudeConnection ?? null;
    } catch {
      testResult = { success: false, code: "FAILED" };
    } finally {
      testing = false;
    }
  }
  $effect(() => {
    pageHeader.breadcrumbs = [
      { label: m.nav_integrations({}, messageOptions), href: "/integrations" },
      { label: "Claude" },
    ];
    pageHeader.actions = [
      {
        label: m.common_save({}, messageOptions),
        icon: Save,
        onclick: save,
        disabled: refreshGuard.conflict || !isDirty || saving || !hasToken || !model,
        hideLabelOnMobile: true,
      },
    ];
    pageHeader.viewToggle = null;
  });
</script>

<IntegrationEditor
  revision={savedRevision}
  provider="claude"
  name="Claude"
  guard={refreshGuard}
  bind:loaded
  bind:enabled
  {saving}
>
  <IntegrationSecretField
    id="claude-token"
    label={m.claude_token({}, messageOptions)}
    {managed}
    bind:value={token}
    autocomplete="new-password"
    data-1p-ignore
    data-lpignore="true"
    placeholder={stored ? m.claude_token_keep({}, messageOptions) : ""}
    onblur={() => {
      void discoverModels();
    }}
    oninput={() => {
      discoveryGeneration++;
      discovering = false;
      models = [];
      modelsFailed = false;
      testResult = null;
    }}
  />
  <div class="grid gap-1.5">
    <div class="flex items-center gap-2">
      <span id="claude-model-label" class="text-sm font-medium"
        >{m.claude_model({}, messageOptions)}</span
      >
      {#if discovering && !modelsFailed}
        <Loader2 class="size-3.5 text-muted-foreground motion-safe:animate-spin" />
      {/if}
    </div>
    <Select type="single" bind:value={model} disabled={discovering || models.length === 0}>
      <SelectTrigger
        aria-labelledby="claude-model-label"
        class={["w-full", modelsFailed && "disabled:opacity-100"]}
      >
        {#if modelsFailed}
          <span id="claude-model-error" class="truncate text-muted-foreground">
            {m.claude_models_failed({}, messageOptions)}
          </span>
        {:else}
          {modelNames[model] || m.claude_choose_model({}, messageOptions)}
        {/if}
      </SelectTrigger>
      <SelectContent>
        {#each models as item (item.id)}<SelectItem value={item.id}>{item.name}</SelectItem>{/each}
      </SelectContent>
    </Select>
    {#if modelsFailed}
      <Button
        variant="outline"
        size="sm"
        class="justify-self-start"
        aria-busy={discovering}
        aria-describedby="claude-model-error"
        disabled={discovering || !hasToken}
        onclick={discoverModels}
      >
        <RefreshCw class={discovering ? "size-3.5 motion-safe:animate-spin" : "size-3.5"} />
        {m.common_try_again({}, messageOptions)}
      </Button>
    {/if}
  </div>
  <ConnectionTest {testing} disabled={!hasToken} result={testResult} ontest={test} />
  {#snippet help()}
    <h2 class="text-sm font-semibold">{m.claude_connecting({}, messageOptions)}</h2>
    <ol class="mt-3 space-y-2 text-sm text-muted-foreground">
      <li>
        {managed
          ? m.claude_connect_managed({}, messageOptions)
          : m.claude_connect_token({}, messageOptions)}
      </li>
      <li>{m.claude_connect_model({}, messageOptions)}</li>
      <li>{m.claude_connect_save({}, messageOptions)}</li>
    </ol>
  {/snippet}
</IntegrationEditor>
