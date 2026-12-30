<script lang="ts">
  import { toast } from "svelte-sonner";
  import { Button } from "$lib/components/ui/button";
  import { onMount } from "svelte";
  import { getContextClient } from "@urql/svelte";
  import { graphql } from "$lib/gql";
  import type { RemovalImpact } from "$lib/gql/graphql";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";
  import { graphqlErrorMessage } from "$lib/graphql-error";
  import { deviceStore } from "$lib/stores/devices";
  import { roomsStore } from "$lib/stores/rooms.svelte";
  import { groupsStore } from "$lib/stores/groups.svelte";
  import { automationsStore } from "$lib/stores/automations.svelte";
  import { floorplanStore } from "$lib/stores/floorplan.svelte";
  import { scenesStore } from "$lib/stores/scenes.svelte";
  import { effectsStore } from "$lib/stores/effects.svelte";
  import ConfirmDialog from "./confirm-dialog.svelte";
  import { Input } from "$lib/components/ui/input/index.js";
  let {
    ids,
    provider,
    oncancel,
    onremoved,
  }: { ids: string[]; provider?: string; oncancel: () => void; onremoved: () => void } = $props();
  const client = getContextClient();
  const opts = $derived(locale.messageOptions());
  let impact = $state<RemovalImpact>();
  let confirmation = $state("");
  let failed = $state(false);
  let busy = $state(false);
  const expected = $derived(
    ids.length === 1 ? impact?.names[0] : "delete " + ids.length + " devices",
  );
  async function load() {
    impact = undefined;
    confirmation = "";
    failed = false;
    const r = await client.query(
      graphql(`
        query RemovalPreview($ids: [ID!]!) {
          deviceRemovalImpact(ids: $ids) {
            snapshot
            names
            dependencies
          }
        }
      `),
      { ids },
      { requestPolicy: "network-only" },
    );
    if (r.error) {
      failed = true;
      toast.error(graphqlErrorMessage(r.error, m.common_error_load_data({}, opts)));
    } else impact = r.data?.deviceRemovalImpact;
  }
  onMount(() => {
    void load();
  });
  async function remove() {
    if (!impact || confirmation !== expected || busy) return;
    busy = true;
    const snapshot = impact.snapshot;
    const r = provider
      ? await client.mutation(
          graphql(`
            mutation PurgeIntegration(
              $provider: String!
              $confirmation: String!
              $snapshot: String!
            ) {
              deleteIntegration(
                provider: $provider
                removeDevices: true
                confirmation: $confirmation
                snapshot: $snapshot
              )
            }
          `),
          { provider, confirmation, snapshot },
        )
      : await client.mutation(
          graphql(`
            mutation RemoveFromHive($ids: [ID!]!, $confirmation: String!, $snapshot: String!) {
              removeDevices(ids: $ids, confirmation: $confirmation, snapshot: $snapshot)
            }
          `),
          { ids, confirmation, snapshot },
        );
    if (r.error) {
      const message =
        ids.length === 1 && impact.names[0]
          ? m.remove_device_failed({ name: impact.names[0] }, opts)
          : m.remove_devices_failed({}, opts);
      toast.error(graphqlErrorMessage(r.error, message));
      busy = false;
      await load();
      return;
    }
    for (const id of ids) deviceStore.removeDevice(id);
    await Promise.all(
      [
        deviceStore,
        roomsStore,
        groupsStore,
        automationsStore,
        floorplanStore,
        scenesStore,
        effectsStore,
      ].map((store) => store.refresh(client)),
    );
    busy = false;
    onremoved();
  }
</script>

<ConfirmDialog
  bind:open={
    () => true,
    (v) => {
      if (!v && !busy) oncancel();
    }
  }
  title={m.remove_from_hive({}, opts)}
  description={m.remove_warning({}, opts)}
  confirmLabel={m.common_remove({}, opts)}
  loading={busy}
  disabled={!impact || confirmation !== expected}
  onconfirm={remove}
  oncancel={() => {
    if (!busy) oncancel();
  }}
>
  {#if impact && expected}
    <div class="max-h-[35vh] overflow-auto text-sm">
      <strong>{impact.names.join(", ")}</strong>
      {#if impact.dependencies.length}<p class="mt-2">
          {m.remove_impact({ count: impact.dependencies.length }, opts)}
        </p>
        <ul class="list-disc pl-5">
          {#each impact.dependencies as dep}<li>{dep}</li>{/each}
        </ul>{/if}
    </div>
    <label class="grid gap-2 text-sm"
      >{m.remove_type({ value: expected }, opts)}<Input
        autocomplete="off"
        bind:value={confirmation}
        disabled={busy}
      /></label
    >
  {:else if failed}
    <Button size="sm" variant="outline" onclick={load}>{m.common_try_again({}, opts)}</Button>
  {:else}{m.common_loading({}, opts)}{/if}
</ConfirmDialog>
