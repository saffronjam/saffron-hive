import { expect, it } from "bun:test";
import { mount, tick, unmount } from "svelte";
import HiveSearchField from "$lib/components/hive-search-field.svelte";

it("moves a pasted filter keyword into a chip and leaves its value empty", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const component = mount(HiveSearchField, {
    target: host,
    props: { chipConfigs: [{ keyword: "hive", label: "Hive", options: () => [] }] },
  });
  try {
    const input = host.querySelector("input")!;
    input.value = "hive:";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await tick();
    expect(host.textContent).toContain("Hive:");
    expect(input.value).toBe("");
  } finally {
    await unmount(component);
    host.remove();
  }
});
