<script lang="ts">
  import { Input } from "$lib/components/ui/input";
  import FieldError from "$lib/components/field-error.svelte";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { MIN_PASSWORD_LEN } from "$lib/password";

  let {
    id,
    confirmId,
    label,
    confirmLabel,
    password = $bindable(),
    confirmation = $bindable(),
    error = $bindable(),
  }: {
    id: string;
    confirmId: string;
    label: string;
    confirmLabel: string;
    password: string;
    confirmation: string;
    error: string | null;
  } = $props();
  const options = $derived(locale.messageOptions());
  const mismatch = $derived(!!confirmation && confirmation !== password);
</script>

<div class="grid gap-2">
  <label for={id} class="text-sm font-medium">{label}</label>
  <Input
    {id}
    type="password"
    autocomplete="new-password"
    bind:value={password}
    required
    aria-invalid={!!error}
    aria-describedby={id + (error ? "-error" : "-hint")}
    oninput={() => (error = null)}
  />
  {#if error}
    <FieldError id={id + "-error"} message={error} />
  {:else}
    <p class="text-sm text-muted-foreground" id={id + "-hint"}>
      {m.auth_password_hint({ count: MIN_PASSWORD_LEN }, options)}
    </p>
  {/if}
</div>
<div class="grid gap-2">
  <label for={confirmId} class="text-sm font-medium">{confirmLabel}</label>
  <Input
    id={confirmId}
    type="password"
    autocomplete="new-password"
    bind:value={confirmation}
    required
    aria-invalid={mismatch}
    aria-describedby={mismatch ? confirmId + "-error" : undefined}
  />
  <FieldError
    id={confirmId + "-error"}
    message={mismatch ? m.auth_passwords_mismatch({}, options) : null}
  />
</div>
