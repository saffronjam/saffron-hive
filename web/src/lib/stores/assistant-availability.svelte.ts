import type { Client } from "@urql/svelte";
import { clearSnapshot, loadSnapshot, saveSnapshot } from "$lib/entity-cache";
import { graphql } from "$lib/gql";

const AVAILABILITY = graphql(`
  query AssistantAvailability {
    integrations {
      provider
      configured
      enabled
    }
  }
`);
const storage = typeof window === "undefined" ? null : window.localStorage;
const cacheName = "assistant-availability";
let enabled = $state(loadSnapshot<boolean>(storage, cacheName, 1)?.[0] === true);
let generation = 0;

export const assistantAvailability = {
  get enabled() {
    return enabled;
  },
  async refresh(client: Client) {
    const current = ++generation;
    const r = await client.query(AVAILABILITY, {}, { requestPolicy: "network-only" }).toPromise();
    if (current !== generation || !r.data) return;
    const claude = r.data.integrations.find((i) => i.provider === "claude");
    enabled = !!claude?.configured && claude.enabled;
    saveSnapshot(storage, cacheName, 1, [enabled]);
  },
  clear() {
    generation++;
    enabled = false;
    clearSnapshot(storage, cacheName);
  },
};
