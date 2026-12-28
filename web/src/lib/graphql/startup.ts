import { graphql } from "$lib/gql";
import type { Client } from "@urql/svelte";

export const SETUP_STATUS_QUERY = graphql(`
  query setupStatus {
    setupStatus {
      hasInitialUser
    }
  }
`);

export const ME_QUERY = graphql(`
  query Me {
    me {
      revision
      id
      username
      name
      avatarPath
      theme
      timeFormat
      temperatureUnit
      hapticsEnabled
      language
      createdAt
      mustChangePassword
    }
  }
`);

export const LOCALIZED_NAMES_QUERY = graphql(`
  query LocalizedNamesBootstrap {
    localizedNameSets {
      revision
      entityType
      entityId
      sourceLanguage
      translations {
        language
        value
      }
    }
    settings {
      key
      value
    }
  }
`);

const INITIAL_RETRY_DELAY_MS = 100;
const MAX_RETRY_DELAY_MS = 2_000;

interface StartupOptions {
  loadUser?: boolean;
  signal?: AbortSignal;
  pause?: (delayMs: number, signal?: AbortSignal) => Promise<void>;
}

function pause(delayMs: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, delayMs);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

/**
 * A verified profile implies setup is complete. Public routes and invalid
 * sessions need the explicit installation check before choosing setup or sign-in.
 */
export async function waitForStartup(client: Client, options: StartupOptions = {}) {
  const wait = options.pause ?? pause;
  const context = {
    requestPolicy: "network-only" as const,
    fetchOptions: { signal: options.signal },
  };
  let loadUser = options.loadUser;
  let retryDelayMs = INITIAL_RETRY_DELAY_MS;

  while (true) {
    options.signal?.throwIfAborted();
    if (loadUser) {
      const [profile, names] = await Promise.all([
        client.query(ME_QUERY, {}, context).toPromise(),
        client.query(LOCALIZED_NAMES_QUERY, {}, context).toPromise(),
      ]);
      if (profile.data?.me) {
        const user = profile.data.me;
        if (user.mustChangePassword || names.data) {
          return { hasInitialUser: true, user, names: names.data };
        }
        if (!names.error?.networkError) {
          throw names.error ?? new Error("Missing localized names response");
        }
      } else if (profile.data?.me === null && !profile.error) {
        loadUser = false;
        continue;
      } else if (!profile.error?.networkError) {
        throw profile.error ?? new Error("Missing profile response");
      }
    } else {
      const result = await client.query(SETUP_STATUS_QUERY, {}, context).toPromise();
      if (result.data?.setupStatus) return { ...result.data.setupStatus, user: null, names: null };
      if (!result.error?.networkError) {
        throw result.error ?? new Error("The setup status response was empty.");
      }
    }
    await wait(retryDelayMs, options.signal);
    retryDelayMs = Math.min(retryDelayMs * 2, MAX_RETRY_DELAY_MS);
  }
}
