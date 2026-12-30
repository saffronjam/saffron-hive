import { afterEach, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import ProviderDevices from "$lib/components/provider-devices.svelte";
import { createMockClient } from "../helpers/mock-client";
import { resetMockPage, setMockPageUrl } from "../mocks/app-state.svelte";
import { resetMockNavigation } from "../mocks/app-navigation";

vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

const host = document.createElement("div");
let instance: ReturnType<typeof mount>;

afterEach(async () => {
  if (instance) await unmount(instance);
  host.remove();
  resetMockPage();
  resetMockNavigation();
});

it("keeps the inventory usable and saves rapid auto-add changes in order", async () => {
  const mock = createMockClient();
  mock.queueResult({
    data: {
      providerInventory: {
        autoAdd: false,
        revision: 7,
        devices: [
          {
            externalId: "a1",
            friendlyName: "Studio strip",
            type: "light",
            capabilities: [],
            device: null,
          },
        ],
      },
    },
  });
  mock.queueMutationResult({ data: { setProviderAutoAdd: true } });
  mock.queueMutationResult({ data: { setProviderAutoAdd: true } });
  setMockPageUrl("https://hive.test/integrations/lifx");
  document.body.append(host);
  instance = mount(ProviderDevices, {
    target: host,
    props: { provider: "lifx" },
    context: new Map([["$$_urql", mock.client]]),
  });
  flushSync();
  await vi.waitFor(() =>
    expect(host.querySelector('button[aria-label="Studio strip"]')).not.toBeNull(),
  );
  const control = host.querySelector<HTMLButtonElement>('[aria-label="Auto-add new devices"]')!;
  const caption = Array.from(host.querySelectorAll("span")).find(
    (s) => s.textContent === "Auto-add new devices",
  )!;
  const device = host.querySelector<HTMLButtonElement>('button[aria-label="Studio strip"]')!;
  const search = host.querySelector<HTMLInputElement>("input[placeholder]")!;
  caption.click();
  flushSync();
  expect(mock.mutations).toHaveLength(0);
  control.click();
  flushSync();
  expect(control.getAttribute("aria-checked")).toBe("true");
  expect(device.disabled).toBe(false);
  expect(search.disabled).toBe(false);
  control.click();
  flushSync();
  expect(control.getAttribute("aria-checked")).toBe("false");
  await vi.waitFor(() => expect(mock.mutations).toHaveLength(2));
  expect(mock.mutations.map((m) => m.variables)).toEqual([
    { provider: "lifx", enabled: true, expectedRevision: 7 },
    { provider: "lifx", enabled: false, expectedRevision: 8 },
  ]);
  expect(mock.queryCount).toBe(1);
});
