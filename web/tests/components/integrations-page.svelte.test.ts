import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { createRawSnippet, flushSync, mount, unmount } from "svelte";
import IntegrationEditor from "$lib/components/integration-editor.svelte";
import IntegrationsPage from "../../src/routes/integrations/+page.svelte";
import { pageHeader } from "$lib/stores/page-header.svelte";
import { createMockClient } from "../helpers/mock-client";
import { resetMockPage, setMockPageUrl } from "../mocks/app-state.svelte";

let instance: ReturnType<typeof mount> | null = null;
let host: HTMLDivElement;

beforeEach(() => {
  sessionStorage.clear();
  resetMockPage();
  setMockPageUrl("https://hive.test/integrations");
  host = document.createElement("div");
  document.body.appendChild(host);
});

afterEach(async () => {
  if (instance) await unmount(instance);
  instance = null;
  host.remove();
  vi.useRealTimers();
  pageHeader.reset();
});

describe("integration availability", () => {
  it("shows Disabled on the list and omits the status for enabled Claude", async () => {
    const mock = createMockClient();
    mock.queueResult({
      data: {
        integrations: [
          {
            provider: "claude",
            name: "Claude",
            configured: true,
            connection: null,
            deviceCount: 0,
          },
          {
            provider: "tuya",
            name: "Tuya",
            configured: true,
            connection: { provider: "tuya", phase: "DISABLED", canRetry: false },
            deviceCount: 0,
          },
        ],
      },
    });
    instance = mount(IntegrationsPage, {
      target: host,
      context: new Map([["$$_urql", mock.client]]),
    });
    await vi.waitFor(() => {
      flushSync();
      expect(host.textContent).toContain("Claude");
      expect(host.querySelectorAll('[role="status"]')).toHaveLength(1);
      expect(host.querySelector('[role="status"]')?.textContent?.trim()).toBe("Disabled");
    });
  });

  it("shows a cloud warning for working LAN devices and clears it on recovery", async () => {
    const mock = createMockClient();
    const local = {
      provider: "tuya",
      phase: "LOCAL_ONLY",
      failure: "SUBSCRIPTION_EXPIRED",
      canRetry: true,
    };
    mock.queueResult({
      data: {
        integrations: [
          { provider: "tuya", name: "Tuya", configured: true, connection: local, deviceCount: 1 },
        ],
      },
    });
    instance = mount(IntegrationsPage, {
      target: host,
      context: new Map([["$$_urql", mock.client]]),
    });
    await vi.waitFor(() => {
      flushSync();
      expect(host.querySelector('[role="status"]')?.textContent?.trim()).toBe("Local only");
    });
    expect(host.textContent).toContain("Tuya cloud plan expired");
    expect(host.textContent).toContain("Retry now");
    expect(host.textContent).not.toContain("Failed");
    mock.emit({
      integrationConnections: [{ provider: "tuya", phase: "CONNECTED", canRetry: false }],
    });
    flushSync();
    expect(host.textContent).toContain("Connected");
    expect(host.textContent).not.toContain("expired");
    expect(host.textContent).not.toContain("Retry now");
  });

  it("uses the settings switch alone to indicate a disabled integration", async () => {
    const mock = createMockClient();
    const content = createRawSnippet(() => ({ render: () => "<span></span>" }));
    instance = mount(IntegrationEditor, {
      target: host,
      context: new Map([["$$_urql", mock.client]]),
      props: {
        provider: "tuya",
        name: "Tuya",
        revision: 1,
        loaded: true,
        enabled: false,
        saving: false,
        guard: { load: async () => {}, refresh: async () => {}, conflict: false },
        children: content,
        help: content,
      },
    });
    flushSync();
    mock.emit({
      integrationConnections: [{ provider: "tuya", phase: "DISABLED", canRetry: false }],
    });
    flushSync();
    expect(host.querySelector("aside h2")?.textContent).toBe("How to connect");
    expect(host.querySelector('[role="switch"]')?.getAttribute("aria-checked")).toBe("false");
    expect(host.textContent).not.toContain("Disabled");
  });

  it.each([0, 1, 2])(
    "enables Add only when a provider remains with %s configured",
    async (configuredCount) => {
      const mock = createMockClient();
      mock.queueResult({
        data: {
          integrations: ["zigbee2mqtt", "tuya"].map((provider, index) => ({
            provider,
            name: provider,
            configured: index < configuredCount,
            connection: { provider, phase: "CONNECTING", canRetry: false },
            deviceCount: 0,
          })),
        },
      });
      instance = mount(IntegrationsPage, {
        target: host,
        context: new Map([["$$_urql", mock.client]]),
      });
      flushSync();
      expect(pageHeader.actions[0].disabled).toBe(true);
      await vi.waitFor(() => {
        flushSync();
        expect(pageHeader.actions[0].disabled).toBe(configuredCount === 2);
      });
    },
  );
});

describe("integration deletion", () => {
  async function openDeletion(provider: string, deviceCount: number) {
    const mock = createMockClient();
    mock.queueResult({
      data: {
        integrations: [
          {
            provider,
            name: provider,
            configured: true,
            connection:
              provider === "claude" ? null : { provider, phase: "CONNECTED", canRetry: false },
            deviceCount,
          },
        ],
      },
    });
    instance = mount(IntegrationsPage, {
      target: host,
      context: new Map([["$$_urql", mock.client]]),
    });
    const trigger = await vi.waitFor(() => {
      flushSync();
      const actions = host.querySelector<HTMLButtonElement>('[aria-haspopup="menu"]');
      expect(actions).not.toBeNull();
      return actions!;
    });
    trigger.click();
    flushSync();
    const item = Array.from(document.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(
      (el) => el.textContent?.trim() === "Delete integration",
    );
    item!.click();
    flushSync();
    return { mock, dialog: document.querySelector<HTMLElement>('[role="dialog"]')! };
  }

  it("explains the loss of the Assistant without offering device removal", async () => {
    const { dialog } = await openDeletion("claude", 0);
    expect(dialog.textContent).toContain("Assistant");
    expect(dialog.querySelector('[role="switch"]')).toBeNull();
  });

  it("keeps devices by default and waits for confirmation when removal is selected", async () => {
    const { dialog, mock } = await openDeletion("tuya", 2);
    const toggle = dialog.querySelector<HTMLButtonElement>('[role="switch"]')!;
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(dialog.textContent).toContain("keep their history");
    toggle.click();
    flushSync();
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    expect(dialog.textContent).toContain("delete their settings and history");
    expect(dialog.textContent).toContain("Continue");
    expect(mock.mutations).toHaveLength(0);
  });
});

it("shows live recovery and sends a manual retry only for the selected provider", async () => {
  const mock = createMockClient();
  const ready = { provider: "zigbee2mqtt", phase: "CONNECTED", canRetry: false };
  mock.queueResult({
    data: {
      integrations: [
        {
          provider: "zigbee2mqtt",
          name: "Zigbee2MQTT",
          configured: true,
          connection: ready,
          deviceCount: 7,
        },
        {
          provider: "tuya",
          name: "Tuya",
          configured: true,
          connection: { ...ready, provider: "tuya" },
          deviceCount: 1,
        },
      ],
    },
  });
  instance = mount(IntegrationsPage, {
    target: host,
    context: new Map([["$$_urql", mock.client]]),
  });
  await vi.waitFor(() => {
    flushSync();
    expect(host.textContent).toContain("Connected");
  });
  const retry = () =>
    Array.from(host.querySelectorAll("button")).find((el) => el.textContent?.includes("Retry now"));
  vi.useFakeTimers();
  mock.emit({
    integrationConnections: [
      {
        ...ready,
        phase: "RETRYING",
        failure: "DNS",
        canRetry: true,
      },
    ],
  });
  flushSync();
  expect(host.textContent).toContain("DNS lookup failed.");
  expect(host.textContent).toContain("Waiting to retry");
  expect(retry()?.disabled).toBe(false);
  expect(host.textContent).not.toContain("Attempt");
  expect(host.textContent).toContain("Connected");
  mock.queueMutationResult({ data: { retryIntegration: true } });
  retry()!.click();
  expect(mock.mutations).toEqual([{ variables: { provider: "zigbee2mqtt" } }]);
  mock.emit({ integrationConnections: [{ ...ready, phase: "CONNECTING" }] });
  flushSync();
  expect(host.textContent).toContain("Connecting");
  expect(host.textContent).toContain("DNS lookup failed.");
  expect(retry()?.getAttribute("aria-busy")).toBe("true");
  retry()?.click();
  expect(mock.mutations).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(1500);
  flushSync();
  expect(retry()?.disabled).toBe(true);
  expect(retry()?.getAttribute("aria-busy")).toBe("true");
  retry()?.click();
  expect(mock.mutations).toHaveLength(1);
  mock.emit({
    integrationConnections: [
      {
        ...ready,
        phase: "NEEDS_ATTENTION",
        failure: "AUTHENTICATION_FAILED",
        canRetry: true,
      },
    ],
  });
  flushSync();
  expect(retry()?.disabled).toBe(false);
  expect(host.textContent).toContain("Failed");
  mock.queueMutationResult({ data: { retryIntegration: true } });
  retry()!.click();
  mock.emit({ integrationConnections: [ready] });
  await vi.advanceTimersByTimeAsync(999);
  flushSync();
  expect(retry()?.getAttribute("aria-busy")).toBe("true");
  await vi.advanceTimersByTimeAsync(1);
  flushSync();
  mock.emit({
    integrationConnections: [
      {
        ...ready,
        phase: "RETRYING",
        failure: "RATE_LIMITED",
      },
    ],
  });
  flushSync();
  expect(host.textContent).toContain("Waiting to retry");
  expect(host.textContent).not.toContain("limiting requests");
  expect(retry()).toBeUndefined();
  mock.emit({ integrationConnections: [ready] });
  flushSync();
  expect(host.textContent).not.toContain("Attempt");
  expect(host.textContent).not.toContain("limiting requests");
  expect(host.textContent?.match(/Connected/g)).toHaveLength(2);
  await unmount(instance);
  instance = null;
  expect(mock.activeSubscriptions).toBe(0);
});
