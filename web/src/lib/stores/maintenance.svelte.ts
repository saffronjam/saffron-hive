import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import { toast } from "svelte-sonner";
import { graphqlErrorMessage } from "$lib/graphql-error";
import type { Client } from "@urql/svelte";
import { graphql } from "$lib/gql";
import { MaintenanceKind, type ContactRole } from "$lib/gql/graphql";
import { clearSessionSnapshot, loadSessionSnapshot, saveSessionSnapshot } from "$lib/session-cache";

export interface MaintenanceDevice {
  id: string;
  name?: string | null;
  friendlyName: string;
  icon?: string | null;
  type: string;
  available: boolean;
  disabled: boolean;
  detached: boolean;
  roles: { contact?: ContactRole | null };
}

export interface MaintenanceTask {
  id: string;
  kind: MaintenanceKind;
  device?: MaintenanceDevice | null;
  currentValue?: string | null;
  targetValue?: string | null;
  value?: number | null;
  context?: string | null;
  actionUrl?: string | null;
  canComplete: boolean;
}

const MAINTENANCE_QUERY = graphql(`
  query MaintenanceTasks {
    maintenanceTasks {
      id
      kind
      currentValue
      targetValue
      value
      context
      actionUrl
      canComplete
      device {
        id
        name
        friendlyName
        icon
        type
        available
        disabled
        detached
        roles {
          contact
        }
      }
    }
  }
`);

const COMPLETE_MAINTENANCE = graphql(`
  mutation CompleteMaintenanceTasks($ids: [ID!]!) {
    completeMaintenanceTasks(ids: $ids) {
      acceptedIds
      skippedIds
      failedIds
    }
  }
`);

const MAINTENANCE_CHANGED = graphql(`
  subscription MaintenanceChanged {
    maintenanceChanged
  }
`);

const CACHE_VERSION = 4;

function storage(): Storage | null {
  return typeof window === "undefined" ? null : window.sessionStorage;
}

export function createMaintenanceStore() {
  const restored = loadSessionSnapshot<MaintenanceTask[]>(storage(), "maintenance", CACHE_VERSION);
  let items = $state<MaintenanceTask[]>(restored ?? []);
  let hydrated = $state(restored !== null);
  let pending = $state(new Set<string>());
  let started = false;
  let generation = 0;
  let unsubscribe: (() => void) | null = null;
  let client: Client | null = null;

  function save() {
    saveSessionSnapshot(storage(), "maintenance", CACHE_VERSION, items);
  }

  async function refresh(activeGeneration = generation) {
    if (!client) return;
    const result = await client
      .query(MAINTENANCE_QUERY, {}, { requestPolicy: "network-only" })
      .toPromise();
    if (!started || activeGeneration !== generation || !result.data?.maintenanceTasks) return;
    items = (result.data.maintenanceTasks as MaintenanceTask[]).filter(
      (task) => !task.device?.detached,
    );
    hydrated = true;
    save();
  }

  async function completeMany(ids: string[]): Promise<boolean> {
    if (!client) return false;
    const selected = [
      ...new Set(ids.filter((id) => items.some((item) => item.id === id && item.canComplete))),
    ];
    if (selected.length === 0) return true;
    const before = items;
    pending = new Set([...pending, ...selected]);
    items = items.filter(
      (item) => !selected.includes(item.id) || item.kind === MaintenanceKind.Cleaning,
    );
    save();
    try {
      const result = await client.mutation(COMPLETE_MAINTENANCE, { ids: selected }).toPromise();
      if (result.error || !result.data) throw result.error;
      const { failedIds } = result.data.completeMaintenanceTasks;
      if (failedIds.length) {
        const current = new Set(items.map((item) => item.id));
        items = [
          ...items,
          ...before.filter((item) => failedIds.includes(item.id) && !current.has(item.id)),
        ];
        save();
        toast.error(m.maintenance_completion_failed({}, locale.messageOptions()));
      }
      await refresh().catch(() => {});
      return !failedIds.length;
    } catch (error) {
      const currentIDs = new Set(items.map((item) => item.id));
      items = [
        ...items,
        ...before.filter((item) => selected.includes(item.id) && !currentIDs.has(item.id)),
      ];
      save();
      toast.error(graphqlErrorMessage(error));
      return false;
    } finally {
      pending = new Set([...pending].filter((id) => !selected.includes(id)));
    }
  }

  return {
    get items() {
      return items;
    },
    get byKind(): Record<MaintenanceKind, MaintenanceTask[]> {
      return items.reduce(
        (groups, item) => {
          groups[item.kind].push(item);
          return groups;
        },
        {
          [MaintenanceKind.Battery]: [],
          [MaintenanceKind.Cleaning]: [],
          [MaintenanceKind.Firmware]: [],
          [MaintenanceKind.Posture]: [],
          [MaintenanceKind.Storage]: [],
        } as Record<MaintenanceKind, MaintenanceTask[]>,
      );
    },
    get actionableCount() {
      return items.length;
    },
    get hydrated() {
      return hydrated;
    },
    isPending(id: string) {
      return pending.has(id);
    },
    completeOne(id: string) {
      return completeMany([id]);
    },
    completeMany,
    refresh,
    async start(nextClient: Client) {
      if (started) return;
      started = true;
      client = nextClient;
      const activeGeneration = ++generation;
      void refresh(activeGeneration);
      const subscription = client.subscription(MAINTENANCE_CHANGED, {}).subscribe(() => {
        void refresh(activeGeneration);
      });
      unsubscribe = subscription.unsubscribe;
    },
    stop() {
      unsubscribe?.();
      unsubscribe = null;
      client = null;
      started = false;
      generation++;
      pending = new Set();
    },
    clear() {
      items = [];
      hydrated = false;
      pending = new Set();
      clearSessionSnapshot(storage(), "maintenance");
    },
  };
}

export const maintenanceStore = createMaintenanceStore();
