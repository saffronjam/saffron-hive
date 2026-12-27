import {
  browserSupportsWebAuthn,
  startAuthentication,
  startRegistration,
  type PublicKeyCredentialCreationOptionsJSON,
  type PublicKeyCredentialRequestOptionsJSON,
} from "@simplewebauthn/browser";
import type { Client } from "@urql/svelte";
import { graphql } from "$lib/gql";
import type { PasskeyProofInput, PasskeyResponseInput } from "$lib/gql/graphql";
import { graphqlErrorMessage } from "$lib/graphql-error";
import { locale } from "$lib/i18n/locale.svelte";
import { m } from "$lib/i18n/messages";

const BEGIN_LOGIN = graphql(`
  mutation BeginPasskeyLogin {
    beginPasskeyLogin {
      id
      options
    }
  }
`);

const BEGIN_VERIFICATION = graphql(`
  mutation BeginPasskeyVerification($removeId: ID) {
    beginPasskeyVerification(removeId: $removeId) {
      id
      options
    }
  }
`);

const BEGIN_REGISTRATION = graphql(`
  mutation BeginPasskeyRegistration($proof: PasskeyProofInput!) {
    beginPasskeyRegistration(proof: $proof) {
      id
      options
    }
  }
`);

const FINISH_REGISTRATION = graphql(`
  mutation FinishPasskeyRegistration($response: PasskeyResponseInput!, $name: String) {
    finishPasskeyRegistration(response: $response, name: $name) {
      id
    }
  }
`);

export function passkeysSupported() {
  return (
    typeof window !== "undefined" &&
    window.isSecureContext &&
    browserSupportsWebAuthn() &&
    !/^[\d.]+$|:/.test(window.location.hostname)
  );
}

export function passkeyError(error: unknown, fallback: string): string | null {
  const options = locale.messageOptions();
  if (error instanceof Error) {
    const name = error.cause instanceof Error ? error.cause.name : error.name;
    if (name === "NotAllowedError" || name === "AbortError") return null;
    if (name === "InvalidStateError") return m.passkey_already_added({}, options);
    if (name === "SecurityError" || name === "NotSupportedError")
      return m.passkey_unavailable({}, options);
  }
  return graphqlErrorMessage(error, fallback);
}

async function assertCredential(challenge: {
  id: string;
  options: unknown;
}): Promise<PasskeyResponseInput> {
  const credential = await startAuthentication({
    optionsJSON: challenge.options as PublicKeyCredentialRequestOptionsJSON,
  });
  return { id: challenge.id, credential };
}

export async function signInAssertion(client: Client) {
  const { data, error } = await client.mutation(BEGIN_LOGIN, {}).toPromise();
  if (error || !data) throw error;
  return assertCredential(data.beginPasskeyLogin);
}

export async function confirmWithPasskey(
  client: Client,
  removeId?: string,
): Promise<PasskeyProofInput> {
  const { data, error } = await client.mutation(BEGIN_VERIFICATION, { removeId }).toPromise();
  if (error || !data) throw error;
  return { assertion: await assertCredential(data.beginPasskeyVerification) };
}

export async function registerPasskey(client: Client, proof: PasskeyProofInput, name: string) {
  const { data, error } = await client.mutation(BEGIN_REGISTRATION, { proof }).toPromise();
  if (error || !data) throw error;
  const { id, options } = data.beginPasskeyRegistration;
  const credential = await startRegistration({
    optionsJSON: options as PublicKeyCredentialCreationOptionsJSON,
  });
  const result = await client
    .mutation(FINISH_REGISTRATION, { response: { id, credential }, name: name.trim() || null })
    .toPromise();
  if (result.error || !result.data) throw result.error;
}
