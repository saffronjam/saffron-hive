import { afterEach, beforeEach, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import DreameSettings from "../../src/routes/integrations/dreame/+page.svelte";
import { pageHeader } from "$lib/stores/page-header.svelte";
import DreameVacuumSettings from "$lib/components/dreame-vacuum-settings.svelte";
import { floorplanStore } from "$lib/stores/floorplan.svelte";
import { cleaningStore, type CleaningRobot } from "$lib/stores/cleaning.svelte";
import { REDACTED_SECRET } from "$lib/redacted-secret";
import { cleaningMapFixture } from "../fixtures/cleaning-map";
import { createMockClient } from "../helpers/mock-client";

vi.mock("$lib/graphql/app-recovery", () => ({ onGraphQLRecovered: () => {} }));
vi.mock("svelte/motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("svelte/motion")>()),
  prefersReducedMotion: { current: true },
}));

let instance: ReturnType<typeof mount> | undefined;
let host: HTMLDivElement;
const config = {
  revision: 4,
  email: "test@example.com",
  password: REDACTED_SECRET,
  region: "eu",
  enabled: true,
};

beforeEach(() => {
  cleaningStore.clear();
  host = document.createElement("div");
  document.body.append(host);
});
afterEach(async () => {
  if (instance) await unmount(instance);
  instance = undefined;
  host.remove();
  pageHeader.reset();
  floorplanStore.clear();
  cleaningStore.clear();
});

it("shows the saved account values on the first render of the controls", async () => {
  const mock = createMockClient();
  mock.queueResult({ data: { dreameConfig: { ...config, enabled: false, region: "us" } } });
  instance = mount(DreameSettings, { target: host, context: new Map([["$$_urql", mock.client]]) });
  flushSync();
  expect(host.querySelector("#dreame-enabled")).toBeNull();
  expect(host.querySelector("#dreame-email")).toBeNull();
  await vi.waitFor(() => {
    flushSync();
    expect(host.querySelector("#dreame-enabled")?.getAttribute("aria-checked")).toBe("false");
    expect(host.querySelector<HTMLInputElement>("#dreame-email")?.value).toBe(config.email);
    expect(host.textContent).toContain("North America");
  });
});

it("waits for calibration before showing the overlay switch", async () => {
  const mock = createMockClient();
  const robot: CleaningRobot = {
    id: "robot",
    deviceId: "robot",
    supported: true,
    status: "docked",
    updatedAt: "2026-01-01T00:00:00Z",
    activeMapId: String(cleaningMapFixture.id),
    maps: [cleaningMapFixture],
    controls: [],
    consumables: [],
    roomLinks: [],
  };
  mock.queueResult({ data: { floorplan: { id: "floor", revision: 1 } } });
  await floorplanStore.refresh(mock.client);
  mock.queueResult({ data: { cleaningCalibration: { enabled: true, valid: true } } });
  instance = mount(DreameVacuumSettings, {
    target: host,
    props: { robot },
    context: new Map([["$$_urql", mock.client]]),
  });
  flushSync();
  const toggle = () => host.querySelector("#cleaning-overlay-robot");
  expect(toggle()).toBeNull();
  await vi.waitFor(() => {
    flushSync();
    expect(toggle()?.getAttribute("aria-checked")).toBe("true");
  });
});

it("keeps a vacuum map edit when its device row is collapsed or filtered out", async () => {
  const mock = createMockClient();
  const robot = {
    id: "robot",
    deviceId: "robot",
    activeMapId: String(cleaningMapFixture.id),
    maps: [cleaningMapFixture],
    controls: [],
    roomLinks: [],
  };
  const device = { id: robot.id, friendlyName: "Studio vacuum", available: true };
  const inventory = {
    autoAdd: true,
    revision: 1,
    devices: [{ externalId: "external", type: "vacuum", device, capabilities: [] }],
  };
  const calibration = {
    deviceId: robot.id,
    mapId: robot.activeMapId,
    floorplanId: "floor",
    enabled: false,
    valid: true,
    revision: 3,
    mapRevision: "map",
    floorplanRevision: 1,
    mapRotation: 0,
    anchors: [],
  };
  mock.queueResult({ data: { floorplan: { id: "floor", revision: 1 } } });
  await floorplanStore.refresh(mock.client);
  mock.queueResult({ data: { cleaningDevices: [robot] } });
  await cleaningStore.refresh(mock.client);
  mock.queueResult({ data: { dreameConfig: config, providerInventory: inventory } });
  instance = mount(DreameSettings, { target: host, context: new Map([["$$_urql", mock.client]]) });
  const expand = () =>
    host.querySelector<HTMLButtonElement>('button[aria-label="Details for Studio vacuum"]');
  const toggle = () => host.querySelector<HTMLButtonElement>("#cleaning-overlay-robot");
  await vi.waitFor(() => {
    flushSync();
    expect(expand()?.getAttribute("aria-expanded")).toBe("false");
  });
  expect(toggle()).toBeNull();
  mock.queueResult({ data: { cleaningCalibration: calibration } });
  expand()!.click();
  await vi.waitFor(() => {
    flushSync();
    expect(toggle()?.getAttribute("aria-checked")).toBe("false");
  });
  toggle()!.click();
  flushSync();
  expect(pageHeader.actions[0].disabled).toBe(false);
  expand()!.click();
  flushSync();
  expect(toggle()).toBeNull();
  expect(pageHeader.actions[0].disabled).toBe(false);
  expand()!.click();
  await vi.waitFor(() => {
    flushSync();
    expect(toggle()?.getAttribute("aria-checked")).toBe("true");
  });
  const search = host.querySelector<HTMLInputElement>("section:has(table) input")!;
  search.value = "upstairs";
  search.dispatchEvent(new Event("input", { bubbles: true }));
  flushSync();
  expect(expand()).toBeNull();
  expect(pageHeader.actions[0].disabled).toBe(false);
  mock.queueMutationResult({ data: { updateCleaningCalibration: { enabled: true, revision: 4 } } });
  await pageHeader.actions[0].onclick?.();
  flushSync();
  expect(mock.mutations[0].variables).toMatchObject({
    input: { deviceId: robot.id, enabled: true, expectedRevision: 3 },
  });
  expect(pageHeader.actions[0].disabled).toBe(true);
});

it("opens saved settings clean and reserves the password field for replacement", async () => {
  const mock = createMockClient();
  mock.queueResult({ data: { dreameConfig: config } });
  instance = mount(DreameSettings, { target: host, context: new Map([["$$_urql", mock.client]]) });
  flushSync();
  await vi.waitFor(() => {
    flushSync();
    expect(host.querySelector<HTMLInputElement>("#dreame-email")?.value).toBe(config.email);
  });
  expect(pageHeader.actions[0].disabled).toBe(true);
  const password = host.querySelector<HTMLInputElement>("#dreame-password")!;
  expect(password.value).toBe("");
  expect(password.autocomplete).toBe("new-password");
  expect(host.querySelector<HTMLInputElement>("#dreame-email")?.autocomplete).toBe("off");

  const email = host.querySelector<HTMLInputElement>("#dreame-email")!;
  email.value = "edited@example.com";
  email.dispatchEvent(new Event("input", { bubbles: true }));
  flushSync();
  expect(pageHeader.actions[0].disabled).toBe(false);
  email.value = config.email;
  email.dispatchEvent(new Event("input", { bubbles: true }));
  flushSync();
  expect(pageHeader.actions[0].disabled).toBe(true);
});

it("keeps explicit password changes dirty until saved", async () => {
  const mock = createMockClient();
  mock.queueResult({ data: { dreameConfig: config } });
  instance = mount(DreameSettings, { target: host, context: new Map([["$$_urql", mock.client]]) });
  flushSync();
  await vi.waitFor(() => {
    flushSync();
    expect(host.querySelector<HTMLInputElement>("#dreame-email")?.value).toBe(config.email);
  });
  const password = host.querySelector<HTMLInputElement>("#dreame-password")!;
  password.value = "replacement-password";
  password.dispatchEvent(new Event("input", { bubbles: true }));
  flushSync();
  expect(pageHeader.actions[0].disabled).toBe(false);
  mock.queueMutationResult({
    data: {
      updateDreameConfig: {
        config: { ...config, revision: 5 },
        application: { success: true, code: "OK" },
      },
    },
  });
  mock.queueResult({ data: { cleaningDevices: [] } });
  await pageHeader.actions[0].onclick?.();
  flushSync();
  expect(mock.mutations[0].variables).toEqual({
    input: {
      email: config.email,
      region: config.region,
      enabled: config.enabled,
      password: "replacement-password",
    },
    expectedRevision: 4,
  });
  expect(pageHeader.actions[0].disabled).toBe(true);
  expect(password.value).toBe("");
});

it("locks an environment password before the account is configured", async () => {
  const mock = createMockClient();
  mock.queueResult({ data: { managedCredentials: { dreamePassword: true }, dreameConfig: null } });
  instance = mount(DreameSettings, { target: host, context: new Map([["$$_urql", mock.client]]) });
  await vi.waitFor(() => {
    flushSync();
    const password = host.querySelector<HTMLInputElement>("#dreame-password");
    expect(password?.disabled).toBe(true);
    expect(password?.value).toBe("");
    expect(password?.placeholder).toBe("Provided by environment");
    const source = password?.getAttribute("aria-describedby");
    expect(host.querySelector(`#${source}`)?.textContent).toBe("Provided by environment");
    expect(host.querySelector<HTMLInputElement>("#dreame-email")?.disabled).toBe(false);
  });
});
