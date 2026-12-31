<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import type { createEditorRefresh } from "$lib/editor-refresh.svelte";
  import { watchErrorToast } from "$lib/error-toast.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { locale } from "$lib/i18n/locale.svelte";
  import { m } from "$lib/i18n/messages";
  import { integrationMeta } from "$lib/integrations";
  import ExternalChangeBanner from "./external-change-banner.svelte";
  import { Button } from "./ui/button";
  import { Switch } from "./ui/switch";

  let {
    provider,
    name,
    guard,
    loaded = $bindable(false),
    enabled = $bindable(),
    saving,
    children,
    help,
    extra,
  }: {
    provider: string;
    name: string;
    guard: Pick<ReturnType<typeof createEditorRefresh>, "load" | "conflict" | "refresh">;
    loaded: boolean;
    enabled: boolean;
    saving: boolean;
    children: Snippet;
    help: Snippet;
    extra?: Snippet;
  } = $props();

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
    <section class="editor-enter min-w-0 rounded-lg bg-card p-6 shadow-card" inert={saving}>
      <div class="mb-6 flex items-center gap-3">
        <meta.icon class="size-10 shrink-0" />
        <div>
          <h1 class="text-xl font-semibold">{name}</h1>
          <p class="text-sm text-muted-foreground">{meta.description}</p>
        </div>
      </div>
      <div class="grid max-w-xl gap-4">
        <div class="flex min-h-9 items-center gap-3">
          <Switch id={enabledId} bind:checked={enabled} />
          <label for={enabledId} class="text-sm font-medium">{m.field_enabled({}, options)}</label>
        </div>
        {@render children()}
      </div>
      {@render extra?.()}
    </section>
    <aside class="editor-enter-body rounded-lg bg-card p-6 shadow-card">
      {@render help()}
    </aside>
  </div>
{:else if error}
  <Button variant="outline" onclick={load}>{m.common_try_again({}, options)}</Button>
{:else if loading.visible}
  <p class="text-sm text-muted-foreground" role="status">{m.common_loading({}, options)}</p>
{/if}
