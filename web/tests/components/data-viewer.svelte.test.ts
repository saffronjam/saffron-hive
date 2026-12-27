import { afterEach, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import DataViewer from "../../src/routes/data-viewer/+page.svelte";
import { deviceStore, type Device } from "$lib/stores/devices";
import { pageHeader } from "$lib/stores/page-header.svelte";
import { createMockClient } from "../helpers/mock-client";

let instance: ReturnType<typeof mount> | undefined;
afterEach(async () => {
  if (instance) await unmount(instance);
  deviceStore.clear();
  pageHeader.reset();
});

it("groups the hub and vacuum together in the Data Viewer source picker", () => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
  deviceStore.hydrate(
    ["hub", "vacuum", "light"].map(
      (type) =>
        ({
          id: type,
          type,
          friendlyName: type,
          roles: {},
        }) as Device,
    ),
  );
  instance = mount(DataViewer, {
    target: document.body,
    context: new Map([["$$_urql", createMockClient().client]]),
  });
  flushSync();
  const add = [...document.querySelectorAll("button")].find(
    (button) => button.textContent?.trim() === "Add",
  );
  add!.click();
  flushSync();
  const groups = [...document.querySelectorAll('[data-slot="command-group"]')];
  const other = groups.filter((group) => group.textContent?.includes("Other devices"));
  expect(other).toHaveLength(1);
  expect(
    [...other[0].querySelectorAll('[role="option"]')].map((item) => item.textContent?.trim()),
  ).toEqual(["hub", "vacuum"]);
});
