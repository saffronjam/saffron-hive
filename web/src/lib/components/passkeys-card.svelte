<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { CombinedError } from "@urql/core";
  import { getContextClient } from "@urql/svelte";
  import { KeyRound, Pencil, Plus, Trash2, Loader2 } from "@lucide/svelte";
  import { WebAuthnAbortService } from "@simplewebauthn/browser";
  import { graphql } from "$lib/gql";
  import type { MyPasskeysQuery } from "$lib/gql/graphql";
  import { locale } from "$lib/i18n/locale.svelte";
  import { m } from "$lib/i18n/messages";
  import { formatTimestamp } from "$lib/time-format";
  import { me } from "$lib/stores/me.svelte";
  import { onExternalChanges } from "$lib/external-changes";
  import { delayedLoading } from "$lib/delayed-loading.svelte";
  import {
    passkeysSupported,
    confirmWithPasskey,
    registerPasskey,
    passkeyError,
  } from "$lib/passkeys";
  import { Card, CardHeader, CardContent, CardTitle } from "$lib/components/ui/card/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import FieldError from "$lib/components/field-error.svelte";
  import { toast } from "svelte-sonner";
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
  } from "$lib/components/ui/dialog/index.js";

  const LIST = graphql(`
    query MyPasskeys {
      myPasskeys {
        id
        revision
        name
        rpId
        createdAt
        lastUsedAt
      }
    }
  `);
  const RENAME = graphql(`
    mutation RenamePasskey($id: ID!, $expectedRevision: Int!, $name: String!) {
      renamePasskey(id: $id, expectedRevision: $expectedRevision, name: $name) {
        id
        revision
        name
      }
    }
  `);
  const REMOVE = graphql(`
    mutation RemovePasskey($id: ID!, $expectedRevision: Int!, $proof: PasskeyProofInput!) {
      removePasskey(id: $id, expectedRevision: $expectedRevision, proof: $proof)
    }
  `);

  type Passkey = MyPasskeysQuery["myPasskeys"][number];
  type Action = { mode: "add" } | { mode: "rename" | "remove"; key: Passkey };
  const client = getContextClient();
  let actionForm: HTMLFormElement;
  const supported = passkeysSupported();
  const options = $derived(locale.messageOptions());
  let keys = $state<Passkey[]>([]);
  let loading = $state(true);
  let failed = $state(false);
  let open = $state(false);
  let action = $state<Action>({ mode: "add" });
  let name = $state("");
  let password = $state("");
  let passwordError = $state<string | null>(null);
  let usePassword = $state(true);
  let saving = $state(false);
  let request = 0;
  let disposed = false;
  const loader = delayedLoading(() => loading, 300);
  const spinner = delayedLoading(() => saving, 300);
  const canVerify = $derived(
    supported && keys.some((key) => key.rpId === window.location.hostname),
  );
  const needsPassword = $derived(action.mode !== "rename" && (usePassword || !canVerify));
  const submitDisabled = $derived(saving || (needsPassword && !password));
  const title = $derived(
    action.mode === "add"
      ? m.passkey_add({}, options)
      : action.mode === "remove"
        ? m.passkey_remove({}, options)
        : m.passkey_rename({}, options),
  );
  function label(key: Passkey) {
    return key.name ?? m.passkey_fallback({}, options);
  }

  async function load() {
    const current = ++request;
    const result = await client.query(LIST, {}, { requestPolicy: "network-only" }).toPromise();
    if (disposed || request !== current) return;
    loading = false;
    failed = !!result.error || !result.data;
    if (result.data) keys = result.data.myPasskeys;
  }
  onMount(() => {
    void load();
  });
  onExternalChanges(() => {
    void load();
  });
  onDestroy(() => {
    disposed = true;
    if (saving) WebAuthnAbortService.cancelCeremony();
  });

  function edit(next: Action) {
    action = next;
    name = next.mode === "rename" ? (next.key.name ?? "") : "";
    password = "";
    passwordError = null;
    usePassword = !canVerify;
    open = true;
  }

  function close() {
    if (saving) return;
    password = "";
    open = false;
  }

  function submitOnEnter(event: KeyboardEvent) {
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    if (!submitDisabled) actionForm.requestSubmit();
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (submitDisabled) return;
    saving = true;
    try {
      if (action.mode === "rename") {
        const { id, revision } = action.key;
        const result = await client
          .mutation(RENAME, { id, expectedRevision: revision, name: name.trim() })
          .toPromise();
        if (result.error || !result.data) throw result.error;
      } else {
        const proof = needsPassword
          ? { password }
          : await confirmWithPasskey(client, action.mode === "remove" ? action.key.id : undefined);
        if (disposed) return;
        if (action.mode === "add") {
          await registerPasskey(client, proof, name);
        } else {
          const { id, revision } = action.key;
          const result = await client
            .mutation(REMOVE, { id, expectedRevision: revision, proof })
            .toPromise();
          if (result.error || !result.data?.removePasskey) throw result.error;
        }
      }
      password = "";
      open = false;
      await load();
    } catch (e) {
      const error = passkeyError(
        e,
        action.mode === "add"
          ? m.passkey_save_failed({}, options)
          : m.common_error_generic({}, options),
      );
      if (error) {
        if (
          needsPassword &&
          e instanceof CombinedError &&
          e.graphQLErrors.some((issue) => issue.extensions.code === "CONFIRMATION_FAILED")
        ) {
          passwordError = error;
          return;
        }
        toast.error(error);
        void load();
      }
    } finally {
      saving = false;
    }
  }
</script>

<Card>
  <CardHeader class="flex flex-wrap items-center justify-between gap-2">
    <CardTitle>{m.passkey_title({}, options)}</CardTitle>
    <Button
      size="sm"
      variant="outline"
      onclick={() => edit({ mode: "add" })}
      disabled={!supported || loading || failed}
    >
      <Plus aria-hidden="true" />{m.passkey_add({}, options)}
    </Button>
  </CardHeader>
  <CardContent class="space-y-3">
    {#if !supported}
      <p class="text-sm text-muted-foreground">{m.passkey_unavailable({}, options)}</p>
    {/if}
    {#if failed}
      <div class="flex flex-wrap items-center gap-2">
        <p class="text-sm text-muted-foreground">{m.passkey_load_failed({}, options)}</p>
        <Button size="sm" variant="ghost" onclick={() => void load()}
          >{m.common_try_again({}, options)}</Button
        >
      </div>
    {:else if keys.length}
      <ul class="divide-y divide-border">
        {#each keys as key (key.id)}
          <li class="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
            <KeyRound class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div class="min-w-0 flex-1">
              <p class="font-medium wrap-anywhere">{label(key)}</p>
              {#if key.rpId !== window.location.hostname}<p
                  class="text-xs text-muted-foreground wrap-anywhere"
                >
                  {key.rpId}
                </p>{/if}
              <p class="mt-1 text-xs text-muted-foreground">
                {m.passkey_added(
                  { date: formatTimestamp(new Date(key.createdAt), me.user?.timeFormat ?? "24h") },
                  options,
                )}
              </p>
              <p class="mt-0.5 text-xs text-muted-foreground">
                {key.lastUsedAt
                  ? m.passkey_used(
                      {
                        date: formatTimestamp(
                          new Date(key.lastUsedAt),
                          me.user?.timeFormat ?? "24h",
                        ),
                      },
                      options,
                    )
                  : m.passkey_unused({}, options)}
              </p>
            </div>
            <div class="flex items-center">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={m.passkey_rename_label({ name: label(key) }, options)}
                onclick={() => edit({ mode: "rename", key })}><Pencil /></Button
              >
              <Button
                variant="ghost"
                size="icon-sm"
                class="text-muted-foreground hover:text-destructive"
                aria-label={m.passkey_remove_label({ name: label(key) }, options)}
                onclick={() => edit({ mode: "remove", key })}><Trash2 /></Button
              >
            </div>
          </li>
        {/each}
      </ul>
    {:else if loader.visible}
      <p class="text-sm text-muted-foreground">{m.common_loading({}, options)}</p>
    {:else if !loading && supported}
      <p class="text-sm text-muted-foreground">{m.passkey_empty({}, options)}</p>
    {/if}
  </CardContent>
</Card>

<Dialog
  {open}
  onOpenChange={(next) => {
    if (!next) close();
  }}
>
  <DialogContent showCloseButton={!saving}>
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
      <DialogDescription class="wrap-anywhere">
        {action.mode === "add"
          ? m.passkey_add_help({}, options)
          : action.mode === "rename"
            ? m.passkey_rename_help({}, options)
            : m.passkey_remove_help({ name: label(action.key) }, options)}
      </DialogDescription>
    </DialogHeader>
    <div class="space-y-5">
      {#if action.mode !== "remove"}
        <div class="grid gap-1.5">
          <label class="font-medium" for="passkey-name">{m.passkey_name({}, options)}</label>
          <Input
            onkeydown={submitOnEnter}
            id="passkey-name"
            bind:value={name}
            autocomplete="off"
            disabled={saving}
          />
        </div>
      {/if}
      {#if action.mode !== "rename"}
        {#if needsPassword}
          <!-- Keep the password manager's account identity separate from the passkey nickname. -->
          <form class="grid gap-1.5" onsubmit={(event) => event.preventDefault()}>
            <input
              hidden
              readonly
              name="username"
              autocomplete="username"
              value={me.user?.username}
            />
            <label class="font-medium" for="passkey-password"
              >{m.profile_current_password({}, options)}</label
            >
            <Input
              id="passkey-password"
              onkeydown={submitOnEnter}
              type="password"
              bind:value={password}
              autocomplete="current-password"
              required
              disabled={saving}
              aria-invalid={!!passwordError}
              aria-describedby={passwordError ? "passkey-password-error" : undefined}
              oninput={() => (passwordError = null)}
            />
            <FieldError id="passkey-password-error" message={passwordError} />
          </form>
        {:else}
          <p class="flex items-center gap-2">
            <KeyRound class="size-4 shrink-0" aria-hidden="true" />{m.passkey_verify({}, options)}
          </p>
        {/if}
        {#if canVerify}
          <Button
            type="button"
            variant="link"
            class="h-auto p-0"
            disabled={saving}
            onclick={() => {
              usePassword = !usePassword;
              password = "";
              passwordError = null;
            }}
          >
            {usePassword
              ? m.passkey_verify_instead({}, options)
              : m.passkey_password_instead({}, options)}
          </Button>
        {/if}
      {/if}
      <form bind:this={actionForm} onsubmit={submit}>
        <DialogFooter>
          <Button variant="outline" type="button" onclick={close} disabled={saving}
            >{m.common_cancel({}, options)}</Button
          >
          <Button
            type="submit"
            variant={action.mode === "remove" ? "destructive" : "default"}
            disabled={submitDisabled}
            aria-busy={saving}
          >
            {#if spinner.visible}<Loader2 class="size-4 animate-spin" aria-hidden="true" />{/if}
            {action.mode === "rename" ? m.common_save({}, options) : title}
          </Button>
        </DialogFooter>
      </form>
    </div>
  </DialogContent>
</Dialog>
