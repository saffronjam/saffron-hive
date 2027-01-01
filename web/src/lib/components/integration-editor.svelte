<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import type { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { locale } from "$lib/i18n/locale.svelte";
  import { m } from "$lib/i18n/messages";
  import {
    integrationConnections,
    type Connection,
  } from "$lib/stores/integration-connections.svelte";
  import IntegrationStatus from "./integration-status.svelte";
  import { integrationMeta } from "$lib/integrations";
  import ExternalChangeBanner from "./external-change-banner.svelte";
  import { Button } from "./ui/button";
  import { Switch } from "./ui/switch";

  let {
    provider,
    revision,
    name,
    guard,
    loaded = $bindable(false),
    enabled = $bindable(),
    saving,
    children,
    help,
    helpFooter,
    extra,
  }: {
    provider: string;
    revision: number;
    name: string;
    guard: Pick<ReturnType<typeof createEditorRefresh>, "load" | "conflict" | "refresh">;
    loaded: boolean;
    enabled: boolean;
    saving: boolean;
    children: Snippet<[Connection | undefined]>;
    help: Snippet;
    helpFooter?: Snippet;
    extra?: Snippet;
  } = $props();

  const live = integrationConnections();
  const status = $derived(live(provider));
  const meta = $derived(integrationMeta(provider));
  const enabledId = $derived((provider === "zigbee2mqtt" ? "z2m" : provider) + "-enabled");
  const options = $derived(locale.messageOptions());
  let error = $state("");
  const loading = delayedLoading(() => !loaded && !error);
  watchErrorToast(() => error);
  async function load() {
    error = "";
    try {
      await guard.load();
      loaded = true;
    } catch (e) {
      error = graphqlErrorMessage(e, m.common_error_load_data({}, options));
    }
  }
  onMount(() => {
    void load();
  });
</script>

{#if loaded}
  <div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
    {#if guard.conflict}
      <ExternalChangeBanner class="col-span-full" onreload={() => void guard.refresh(true)} />
    {/if}
    <section
      class="editor-enter col-span-full min-w-0 rounded-lg bg-card p-6 shadow-card"
      inert={saving}
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex min-w-0 items-center gap-3">
          <meta.icon class="size-10 shrink-0" />
          <div class="min-w-0">
            <h1 class="text-xl font-semibold">{name}</h1>
            <p class="text-sm text-muted-foreground">{meta.description}</p>
          </div>
        </div>
        <div class="ml-auto flex min-h-9 items-center gap-3">
          <label for={enabledId} class="text-sm font-medium">{m.field_enabled({}, options)}</label>
          <Switch id={enabledId} bind:checked={enabled} />
        </div>
      </div>
      {#if revision > 0 && enabled && status && status.phase !== "DISABLED"}
        <IntegrationStatus {status} />
      {/if}
    </section>
    <section class="editor-enter-body min-w-0 rounded-lg bg-card p-6 shadow-card" inert={saving}>
      <h2 class="mb-5 text-sm font-semibold">{m.connection_settings({}, options)}</h2>
      <div class="grid min-w-0 gap-4">
        {@render children(status)}
      </div>
      {@render extra?.()}
    </section>
    <aside class="editor-enter-body self-start rounded-lg bg-card p-6 shadow-card">
      <h2 class="text-sm font-semibold">{m.integration_how_to_connect({}, options)}</h2>
      <ol class="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
        {@render help()}
      </ol>
      {#if helpFooter}
        <div class="mt-4 space-y-3 text-sm text-muted-foreground">{@render helpFooter()}</div>
      {/if}
    </aside>
  </div>
{:else if error}
  <Button variant="outline" onclick={load}>{m.common_try_again({}, options)}</Button>
{:else if loading.visible}
  <p class="text-sm text-muted-foreground" role="status">{m.common_loading({}, options)}</p>
{/if}
