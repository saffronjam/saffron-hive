import { afterEach, expect, it, vi } from "bun:test";
import { flushSync, mount, unmount } from "svelte";
import PatternEditor from "$lib/components/pattern-editor.svelte";
import { defaultPattern } from "$lib/pattern";

vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

let instance: ReturnType<typeof mount>;
const host = document.createElement("div");
afterEach(async () => {
  await unmount(instance);
  host.remove();
});

function openEditor() {
  const props = $state({ pattern: defaultPattern(), count: 6, animated: false });
  document.body.append(host);
  instance = mount(PatternEditor, { target: host, props });
  flushSync();
}

function control(label: string) {
  const element =
    host.querySelector<HTMLElement>(`[aria-label="${label}"]`) ??
    Array.from(host.querySelectorAll("button")).find(
      (button) => button.textContent.trim() === label,
    );
  if (!element) throw new Error(`Missing control ${label}`);
  return element;
}

function click(label: string) {
  control(label).click();
  flushSync();
}

it("edits one gradient stop at a time and keeps it between its neighbors", () => {
  openEditor();
  const second = control("Stop 2");
  second.focus();
  flushSync();
  expect(host.textContent).toContain("Stop 2 of 4");
  expect(control("Color").textContent).toContain("#FFAB26");
  second.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
  flushSync();
  expect(second.getAttribute("aria-valuenow")).toBe(
    control("Stop 3").getAttribute("aria-valuenow"),
  );
  click("Undo");
  expect(second.getAttribute("aria-valuenow")).toBe("33.3");
  click("Redo");
  expect(second.getAttribute("aria-valuenow")).toBe("66.7");
  click("Add stop");
  expect(control("Stop 5").getAttribute("role")).toBe("slider");
  click("Remove stop");
  expect(host.querySelector('[aria-label="Stop 5"]')).toBeNull();
});

it("selects a range of zones and keeps selection separate from color edits", () => {
  openEditor();
  click("Zone 2");
  control("Zone 4").dispatchEvent(new MouseEvent("click", { shiftKey: true, bubbles: true }));
  flushSync();
  expect(host.textContent).toContain("Zones 2–4");
  expect(host.querySelectorAll('button[aria-pressed="true"][aria-label^="Zone "]')).toHaveLength(3);
  expect(control("Undo").hasAttribute("disabled")).toBe(true);
  click("Select all");
  expect(host.textContent).toContain("Zones 1–6");
  click("Gradient");
  expect(host.textContent).toContain("Stop 1 of 4");
});
