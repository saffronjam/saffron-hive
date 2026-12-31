import { afterEach, expect, it, vi } from "bun:test";
import { mount, tick, unmount } from "svelte";
import Image from "$lib/components/assistant/image.svelte";
import { auth } from "$lib/stores/auth.svelte";

afterEach(() => {
  auth.clearToken();
  vi.restoreAllMocks();
});

it("keeps a displayed attachment through session refreshes and loads a replacement with fresh credentials", async () => {
  auth.setToken("initial");
  const fetchImage = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response("first"))
    .mockResolvedValueOnce(new Response("second"));
  const create = vi
    .spyOn(URL, "createObjectURL")
    .mockReturnValueOnce("blob:first")
    .mockReturnValueOnce("blob:second");
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  const target = document.createElement("div");
  const props = $state({ id: "first", name: "photo.png" });
  const image = mount(Image, { target, props });
  try {
    await vi.waitFor(() =>
      expect(target.querySelector("img")?.getAttribute("src")).toBe("blob:first"),
    );
    const displayed = target.querySelector("img");
    auth.setToken("refreshed");
    await tick();
    expect(fetchImage).toHaveBeenCalledOnce();
    expect(target.querySelector("img")).toBe(displayed);
    expect(revoke).not.toHaveBeenCalled();

    props.id = "second";
    await vi.waitFor(() =>
      expect(target.querySelector("img")?.getAttribute("src")).toBe("blob:second"),
    );
    expect(fetchImage).toHaveBeenCalledTimes(2);
    expect(new Headers(fetchImage.mock.calls[1][1]?.headers).get("Authorization")).toBe(
      "Bearer refreshed",
    );
    expect(create).toHaveBeenCalledTimes(2);
    expect(revoke).toHaveBeenCalledWith("blob:first");
  } finally {
    await unmount(image);
  }
  expect(revoke).toHaveBeenCalledWith("blob:second");
});
