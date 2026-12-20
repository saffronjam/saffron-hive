import { revision } from "./revision";
import { describe, it, expect } from "bun:test";
import { graphql } from "$lib/gql";
import { Theme } from "$lib/gql/graphql";
import { getContext } from "./setup.js";

const CREATE_USER = graphql(`
  mutation E2ECreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      username
      name
      avatarPath
      theme
      hapticsEnabled
    }
  }
`);

const UPDATE_CURRENT_USER = graphql(`
  mutation E2EUpdateCurrentUser($input: UpdateCurrentUserInput!) {
    updateCurrentUser(input: $input) {
      id
      name
      theme
      hapticsEnabled
    }
  }
`);

const DELETE_USER = graphql(`
  mutation E2EDeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`);

const RESET_PASSWORD = graphql(`
  mutation E2EResetPassword($id: ID!, $p: String!) {
    resetUserPassword(id: $id, newPassword: $p)
  }
`);

const ME_QUERY = graphql(`
  query E2EMe {
    me {
      id
      username
      name
      theme
      hapticsEnabled
      avatarPath
    }
  }
`);

describe("users", () => {
  it("creates, updates, and deletes users", async () => {
    const { graphqlClient } = getContext();

    const created = await graphqlClient
      .mutation(CREATE_USER, {
        input: { username: "ts-user-a", name: "TS User A", password: "Secret123-foo" },
      })
      .toPromise();
    expect(created.error).toBeUndefined();
    expect(created.data?.createUser.username).toBe("ts-user-a");
    expect(created.data?.createUser.theme).toBe(Theme.Dark);
    expect(created.data?.createUser.hapticsEnabled).toBe(true);
    expect(created.data?.createUser.avatarPath).toBeNull();

    const deleted = await graphqlClient
      .mutation(DELETE_USER, { id: created.data!.createUser.id })
      .toPromise();
    expect(deleted.error).toBeUndefined();
    expect(deleted.data?.deleteUser).toBe(true);
  });

  it("persists the haptics preference independently", async () => {
    const { graphqlClient } = getContext();

    const disabled = await graphqlClient
      .mutation(UPDATE_CURRENT_USER, {
        input: { expectedRevision: await revision(graphqlClient, "me"), hapticsEnabled: false },
      })
      .toPromise();
    expect(disabled.error).toBeUndefined();
    expect(disabled.data?.updateCurrentUser.hapticsEnabled).toBe(false);

    const theme = await graphqlClient
      .mutation(UPDATE_CURRENT_USER, {
        input: { expectedRevision: await revision(graphqlClient, "me"), theme: Theme.Light },
      })
      .toPromise();
    expect(theme.data?.updateCurrentUser.hapticsEnabled).toBe(false);

    const current = await graphqlClient
      .query(ME_QUERY, {}, { requestPolicy: "network-only" })
      .toPromise();
    expect(current.data?.me?.hapticsEnabled).toBe(false);

    await graphqlClient
      .mutation(UPDATE_CURRENT_USER, {
        input: {
          expectedRevision: await revision(graphqlClient, "me"),
          hapticsEnabled: true,
          theme: Theme.Dark,
        },
      })
      .toPromise();
  });

  it("reflects server theme in me after updateCurrentUser", async () => {
    const { graphqlClient } = getContext();

    // Flip to LIGHT, confirm via me, flip back.
    const light = await graphqlClient
      .mutation(UPDATE_CURRENT_USER, {
        input: { expectedRevision: await revision(graphqlClient, "me"), theme: Theme.Light },
      })
      .toPromise();
    expect(light.error).toBeUndefined();
    expect(light.data?.updateCurrentUser.theme).toBe(Theme.Light);

    const me = await graphqlClient
      .query(ME_QUERY, {}, { requestPolicy: "network-only" })
      .toPromise();
    expect(me.data?.me?.theme).toBe(Theme.Light);

    await graphqlClient
      .mutation(UPDATE_CURRENT_USER, {
        input: { expectedRevision: await revision(graphqlClient, "me"), theme: Theme.Dark },
      })
      .toPromise();
  });

  it("rejects deleting self", async () => {
    const { graphqlClient } = getContext();
    const me = await graphqlClient
      .query(ME_QUERY, {}, { requestPolicy: "network-only" })
      .toPromise();
    const selfId = me.data!.me!.id;

    const result = await graphqlClient.mutation(DELETE_USER, { id: selfId }).toPromise();
    expect(result.error).toBeDefined();
  });

  it("resets a user password via admin reset", async () => {
    const { graphqlClient } = getContext();
    const created = await graphqlClient
      .mutation(CREATE_USER, {
        input: { username: "ts-reset", name: "TS Reset", password: "OldPass123x" },
      })
      .toPromise();
    expect(created.error).toBeUndefined();

    const reset = await graphqlClient
      .mutation(RESET_PASSWORD, { id: created.data!.createUser.id, p: "NewPass123x" })
      .toPromise();
    expect(reset.error).toBeUndefined();
    expect(reset.data?.resetUserPassword).toBe(true);

    await graphqlClient.mutation(DELETE_USER, { id: created.data!.createUser.id }).toPromise();
  });
});
