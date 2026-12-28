/// <reference types="@sveltejs/kit" />
/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { files, version } from "$service-worker";

const sw = self as unknown as ServiceWorkerGlobalScope;
const CACHE = `hive-${version}`;
const SHELL = "/";
const IMMUTABLE_PREFIX = "/_app/immutable/";

/**
 * Keep a complete dashboard for each build. Open tabs can finish using their
 * version while the browser installs an update for the next launch.
 */
async function install() {
  const cache = await caches.open(CACHE);
  const shell = await fetch(SHELL, { cache: "no-cache" });
  if (!shell.ok || shell.redirected) throw new Error("Cannot cache the dashboard");
  const html = await shell.clone().text();
  const assets = [...html.matchAll(/href="(\/_app\/immutable\/[^"]+)"/g)].map((match) => match[1]);
  if (!assets.length) throw new Error("Missing dashboard assets");
  await Promise.all(
    [...new Set(assets)].map(async (path) => {
      const response = await fetch(path);
      if (
        !response.ok ||
        response.redirected ||
        response.headers.get("content-type")?.startsWith("text/html")
      ) {
        throw new Error(`Missing dashboard asset ${path}`);
      }
      await cache.put(path, response);
    }),
  );
  await cache.put(SHELL, shell);
}

sw.addEventListener("install", (event) => {
  event.waitUntil(install());
});

sw.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (/^hive-\d+$/.test(key) && key !== CACHE) await caches.delete(key);
      }
      await sw.clients.claim();
    })(),
  );
});

sw.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== sw.location.origin) return;

  if (request.mode === "navigate") {
    if (/^\/(graphql|api|avatars)(\/|$)/.test(url.pathname)) return;
    const launch = url.pathname === SHELL && !url.search && request.cache === "default";
    event.respondWith(navigate(request, launch && !sw.registration.waiting));
    return;
  }

  if (url.pathname.startsWith(IMMUTABLE_PREFIX) || files.includes(url.pathname)) {
    event.respondWith(cacheFirst(request, url.pathname));
  }
});

async function navigate(request: Request, launch: boolean): Promise<Response> {
  const cached = () => caches.match(SHELL, { cacheName: CACHE });
  if (launch) {
    const shell = await cached();
    if (shell) return shell;
  }
  try {
    return await fetch(request);
  } catch (error) {
    const shell = await cached();
    if (shell) return shell;
    throw error;
  }
}

async function cacheFirst(request: Request, key: string): Promise<Response> {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(key);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok && !response.headers.get("content-type")?.startsWith("text/html")) {
    await cache.put(key, response.clone());
  }
  return response;
}
