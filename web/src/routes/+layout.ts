import type { Component } from "svelte";
import type { LayoutLoad } from "./$types";

export const prerender = false;
export const ssr = false;

type KeptPage = Component<{ visible: boolean }>;

// SvelteKit loads each page before committing navigation. The layout keeps it
// mounted so returning to a list preserves its filters and scroll position.
const keptPages: Record<string, () => Promise<{ default: KeptPage }>> = {
  "/map": () => import("$lib/components/map-page.svelte"),
  "/devices": () => import("$lib/components/devices-page.svelte"),
  "/rooms": () => import("$lib/components/rooms-page.svelte"),
  "/groups": () => import("$lib/components/groups-page.svelte"),
  "/scenes": () => import("$lib/components/scenes-page.svelte"),
  "/automations": () => import("$lib/components/automations-page.svelte"),
  "/webhooks": () => import("$lib/components/webhooks-page.svelte"),
  "/effects": () => import("$lib/components/effects-page.svelte"),
  "/alarms": () => import("$lib/components/alarms-page.svelte"),
  "/maintenance": () => import("$lib/components/maintenance-page.svelte"),
};

export const load = (async ({ route }) => {
  const path = route.id;
  const loadPage = path && keptPages[path];
  if (!path || !loadPage) return { keptPage: null };
  return { keptPage: { path, component: (await loadPage()).default } };
}) satisfies LayoutLoad;
