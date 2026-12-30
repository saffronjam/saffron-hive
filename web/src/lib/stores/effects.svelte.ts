import type { Client } from "@urql/svelte";
import { graphql } from "$lib/gql";
import type {
  CreateEffectInput,
  EffectsStoreQuery,
  UpdateEffectInput,
  DeviceEffectOptionsQuery,
} from "$lib/gql/graphql";
import { createEntityStore } from "$lib/stores/entity-store.svelte";

export type Effect = EffectsStoreQuery["effects"][number];

graphql(`
  fragment EffectFields on Effect {
    revision
    id
    name
    source
    icon
    kind
    nativeName
    pattern {
      stops {
        position
        color
        brightness
      }
      motion
      arrangement
      angle
      reverse
      mirror
      repeat
      speed
      width
      brightness
    }
    loop
    durationMs
    requiredCapabilities
    tracks {
      id
      clips {
        id
        config {
          nativeEffect {
            name
          }
        }
      }
    }
    createdBy {
      id
      username
      name
    }
  }
`);

const EFFECTS_QUERY = graphql(`
  query EffectsStore {
    effects {
      ...EffectFields
    }
  }
`);

const CREATE_EFFECT = graphql(`
  mutation EffectsStoreCreate($input: CreateEffectInput!) {
    createEffect(input: $input) {
      ...EffectFields
    }
  }
`);

const UPDATE_EFFECT = graphql(`
  mutation EffectsStoreUpdate($input: UpdateEffectInput!) {
    updateEffect(input: $input) {
      revision
      ...EffectFields
    }
  }
`);

const DELETE_EFFECT = graphql(`
  mutation EffectsStoreDelete($id: ID!) {
    deleteEffect(id: $id)
  }
`);

const BATCH_DELETE_EFFECTS = graphql(`
  mutation EffectsStoreBatchDelete($ids: [ID!]!) {
    batchDeleteEffects(ids: $ids)
  }
`);

const base = createEntityStore<Effect, EffectsStoreQuery>({
  name: "effects",
  version: 5,
  query: EFFECTS_QUERY,
  select: (data) => data.effects,
});

const NATIVE_OPTIONS_QUERY = graphql(`
  query DeviceEffectOptions {
    nativeEffectOptions {
      name
      displayName
      source
      eligibleDeviceIds
      confirmedDeviceCount
      untestedDeviceCount
      unsupportedDeviceCount
    }
  }
`);
const NATIVE_SUPPORT_CHANGED = graphql(`
  subscription DeviceEffectSupportChanged {
    nativeEffectSupportChanged
  }
`);

let nativeOptions = $state.raw<DeviceEffectOptionsQuery["nativeEffectOptions"]>([]);
let subscription: { unsubscribe(): void } | undefined;
let request = 0;
let refreshTimer: ReturnType<typeof setTimeout> | undefined;

async function refreshNative(client: Client) {
  const token = ++request;
  const result = await client
    .query(NATIVE_OPTIONS_QUERY, {}, { requestPolicy: "network-only" })
    .toPromise();
  if (request === token && result.data) nativeOptions = result.data.nativeEffectOptions;
}

export const effectsStore = {
  get items() {
    return base.items;
  },
  get byId() {
    return base.byId;
  },
  get hydrated() {
    return base.hydrated;
  },
  get error() {
    return base.error;
  },
  get nativeOptions() {
    return nativeOptions;
  },
  async start(client: Client) {
    if (subscription) return;
    subscription = client.subscription(NATIVE_SUPPORT_CHANGED, {}).subscribe((change) => {
      if (!change.data || refreshTimer) return;
      refreshTimer = setTimeout(() => {
        refreshTimer = undefined;
        void refreshNative(client);
      }, 100);
    });
    await Promise.all([base.start(client), refreshNative(client)]);
  },
  stop() {
    subscription?.unsubscribe();
    subscription = undefined;
    clearTimeout(refreshTimer);
    refreshTimer = undefined;
    request++;
    base.stop();
  },
  clear() {
    nativeOptions = [];
    base.clear();
  },
  async refresh(client: Client) {
    await Promise.all([base.refresh(client), refreshNative(client)]);
  },
  upsert: base.upsert,

  async create(client: Client, input: CreateEffectInput): Promise<Effect> {
    const result = await client.mutation(CREATE_EFFECT, { input }).toPromise();
    if (result.error || !result.data) throw result.error ?? new Error("createEffect failed");
    base.upsert(result.data.createEffect);
    return result.data.createEffect;
  },

  async update(client: Client, input: UpdateEffectInput): Promise<Effect> {
    const result = await client.mutation(UPDATE_EFFECT, { input }).toPromise();
    if (result.error || !result.data) throw result.error ?? new Error("updateEffect failed");
    base.upsert(result.data.updateEffect);
    return result.data.updateEffect;
  },

  async delete(client: Client, id: string): Promise<void> {
    const result = await client.mutation(DELETE_EFFECT, { id }).toPromise();
    if (result.error) throw result.error;
    base.remove(id);
  },

  async deleteMany(client: Client, ids: string[]): Promise<void> {
    const result = await client.mutation(BATCH_DELETE_EFFECTS, { ids }).toPromise();
    if (result.error) throw result.error;
    base.removeMany(ids);
  },
};
