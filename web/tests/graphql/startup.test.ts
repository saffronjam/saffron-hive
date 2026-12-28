import { CombinedError, type Client } from "@urql/svelte";
import { describe, expect, it, vi } from "bun:test";
import {
  LOCALIZED_NAMES_QUERY,
  ME_QUERY,
  SETUP_STATUS_QUERY,
  waitForStartup,
} from "$lib/graphql/startup";

function result(value: unknown) {
  return { toPromise: () => Promise.resolve(value) };
}

describe("waitForStartup", () => {
  it("starts profile and name requests together and waits for both before showing a dashboard", async () => {
    const user = { id: "alice", revision: 1, username: "alice", name: "Alice" };
    const profile = Promise.withResolvers<{ data: { me: typeof user } }>();
    const names = Promise.withResolvers<{ data: { localizedNameSets: []; settings: [] } }>();
    const query = vi.fn((document) => {
      if (document === ME_QUERY) return { toPromise: () => profile.promise };
      if (document === LOCALIZED_NAMES_QUERY) return { toPromise: () => names.promise };
      throw new Error("Unexpected startup request");
    });
    const startup = waitForStartup({ query } as unknown as Client, { loadUser: true });
    expect(query).toHaveBeenCalledTimes(2);
    profile.resolve({ data: { me: user } });
    names.resolve({ data: { localizedNameSets: [], settings: [] } });
    expect(await startup).toEqual({
      hasInitialUser: true,
      user,
      names: { localizedNameSets: [], settings: [] },
    });
  });

  it("checks setup when the server rejects the stored session", async () => {
    const query = vi.fn((document) => {
      if (document === ME_QUERY) return result({ data: { me: null } });
      if (document === SETUP_STATUS_QUERY)
        return result({ data: { setupStatus: { hasInitialUser: false } } });
      return result({
        error: new CombinedError({ graphQLErrors: [new Error("authentication required")] }),
      });
    });
    const startup = await waitForStartup({ query } as unknown as Client, { loadUser: true });
    expect(startup).toEqual({ hasInitialUser: false, user: null, names: null });
  });

  it("allows a forced password change when the name query is forbidden", async () => {
    const query = vi.fn((document) =>
      document === ME_QUERY
        ? result({ data: { me: { mustChangePassword: true } } })
        : result({
            error: new CombinedError({ graphQLErrors: [new Error("password change required")] }),
          }),
    );
    const startup = await waitForStartup({ query } as unknown as Client, { loadUser: true });
    expect(startup.user?.mustChangePassword).toBe(true);
  });

  it("retries an interrupted profile lookup without mistaking it for a revoked session", async () => {
    let attempts = 0;
    const query = vi.fn((document) => {
      if (document === LOCALIZED_NAMES_QUERY)
        return result({ data: { localizedNameSets: [], settings: [] } });
      if (document !== ME_QUERY) throw new Error("Unexpected setup request");
      attempts++;
      if (attempts === 1)
        return result({ error: new CombinedError({ networkError: new Error("offline") }) });
      return result({ data: { me: { id: "alice" } } });
    });
    const startup = await waitForStartup({ query } as unknown as Client, {
      loadUser: true,
      pause: async () => {},
    });
    expect(startup.user?.id).toBe("alice");
    expect(attempts).toBe(2);
  });

  it("retries network failures without treating them as an empty installation", async () => {
    const query = vi
      .fn()
      .mockReturnValueOnce(
        result({ error: new CombinedError({ networkError: new Error("connection reset") }) }),
      )
      .mockReturnValueOnce(result({ data: { setupStatus: { hasInitialUser: true } } }));
    const pauses: number[] = [];

    const status = await waitForStartup({ query } as unknown as Client, {
      pause: async (delayMs) => {
        pauses.push(delayMs);
      },
    });

    expect(status).toEqual({ hasInitialUser: true, user: null, names: null });
    expect(query).toHaveBeenCalledTimes(2);
    expect(pauses).toEqual([100]);
  });

  it("surfaces GraphQL failures", async () => {
    const error = new CombinedError({ graphQLErrors: [new Error("resolver failed")] });
    const query = vi.fn().mockReturnValue(result({ error }));

    await expect(waitForStartup({ query } as unknown as Client)).rejects.toBe(error);
    expect(query).toHaveBeenCalledTimes(1);
  });
});
