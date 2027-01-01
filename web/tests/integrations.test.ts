import { describe, it, expect } from "bun:test";
import { integrationMeta } from "$lib/integrations";
import { connectionLabel, failureLabel } from "$lib/i18n/connection";
import { ConnectionPhase, ConnectionFailure } from "$lib/gql/graphql";

describe("integrationMeta", () => {
  it("describes zigbee2mqtt", () => {
    const meta = integrationMeta("zigbee2mqtt");
    expect(meta.description).toBe("Zigbee devices via an MQTT bridge");

    expect(meta.icon).toBeDefined();
  });

  it("describes tuya", () => {
    const meta = integrationMeta("tuya");
    expect(meta.description).toBe("Control Tuya devices on your local network.");

    expect(meta.icon).toBeDefined();
  });

  it("gives each known provider its own icon", () => {
    expect(integrationMeta("zigbee2mqtt").icon).not.toBe(integrationMeta("tuya").icon);
  });

  // An unknown provider must not inherit another vendor's logo or description.
  it("falls back for an unknown provider", () => {
    const meta = integrationMeta("shelly");
    expect(meta.description).toBe("Device adapter");

    expect(meta.icon).not.toBe(integrationMeta("tuya").icon);
    expect(meta.icon).not.toBe(integrationMeta("zigbee2mqtt").icon);
  });

  it("falls back for an empty provider id", () => {
    expect(integrationMeta("").description).toBe("Device adapter");
  });
});

describe("integration recovery", () => {
  it("distinguishes the bridge from the broker", () => {
    expect(connectionLabel(ConnectionPhase.WaitingForBridge)).toBe("Waiting for Zigbee2MQTT");
  });

  it("shows a single label for active attempts and distinguishes pending retries", () => {
    expect(connectionLabel(ConnectionPhase.Connecting)).toBe("Connecting");
    expect(connectionLabel(ConnectionPhase.Retrying)).toBe("Waiting to retry");
    expect(connectionLabel(ConnectionPhase.NeedsAttention)).toBe("Failed");
    expect(failureLabel(ConnectionFailure.RateLimited)).toBe("");
    expect(failureLabel(ConnectionFailure.SubscriptionExpired)).toContain("Renew to sync devices");
    expect(failureLabel(ConnectionFailure.Dns)).toBe("DNS lookup failed.");
  });
});
