<script lang="ts">
  import { getContextClient } from "@urql/svelte";
  import { ChevronRight, Loader2, Radar, RefreshCw } from "@lucide/svelte";
  import { Button } from "$lib/components/ui/button";
  import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
  } from "$lib/components/ui/dialog";
  import * as Table from "$lib/components/ui/table";
  import { graphql } from "$lib/gql";
  import type { DiscoverMqttBrokersMutation, MqttTransport } from "$lib/gql/graphql";
  import { m } from "$lib/i18n/messages";
  import { locale } from "$lib/i18n/locale.svelte";

  const DISCOVER_BROKERS = graphql(`
    mutation DiscoverMqttBrokers {
      discoverMqttBrokers {
        available
        brokers {
          name
          host
          address
          port
          transport
        }
      }
    }
  `);
  type Result = DiscoverMqttBrokersMutation["discoverMqttBrokers"];
  type Broker = Result["brokers"][number];
  let {
    disabled,
    transportLabels,
    onchoose,
  }: {
    disabled: boolean;
    transportLabels: Record<MqttTransport, string>;
    onchoose: (broker: Broker) => void;
  } = $props();
  const client = getContextClient();
  const options = $derived(locale.messageOptions());
  let open = $state(false);
  let result = $state<Result | null>(null);
  let selected: Broker | null = null;

  $effect(() => {
    if (!open || result) return;
    const scan = client.mutation(DISCOVER_BROKERS, {}).subscribe(({ data }) => {
      result = data?.discoverMqttBrokers ?? { available: false, brokers: [] };
    });
    return () => scan.unsubscribe();
  });
</script>

<Button
  type="button"
  variant="outline"
  size="xs"
  aria-haspopup="dialog"
  {disabled}
  onclick={() => {
    result = null;
    open = true;
  }}
>
  <Radar class="size-3.5" />
  {m.zigbee_find_brokers({}, options)}
</Button>

<Dialog bind:open>
  <DialogContent
    class="max-h-[90dvh] grid-cols-1 overflow-y-auto sm:max-w-xl"
    onCloseAutoFocus={(event) => {
      if (selected) {
        event.preventDefault();
        onchoose(selected);
        selected = null;
      }
    }}
  >
    <DialogHeader class="pr-7">
      <DialogTitle>{m.zigbee_find_brokers({}, options)}</DialogTitle>
    </DialogHeader>

    {#if result?.brokers.length}
      <div class="min-w-0 [&>[data-slot=table-container]]:max-h-[50dvh]">
        <Table.Root class="table-fixed">
          <Table.Header class="sticky top-0 z-10 bg-popover">
            <Table.Row class="hover:bg-transparent">
              <Table.Head scope="col">{m.field_name({}, options)}</Table.Head>
              <Table.Head scope="col" class="hidden w-2/5 sm:table-cell"
                >{m.zigbee_broker_address({}, options)}</Table.Head
              >
              <Table.Head scope="col" class="w-28 sm:w-36"
                >{m.zigbee_transport({}, options)}</Table.Head
              >
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {#each result.brokers as broker (`${broker.transport}:${broker.host}:${broker.port}`)}
              {#snippet address()}
                <span class="block">{broker.host}:{broker.port}</span>
                <span class="block text-xs text-muted-foreground">{broker.address}</span>
              {/snippet}
              <Table.Row class="relative focus-within:bg-muted/70">
                <Table.Cell class="py-3 whitespace-normal [overflow-wrap:anywhere]">
                  <button
                    class="cursor-pointer text-left font-medium after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                    type="button"
                    {disabled}
                    onclick={() => {
                      selected = broker;
                      open = false;
                    }}
                  >
                    <bdi>{broker.name}</bdi>
                    <span class="sr-only"
                      >{broker.host}:{broker.port} {transportLabels[broker.transport]}</span
                    >
                  </button>
                  <span class="mt-1 block text-xs sm:hidden">{@render address()}</span>
                </Table.Cell>
                <Table.Cell class="hidden whitespace-normal [overflow-wrap:anywhere] sm:table-cell"
                  >{@render address()}</Table.Cell
                >
                <Table.Cell class="whitespace-normal">
                  <span class="flex items-center justify-between gap-1 text-xs sm:text-sm">
                    {transportLabels[broker.transport]}
                    <ChevronRight class="size-4 shrink-0 text-muted-foreground" />
                  </span>
                </Table.Cell>
              </Table.Row>
            {/each}
          </Table.Body>
        </Table.Root>
      </div>
    {:else}
      <div
        class="flex min-h-24 items-center justify-center gap-2 text-center text-sm text-muted-foreground"
        role="status"
      >
        {#if !result}
          <Loader2 class="size-4 shrink-0 animate-spin motion-reduce:animate-none" />
          {m.zigbee_searching({}, options)}
        {:else if !result.available}
          {m.zigbee_brokers_unavailable({}, options)}
        {:else}
          {m.zigbee_brokers_empty({}, options)}
        {/if}
      </div>
    {/if}

    <DialogFooter>
      <Button type="button" variant="ghost" onclick={() => (open = false)}>
        {m.common_cancel({}, options)}
      </Button>
      <Button type="button" variant="outline" disabled={!result} onclick={() => (result = null)}>
        <RefreshCw />
        {m.zigbee_scan_again({}, options)}
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
