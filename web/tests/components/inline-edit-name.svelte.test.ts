import { afterEach, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import InlineEditName from "$lib/components/inline-edit-name.svelte";
import { createMockClient } from "../helpers/mock-client";

const errorToast = vi.hoisted(() => vi.fn());
vi.mock("svelte-sonner", () => ({ toast: { error: errorToast } }));
let component: ReturnType<typeof mount> | undefined;
let host: HTMLDivElement | undefined;
afterEach(async () => {
  if (component) await unmount(component);
  host?.remove();
  errorToast.mockClear();
});

it("restores the confirmed name after a rejected save and submits Enter once", async () => {
  const { client } = createMockClient();
  host = document.createElement("div");
  document.body.append(host);
  let reject: (reason: Error) => void = () => {};
  const save = vi.fn(
    () =>
      new Promise<void>((_, fail) => {
        reject = fail;
      }),
  );
  component = mount(InlineEditName, {
    target: host,
    context: new Map([["$$_urql", client]]),
    props: { name: "Confirmed", onsave: save },
  });
  flushSync();
  host.firstElementChild!.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
  flushSync();
  const input = host.querySelector("input")!;
  input.value = "Local edit";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  input.dispatchEvent(new Event("blur"));
  flushSync();
  expect(save).toHaveBeenCalledExactlyOnceWith("Local edit");
  expect(host.querySelector("h3")?.textContent).toBe("Local edit");
  reject(new Error("revision conflict"));
  await vi.waitFor(() => {
    expect(host!.querySelector("h3")?.textContent).toBe("Confirmed");
    expect(errorToast).toHaveBeenCalledOnce();
  });
});

it("keeps linked names out of double-click editing and restores link focus after cancel", async () => {
  const { client } = createMockClient();
  host = document.createElement("div");
  document.body.append(host);
  const save = vi.fn();
  const editor = mount(InlineEditName, {
    target: host,
    context: new Map([["$$_urql", client]]),
    props: { name: "Kitchen", href: "/rooms?edit=kitchen", onsave: save },
  });
  component = editor;
  flushSync();
  host.firstElementChild!.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
  flushSync();
  expect(host.querySelector("input")).toBeNull();

  editor.startEditing();
  flushSync();
  const input = host.querySelector("input")!;
  input.focus();
  input.value = "Draft";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  flushSync();
  await vi.waitFor(() => expect(document.activeElement).toBe(host!.querySelector("a")));
  expect(save).not.toHaveBeenCalled();
});

it("edits a linked device in place and clears the name override on blur", async () => {
  const { client } = createMockClient();
  host = document.createElement("div");
  document.body.append(host);
  const save = vi.fn();
  component = mount(InlineEditName, {
    target: host,
    context: new Map([["$$_urql", client]]),
    props: {
      name: "Study",
      href: "/devices/light-1",
      showRenameButton: true,
      resetName: "Desk lamp",
      onsave: save,
    },
  });
  flushSync();
  host.querySelector("button")!.click();
  flushSync();
  const input = host.querySelector("input")!;
  expect(input.value).toBe("Study");
  input.value = " ";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("blur"));
  flushSync();
  expect(save).toHaveBeenCalledExactlyOnceWith("");
  expect(host.querySelector("input")).toBeNull();
  expect(host.querySelector("a")?.getAttribute("href")).toBe("/devices/light-1");
});
