import { afterEach, describe, it, expect } from "bun:test";
import {
  automationNodeCounts,
  compareDevicesByName,
  compareDevicesByNewThenName,
  filterDevices,
  deviceTypeFilterOptions,
  groupMemberBreakdown,
  sceneRoomLabel,
  sceneTargetBreakdown,
} from "$lib/list-helpers";
import type { Device } from "$lib/stores/devices";
import { setLanguage } from "$lib/i18n/locale.svelte";
import { localizedNamesStore } from "$lib/stores/localized-names.svelte";

function device(id: string, name: string): Device {
  return {
    revision: 1,
    id,
    name,
    friendlyName: "",
    seen: true,
    source: "zigbee2mqtt",
    type: "light",
    roles: { controlledLoad: null, contact: null },
    capabilities: [],
    attributes: [],
    available: true,
    disabled: false,
    deleted: false,
    lastSeen: "",
    state: null,
  };
}

describe("compareDevicesByName", () => {
  it("sorts by name alphabetically", () => {
    const input = [device("3", "Charlie"), device("1", "Alpha"), device("2", "Bravo")];
    input.sort(compareDevicesByName);
    expect(input.map((d) => d.name)).toEqual(["Alpha", "Bravo", "Charlie"]);
  });

  it("is case-insensitive", () => {
    const input = [device("1", "beta"), device("2", "Alpha")];
    input.sort(compareDevicesByName);
    expect(input.map((d) => d.name)).toEqual(["Alpha", "beta"]);
  });

  it("tiebreaks on id when names are equal", () => {
    const input = [device("b", "Same"), device("a", "Same")];
    input.sort(compareDevicesByName);
    expect(input.map((d) => d.id)).toEqual(["a", "b"]);
  });

  it("is stable across repeated sorts", () => {
    const input = [device("2", "X"), device("1", "X"), device("3", "A")];
    input.sort(compareDevicesByName);
    const first = input.map((d) => d.id);
    input.sort(compareDevicesByName);
    expect(input.map((d) => d.id)).toEqual(first);
  });
});

describe("filterDevices", () => {
  const visible = device("visible", "Visible Lamp");
  const disabled = { ...device("disabled", "Disabled Lamp"), disabled: true };
  const deleted = {
    ...device("deleted", "Deleted Lamp"),
    disabled: true,
    deleted: true,
  };
  const devices = [visible, disabled, deleted];

  it("hides deleted devices by default", () => {
    expect(filterDevices(devices, { chips: [], freeText: "" }).map((d) => d.id)).toEqual([
      "visible",
      "disabled",
    ]);
  });

  it("supports deleted yes, no, and both", () => {
    expect(
      filterDevices(devices, {
        chips: [{ keyword: "deleted", value: "yes" }],
        freeText: "",
      }).map((d) => d.id),
    ).toEqual(["deleted"]);
    expect(
      filterDevices(devices, {
        chips: [{ keyword: "deleted", value: "no" }],
        freeText: "",
      }).map((d) => d.id),
    ).toEqual(["visible", "disabled"]);
    expect(
      filterDevices(devices, {
        chips: [
          { keyword: "deleted", value: "yes" },
          { keyword: "deleted", value: "no" },
        ],
        freeText: "",
      }).map((d) => d.id),
    ).toEqual(["visible", "disabled", "deleted"]);
  });

  it("treats a deleted device as disabled for the enabled filter", () => {
    expect(
      filterDevices(devices, {
        chips: [
          { keyword: "deleted", value: "yes" },
          { keyword: "enabled", value: "no" },
        ],
        freeText: "",
      }).map((d) => d.id),
    ).toEqual(["deleted"]);
  });
});

describe("automationNodeCounts", () => {
  it("returns zeros for empty input", () => {
    expect(automationNodeCounts([])).toEqual({ trigger: 0, operator: 0, action: 0 });
  });

  it("counts each node type", () => {
    const nodes = [
      { type: "trigger" },
      { type: "trigger" },
      { type: "operator" },
      { type: "action" },
      { type: "action" },
      { type: "action" },
    ];
    expect(automationNodeCounts(nodes)).toEqual({ trigger: 2, operator: 1, action: 3 });
  });

  it("ignores unknown node types", () => {
    const nodes = [{ type: "trigger" }, { type: "condition" }, { type: "unknown" }];
    expect(automationNodeCounts(nodes)).toEqual({ trigger: 1, operator: 0, action: 0 });
  });
});

describe("groupMemberBreakdown", () => {
  it("returns empty string for empty input", () => {
    expect(groupMemberBreakdown([])).toBe("");
  });

  it("pluralizes based on count", () => {
    expect(groupMemberBreakdown([{ memberType: "device" }])).toBe("1 device");
    expect(groupMemberBreakdown([{ memberType: "device" }, { memberType: "device" }])).toBe(
      "2 devices",
    );
  });

  it("combines device/group/room with commas, omitting zero categories", () => {
    const members = [
      { memberType: "device" },
      { memberType: "device" },
      { memberType: "group" },
      { memberType: "room" },
      { memberType: "room" },
      { memberType: "room" },
    ];
    expect(groupMemberBreakdown(members)).toBe("2 devices, 1 group, 3 rooms");
  });

  it("ignores unknown member types", () => {
    expect(groupMemberBreakdown([{ memberType: "device" }, { memberType: "alien" }])).toBe(
      "1 device",
    );
  });
});

describe("sceneTargetBreakdown", () => {
  it("returns 'No targets' for empty input", () => {
    expect(sceneTargetBreakdown([])).toBe("No targets");
  });

  it("pluralizes and joins", () => {
    expect(sceneTargetBreakdown([{ targetType: "device" }])).toBe("1 device");
    expect(
      sceneTargetBreakdown([
        { targetType: "device" },
        { targetType: "device" },
        { targetType: "group" },
      ]),
    ).toBe("2 devices, 1 group");
  });

  it("ignores unknown target types", () => {
    expect(sceneTargetBreakdown([{ targetType: "device" }, { targetType: "scene" }])).toBe(
      "1 device",
    );
  });
});

describe("sceneRoomLabel", () => {
  afterEach(() => {
    setLanguage("en");
    localizedNamesStore.clear();
  });

  it("returns an empty string for no rooms so the caller can omit the segment", () => {
    expect(sceneRoomLabel([])).toBe("");
  });

  it("names a single room", () => {
    expect(sceneRoomLabel([{ id: "living", name: "Living room" }])).toBe("Living room");
  });

  it("follows room-name translation settings while preserving the source name", () => {
    const room = { id: "living", name: "Living room" };
    setLanguage("sv");
    expect(sceneRoomLabel([room])).toBe("Living room");
    localizedNamesStore.setTranslateStandardRoomNames(true);
    expect(sceneRoomLabel([room])).toBe("Vardagsrum");
    expect(sceneRoomLabel([{ id: "custom", name: "Alice's corner" }])).toBe("Alice's corner");
    setLanguage("ru");
    expect(sceneRoomLabel([room])).toBe("Зал");
    expect(room.name).toBe("Living room");
    localizedNamesStore.setTranslateStandardRoomNames(false);
    expect(sceneRoomLabel([room])).toBe("Living room");
  });

  // Listing every room overflows a card subtitle, so several collapse to one word.
  it("collapses several rooms to Multi-room", () => {
    expect(
      sceneRoomLabel([
        { id: "bedroom", name: "Bedroom" },
        { id: "kitchen", name: "Kitchen" },
      ]),
    ).toBe("Multi-room");
    expect(
      sceneRoomLabel([
        { id: "bedroom", name: "Bedroom" },
        { id: "kitchen", name: "Kitchen" },
        { id: "hall", name: "Hall" },
      ]),
    ).toBe("Multi-room");
  });
});

describe("compareDevicesByNewThenName", () => {
  it("puts newly discovered devices first", () => {
    const input = [device("b", "Bravo"), device("a", "Alpha"), device("z", "Zulu")];
    input.sort(compareDevicesByNewThenName(new Set(["z"])));
    expect(input.map((d) => d.id)).toEqual(["z", "a", "b"]);
  });

  it("orders several new devices among themselves by name", () => {
    const input = [device("c", "Charlie"), device("a", "Alpha"), device("b", "Bravo")];
    input.sort(compareDevicesByNewThenName(new Set(["c", "b"])));
    expect(input.map((d) => d.id)).toEqual(["b", "c", "a"]);
  });

  it("falls back to name ordering when nothing is new", () => {
    const input = [device("b", "Bravo"), device("a", "Alpha")];
    const byName = [...input].sort(compareDevicesByName);
    input.sort(compareDevicesByNewThenName(new Set()));
    expect(input).toEqual(byName);
  });
});

describe("deviceTypeFilterOptions", () => {
  it("uses present types, deduplicates them, and preserves unfamiliar integration types", () => {
    const options = deviceTypeFilterOptions([
      { type: "vacuum" },
      { type: "plug" },
      { type: "vacuum" },
      { type: "button" },
      { type: "future_device" },
    ]);
    expect(options).toHaveLength(4);
    expect(options).toContainEqual({ value: "vacuum", label: "Vacuum" });
    expect(options).toContainEqual({ value: "plug", label: "Plug" });
    expect(options).toContainEqual({ value: "button", label: "Button" });
    expect(options).toContainEqual({ value: "future_device", label: "future_device" });
    expect(deviceTypeFilterOptions([])).toEqual([]);
  });
  it("filters by the actual selected type and includes a newly added type", () => {
    const devices = [{ ...device("vacuum", "Robot"), type: "vacuum" }, device("light", "Light")];
    const option = deviceTypeFilterOptions(devices).find((option) => option.value === "vacuum")!;
    expect(
      filterDevices(devices, {
        freeText: "",
        chips: [{ keyword: "type", value: option.value }],
      }).map((device) => device.id),
    ).toEqual(["vacuum"]);
    expect(
      deviceTypeFilterOptions([...devices, { ...device("new", "New"), type: "speaker" }]),
    ).toContainEqual({ value: "speaker", label: "Speaker" });
  });
});
