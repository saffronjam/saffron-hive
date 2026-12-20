import { describe, it, expect } from "bun:test";
import {
  DoorOpen,
  Lightbulb,
  Magnet,
  MousePointerClick,
  Package,
  PanelTopOpen,
  Plug,
  Thermometer,
} from "@lucide/svelte";
import { ContactRole } from "$lib/gql/graphql";
import { cn, contactIcon, deviceIcon, groupDisplayName } from "$lib/utils";

describe("groupDisplayName", () => {
  it("resolves the override, integration name, and id in order", () => {
    expect(groupDisplayName({ id: "g", name: "Upstairs", friendlyName: "Hall" })).toBe("Upstairs");
    expect(groupDisplayName({ id: "g", name: null, friendlyName: "Hall" })).toBe("Hall");
    expect(groupDisplayName({ id: "g", name: null, friendlyName: "" })).toBe("g");
  });
});

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("handles conditional classes via clsx", () => {
    const condition = false;
    expect(cn("base", condition && "hidden", "visible")).toBe("base visible");
  });

  it("deduplicates conflicting tailwind classes", () => {
    expect(cn("p-4", "p-2")).toBe("p-2");
  });

  it("handles conflicting tailwind color classes", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });

  it("handles undefined and null", () => {
    expect(cn("foo", undefined, null, "bar")).toBe("foo bar");
  });

  it("merges array inputs", () => {
    expect(cn(["foo", "bar"], "baz")).toBe("foo bar baz");
  });
});

describe("deviceIcon", () => {
  it("returns Lightbulb for light", () => {
    expect(deviceIcon("light")).toBe(Lightbulb);
  });

  it("returns Thermometer for sensor", () => {
    expect(deviceIcon("sensor")).toBe(Thermometer);
  });

  it("uses the contact role before the broad device type", () => {
    expect(deviceIcon("sensor", ContactRole.General)).toBe(Magnet);
    expect(deviceIcon("sensor", ContactRole.Door)).toBe(DoorOpen);
    expect(deviceIcon("sensor", ContactRole.Window)).toBe(PanelTopOpen);
  });

  it("returns MousePointerClick for button", () => {
    expect(deviceIcon("button")).toBe(MousePointerClick);
  });

  it("returns Plug for plug", () => {
    expect(deviceIcon("plug")).toBe(Plug);
  });

  it("falls back to Package for unknown types", () => {
    expect(deviceIcon("unknown")).toBe(Package);
    expect(deviceIcon("switch")).toBe(Package);
    expect(deviceIcon("")).toBe(Package);
  });
});

describe("contactIcon", () => {
  it("defaults to a generic magnetic contact", () => {
    expect(contactIcon()).toBe(Magnet);
    expect(contactIcon(ContactRole.General)).toBe(Magnet);
  });

  it("maps structural contact roles to their icons", () => {
    expect(contactIcon(ContactRole.Door)).toBe(DoorOpen);
    expect(contactIcon(ContactRole.Window)).toBe(PanelTopOpen);
  });
});
