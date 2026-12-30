import { afterEach, beforeEach, describe, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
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
  pageHeader.reset();
});

describe("integration availability", () => {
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
            enabled: true,
            connected: false,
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
            enabled: true,
            connected: true,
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
