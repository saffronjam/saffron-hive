import { afterEach, describe, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import HiveSelectAutocomplete from "$lib/components/hive-select-autocomplete.svelte";
import { Dialog } from "$lib/components/ui/dialog/index.js";

let instance: ReturnType<typeof mount> | null = null;
let dialogInstance: ReturnType<typeof mount> | null = null;
let host: HTMLDivElement | null = null;

function itemText(item: unknown): string {
  return typeof item === "string" ? item : "";
}

afterEach(async () => {
  if (instance) await unmount(instance);
  if (dialogInstance) await unmount(dialogInstance);
  host?.remove();
  instance = null;
  dialogInstance = null;
  host = null;
});

describe("HiveSelectAutocomplete", () => {
  it("opens without a highlight and starts keyboard navigation at either end", () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    const onchange = vi.fn();
    instance = mount(HiveSelectAutocomplete, {
      target: host,
      props: {
        items: ["One", "Two", "Three"],
        value: "Two",
        getValue: itemText,
        getLabel: itemText,
        onchange,
      },
    });
    flushSync();
    const input = host.querySelector("input")!;
    const active = () =>
      document.querySelector("[role=option][aria-selected=true]")?.textContent?.trim();
    function press(key: string) {
      input.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
      flushSync();
    }
    input.focus();
    flushSync();
    expect(active()).toBeUndefined();
    press("Enter");
    expect(onchange).not.toHaveBeenCalled();
    press("ArrowDown");
    expect(active()).toBe("One");
    press("ArrowUp");
    expect(active()).toBe("Three");
    press("Escape");
    input.focus();
    flushSync();
    expect(active()).toBeUndefined();
    press("ArrowUp");
    expect(active()).toBe("Three");
    press("Enter");
    expect(onchange).toHaveBeenCalledWith("Three");

    input.focus();
    flushSync();
    input.value = "Tw";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    flushSync();
    expect(active()).toBe("Two");
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    flushSync();
    expect(active()).toBeUndefined();
  });

  it("does not activate on a secondary-button press", () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    instance = mount(HiveSelectAutocomplete, {
      target: host,
      props: {
        items: ["Set state", "Toggle state"],
        getValue: itemText,
        getLabel: itemText,
        onchange: vi.fn(),
      },
    });
    flushSync();

    const input = host.querySelector("input")!;
    input.focus();
    flushSync();
    expect(document.querySelector("[role=listbox]")).not.toBeNull();

    const press = new MouseEvent("mousedown", {
      bubbles: true,
      cancelable: true,
      button: 2,
    });
    input.dispatchEvent(press);
    flushSync();

    expect(press.defaultPrevented).toBe(true);
    expect(document.activeElement).not.toBe(input);
    expect(document.querySelector("[role=listbox]")).toBeNull();
  });

  it("dismisses an open list when a context menu is requested elsewhere", () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    instance = mount(HiveSelectAutocomplete, {
      target: host,
      props: {
        items: ["Set state", "Toggle state"],
        getValue: itemText,
        getLabel: itemText,
        onchange: vi.fn(),
      },
    });
    flushSync();

    const input = host.querySelector("input")!;
    input.focus();
    flushSync();
    expect(document.querySelector("[role=listbox]")).not.toBeNull();

    host.addEventListener("contextmenu", (event) => event.stopPropagation());
    host.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true }));
    flushSync();

    expect(document.activeElement).not.toBe(input);
    expect(document.querySelector("[role=listbox]")).toBeNull();
  });

  it("dismisses when a modal overlay is requested", () => {
    host = document.createElement("div");
    document.body.appendChild(host);
    instance = mount(HiveSelectAutocomplete, {
      target: host,
      props: {
        items: ["Set state", "Toggle state"],
        getValue: itemText,
        getLabel: itemText,
        onchange: vi.fn(),
      },
    });
    flushSync();

    const input = host.querySelector("input")!;
    input.focus();
    flushSync();
    expect(document.querySelector("[role=listbox]")).not.toBeNull();

    dialogInstance = mount(Dialog, { target: host, props: { open: true } });
    flushSync();

    expect(document.querySelector("[role=listbox]")).toBeNull();
  });
});
