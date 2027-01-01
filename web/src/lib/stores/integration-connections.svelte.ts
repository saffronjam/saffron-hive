import { onMount } from "svelte";
import { getContextClient } from "@urql/svelte";
import { graphql } from "$lib/gql";
import type { IntegrationConnectionsSubscription } from "$lib/gql/graphql";

const CONNECTIONS = graphql(`
  subscription IntegrationConnections {
    integrationConnections {
      provider
      phase
      failure
      canRetry
    }
  }
`);

export type Connection = IntegrationConnectionsSubscription["integrationConnections"][number];

export function integrationConnections() {
  const client = getContextClient();
  let items = $state<Connection[]>([]);
  onMount(() => {
    const sub = client.subscription(CONNECTIONS, {}).subscribe((result) => {
      if (!result.data) return;
      items = result.data.integrationConnections.map((item) => {
        if (item.phase !== "CONNECTING") return item;
        const previous = items.find((s) => s.provider === item.provider);
        if (!previous?.failure) return item;
        // Keep the explanation in place while the saved connection is being retried.
        return { ...item, failure: previous.failure };
      });
    });
    return () => sub.unsubscribe();
  });
  return (provider: string) => items.find((item) => item.provider === provider);
}
