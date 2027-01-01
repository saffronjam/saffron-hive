import { ConnectionPhase, type ConnectionFailure } from "$lib/gql/graphql";
import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";

export interface ConnectionResult {
  success: boolean;
  code: string;
  diagnostic?: string | null;
}

export function connectionResultMessage(result: ConnectionResult, broker = false): string {
  const options = locale.messageOptions();
  if (broker && (result.code === "TIMEOUT" || result.code === "UNREACHABLE"))
    return m.zigbee_broker_no_response({}, options);
  switch (result.code) {
    case "CONNECTED":
      return m.connection_connected({}, options);
    case "SUBSCRIPTION_EXPIRED":
      return m.connection_subscription({}, options);
    case "UNAVAILABLE":
      return m.connection_unavailable({}, options);
    case "UNCONFIGURED":
      return m.connection_unconfigured({}, options);
    case "AUTHENTICATION_FAILED":
      return m.connection_authentication_failed({}, options);
    case "TIMEOUT":
      return m.connection_timeout({}, options);
    case "TLS_FAILED":
      return m.connection_tls_failed({}, options);
    case "UNREACHABLE":
      return m.connection_unreachable({}, options);
    default:
      return m.connection_failed({}, options);
  }
}

export function connectionLabel(phase: ConnectionPhase): string {
  const options = locale.messageOptions();
  switch (phase) {
    case ConnectionPhase.Connected:
      return m.integrations_status_connected({}, options);
    case ConnectionPhase.LocalOnly:
      return m.connection_local_only({}, options);
    case ConnectionPhase.Disabled:
      return m.integrations_status_disabled({}, options);
    case ConnectionPhase.Connecting:
      return m.connection_connecting({}, options);
    case ConnectionPhase.Retrying:
      return m.connection_waiting_retry({}, options);
    case ConnectionPhase.NeedsAttention:
      return m.connection_attention({}, options);
    case ConnectionPhase.WaitingForBridge:
      return m.connection_waiting_bridge({}, options);
    case ConnectionPhase.Discovering:
      return m.connection_discovery({}, options);
  }
}

export function failureLabel(code: ConnectionFailure) {
  const options = locale.messageOptions();
  switch (code) {
    case "DNS":
      return m.connection_dns({}, options);
    case "RATE_LIMITED":
      return "";
    case "INVALID_CONFIGURATION":
      return m.connection_configuration({}, options);
    default:
      return connectionResultMessage({ success: false, code });
  }
}
