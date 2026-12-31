import { GenericContainer, Network, RandomPortGenerator, Wait } from "testcontainers";
import type { StartedTestContainer } from "testcontainers";
import { connectAsync } from "mqtt";
import type { MqttClient } from "mqtt";
import { Client, fetchExchange, subscriptionExchange } from "@urql/core";
import { createClient as createWSClient } from "graphql-ws";
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import ws from "ws";
import { graphql } from "$lib/gql";

const FIXTURES_DIR = resolve(import.meta.dirname, "../../e2e/fixtures");

// The server's WebSocket upgrader checks the Origin header against
// HIVE_ALLOWED_ORIGINS. graphql-ws constructs the socket with only (url,
// protocols), so the subclass below injects a matching Origin on the upgrade
// request; the same value is passed to the app container as its allowed origin.
const E2E_ORIGIN = "http://localhost";

class OriginWebSocket extends ws {
  constructor(address: string, protocols?: string | string[]) {
    super(address, protocols, { origin: E2E_ORIGIN });
  }
}

interface E2EContext {
  app: StartedTestContainer;
  graphqlClient: Client;
  mqttClient: MqttClient;
  graphqlUrl: string;
  appUrl: string;
  token: string;
}

const resources = new AsyncDisposableStack();
let ctx: E2EContext | undefined;

function loadFixture<T>(name: string): T {
  const content = readFileSync(resolve(FIXTURES_DIR, name), "utf-8");
  return JSON.parse(content) as T;
}

export function getContext(): E2EContext {
  if (!ctx) {
    throw new Error("E2E context not initialized — call setupE2E() first");
  }
  return ctx;
}

export function getBridgeDevicesFixture(): unknown[] {
  return loadFixture<unknown[]>("bridge_devices.json");
}

export function getBridgeInfoFixture(): Record<string, unknown> {
  return loadFixture<Record<string, unknown>>("bridge_info.json");
}

export function getLightStateFixture(): Record<string, unknown> {
  return loadFixture<Record<string, unknown>>("light_state.json");
}

export function getSensorStateFixture(): Record<string, unknown> {
  return loadFixture<Record<string, unknown>>("sensor_state.json");
}

export async function publishBridgeDevices(devices: unknown[]): Promise<void> {
  const { mqttClient } = getContext();
  await mqttClient.publishAsync("zigbee2mqtt/bridge/devices", JSON.stringify(devices), {
    retain: true,
  });
}

export async function publishBridgeState(online: boolean): Promise<void> {
  const { mqttClient } = getContext();
  await mqttClient.publishAsync(
    "zigbee2mqtt/bridge/state",
    JSON.stringify({ state: online ? "online" : "offline" }),
    { retain: true },
  );
}

export async function publishBridgeInfo(info: Record<string, unknown>): Promise<void> {
  const { mqttClient } = getContext();
  await mqttClient.publishAsync("zigbee2mqtt/bridge/info", JSON.stringify(info), { retain: true });
}

export async function publishDeviceState(
  friendlyName: string,
  payload: Record<string, unknown>,
): Promise<void> {
  const { mqttClient } = getContext();
  await mqttClient.publishAsync(`zigbee2mqtt/${friendlyName}`, JSON.stringify(payload), {
    retain: true,
  });
}

export async function publishAvailability(friendlyName: string, available: boolean): Promise<void> {
  const { mqttClient } = getContext();
  await mqttClient.publishAsync(
    `zigbee2mqtt/${friendlyName}/availability`,
    JSON.stringify({ state: available ? "online" : "offline" }),
    { retain: true },
  );
}

const DEVICES_QUERY = graphql(`
  query E2EDevices {
    devices {
      id
      name
      friendlyName
      source
      type
      available
    }
  }
`);

export async function waitForDevices(expectedCount: number, timeoutMs: number): Promise<void> {
  const { graphqlClient } = getContext();
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const result = await graphqlClient.query(DEVICES_QUERY, {}).toPromise();

    if (result.data && result.data.devices.length >= expectedCount) {
      return;
    }

    await new Promise((r) => setTimeout(r, 250));
  }

  throw new Error(`Timed out waiting for ${expectedCount} devices after ${timeoutMs}ms`);
}

function createTestGraphQLClient(httpUrl: string, wsUrl: string, token: string): Client {
  const wsClient = createWSClient({
    url: wsUrl,
    webSocketImpl: OriginWebSocket,
    connectionParams: () => ({ authToken: token }),
  });

  resources.defer(() => wsClient.dispose());

  return new Client({
    url: httpUrl,
    fetchOptions: { headers: { Authorization: `Bearer ${token}` } },
    exchanges: [
      fetchExchange,
      subscriptionExchange({
        forwardSubscription(request) {
          const input = { ...request, query: request.query || "" };
          return {
            subscribe(sink) {
              const unsubscribe = wsClient.subscribe(input, sink);
              return { unsubscribe };
            },
          };
        },
      }),
    ],
  });
}

async function loginForE2E(graphqlUrl: string): Promise<string> {
  const query = `mutation login($input: LoginInput!) { login(input: $input) { token } }`;
  const body = JSON.stringify({
    operationName: "login",
    query,
    variables: { input: { username: "e2e", password: "e2e-password" } },
  });
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(graphqlUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      if (res.ok) {
        const json = (await res.json()) as { data?: { login?: { token: string } } };
        const token = json.data?.login?.token;
        if (token) return token;
      }
    } catch {
      // ignore; retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for login during e2e setup");
}

// Integrations are opt-in, so the app boots with no protocol adapter. This is the
// same mutation the Integrations page calls, and it reconnects synchronously —
// so once it returns the adapter is subscribed and retained fixtures will land.
// Failing loudly here beats letting waitForDevices time out with no explanation.
async function configureZigbee2MQTT(graphqlUrl: string, token: string): Promise<void> {
  const query = `mutation E2EConfigureZigbee2Mqtt($input: Zigbee2MqttConfigInput!) {
    updateZigbee2MqttConfig(input: $input, expectedRevision:0) { config { broker } }
  }`;
  const res = await fetch(graphqlUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      operationName: "E2EConfigureZigbee2Mqtt",
      query,
      variables: {
        input: {
          broker: "mosquitto:1883",
          username: "",
          password: "",
          transport: "TCP",
          enabled: true,
          scanScheduleEnabled: false,
          frontendUrl: "https://z2m.example.com",
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Configuring the Zigbee2MQTT integration failed: HTTP ${res.status}`);
  }
  const json = (await res.json()) as {
    data?: { updateZigbee2MqttConfig?: { config: { broker: string } } };
    errors?: Array<{ message: string }>;
  };
  if (json.errors?.length) {
    throw new Error(
      `Configuring the Zigbee2MQTT integration failed: ${json.errors.map((e) => e.message).join("; ")}`,
    );
  }
  if (!json.data?.updateZigbee2MqttConfig?.config.broker) {
    throw new Error("Configuring the Zigbee2MQTT integration returned no broker");
  }
}

export async function setupE2E(): Promise<void> {
  const network = resources.use(await new Network().start());

  const suffix = randomBytes(4).toString("hex");

  const mosquitto = await new GenericContainer("eclipse-mosquitto:2")
    .withName(`hive-e2e-ts-mosquitto-${suffix}`)
    .withNetwork(network)
    .withNetworkAliases("mosquitto")
    .withExposedPorts(1883)
    .withCopyContentToContainer([
      {
        content: readFileSync(resolve(FIXTURES_DIR, "mosquitto.conf"), "utf-8"),
        target: "/mosquitto/config/mosquitto.conf",
      },
    ])
    .withWaitStrategy(Wait.forListeningPorts())
    .start();

  resources.use(mosquitto);
  const mosquittoHost = mosquitto.getHost();
  const mosquittoPort = mosquitto.getMappedPort(1883);

  // WebAuthn verifies the browser's full origin, including the mapped port.
  const port = await new RandomPortGenerator().generatePort();
  const app = await new GenericContainer("saffron-hive-test")
    .withName(`hive-e2e-ts-app-${suffix}`)
    .withNetwork(network)
    .withNetworkAliases("saffron-hive")
    .withExposedPorts({ container: 8080, host: port })
    .withEntrypoint(["/bin/sh", "-c"])
    .withCommand(["saffron-hive migrate up && saffron-hive serve"])
    .withEnvironment({
      HIVE_LISTEN_ADDR: ":8080",
      HIVE_SECRET_KEY: randomBytes(32).toString("hex"),
      HIVE_DB_PATH: "/tmp/test.db",
      HIVE_INIT_USER: "e2e",
      HIVE_INIT_PASSWORD: "e2e-password",
      HIVE_ALLOWED_ORIGINS: `${E2E_ORIGIN},${E2E_ORIGIN}:${port}`,
    })
    .withWaitStrategy(Wait.forListeningPorts())
    .withStartupTimeout(30_000)
    .start();

  resources.use(app);
  const appHost = app.getHost();
  const appPort = app.getMappedPort(8080);
  const graphqlUrl = `http://${appHost}:${appPort}/graphql`;
  const wsUrl = `ws://${appHost}:${appPort}/graphql`;
  const appUrl = `http://${appHost}:${appPort}`;

  const mqttClient = await connectAsync(`mqtt://${mosquittoHost}:${mosquittoPort}`);

  resources.defer(() => mqttClient.endAsync());
  const token = await loginForE2E(graphqlUrl);
  await configureZigbee2MQTT(graphqlUrl, token);
  const graphqlClient = createTestGraphQLClient(graphqlUrl, wsUrl, token);

  ctx = {
    app,
    graphqlClient,
    mqttClient,
    graphqlUrl,
    appUrl,
    token,
  };
}

interface MQTTCommandMessage {
  topic: string;
  payload: string;
}

export async function subscribeMQTTCommands(): Promise<{
  messages: MQTTCommandMessage[];
  cleanup: () => Promise<void>;
}> {
  const { mqttClient } = getContext();
  const messages: MQTTCommandMessage[] = [];
  const topic = "zigbee2mqtt/+/set";

  const handler = (receivedTopic: string, payload: Buffer) => {
    messages.push({
      topic: receivedTopic,
      payload: payload.toString(),
    });
  };

  mqttClient.on("message", handler);
  await mqttClient.subscribeAsync(topic);

  return {
    messages,
    cleanup: async () => {
      mqttClient.removeListener("message", handler);
      await mqttClient.unsubscribeAsync(topic);
    },
  };
}

export async function teardownE2E(): Promise<void> {
  ctx = undefined;
  await resources.disposeAsync();
}
