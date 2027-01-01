<script lang="ts">
  import { Lock } from "@lucide/svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { Input } from "$lib/components/ui/input";
  import * as InputGroup from "$lib/components/ui/input-group";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  let {
    id,
    label,
    managed,
    value = $bindable(""),
    ...input
  }: {
    id: string;
    label: string;
    managed: boolean;
    value: string;
  } & Pick<
    HTMLInputAttributes,
    "autocomplete" | "disabled" | "onblur" | "oninput" | "placeholder" | `data-${string}`
  > = $props();
</script>

<div class="grid gap-1.5">
  <label for={id} class="text-sm font-medium">{label}</label>
  {#if managed}
    {@const description = m.integration_managed_credential({}, locale.messageOptions())}
    <InputGroup.Root>
      <InputGroup.Addon class="cursor-default pl-2.5" aria-hidden="true">
        <Lock class="size-3.5" />
      </InputGroup.Addon>
      <InputGroup.Input
        {id}
        type="password"
        disabled
        class="text-sm disabled:opacity-100"
        placeholder={description}
        aria-describedby="{id}-source"
        autocomplete="off"
        data-1p-ignore
        data-lpignore="true"
      />
      <span class="sr-only" id="{id}-source">{description}</span>
    </InputGroup.Root>
  {:else}
    <Input {id} type="password" bind:value {...input} />
  {/if}
</div>
