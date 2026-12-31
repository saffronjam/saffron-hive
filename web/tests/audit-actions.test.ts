import { beforeEach, describe, expect, it } from "bun:test";
import {
  auditChanges,
  auditProperty,
  auditValue,
  cleaningAuditTarget,
  auditActionLabel,
  auditActorSourceLabel,
  type AuditActionRecord,
} from "$lib/audit";
import { setLanguage } from "$lib/i18n/locale.svelte";

const event = (action: string, entityType: string, operation = ""): AuditActionRecord => ({
  action,
  entityType,
  operation,
});

describe("audit action descriptions", () => {
  beforeEach(() => setLanguage("en"));

  it("distinguishes vacuum map edits, room links and cleaning plans", () => {
    expect(
      auditActionLabel(event("updated", "cleaning_calibrations", "updateCleaningCalibration")),
    ).toBe("Updated vacuum map alignment");
    expect(
      auditActionLabel(event("created", "cleaning_room_links", "updateCleaningRoomLinks")),
    ).toBe("Updated vacuum room links");
    expect(auditActionLabel(event("succeeded", "operation", "prepareCleaning"))).toBe(
      "Prepared cleaning plan",
    );
  });

  it("names the object of native changes without needing an entity name", () => {
    expect(auditActionLabel(event("created", "alarms"))).toBe("Created alarm");
    expect(auditActionLabel(event("deleted", "devices"))).toBe("Deleted device");
    expect(auditActionLabel(event("updated", "automation_nodes"))).toBe("Updated automation node");
    expect(auditActionLabel(event("created", "group_members"))).toBe("Added group member");
    expect(auditActionLabel(event("deleted", "room_members"))).toBe("Removed room member");
  });

  it("describes the operation instead of copying its success or failure into Action", () => {
    expect(auditActionLabel(event("succeeded", "operation", "syncDevice"))).toBe("Synced device");
    expect(auditActionLabel(event("failed", "operation", "syncDevice"))).toBe("Synced device");
    expect(auditActionLabel(event("succeeded", "operation", "login"))).toBe("Requested sign-in");
    expect(auditActionLabel(event("succeeded", "operation", "finishPasskeyRegistration"))).toBe(
      "Added passkey",
    );
    expect(auditActionLabel(event("succeeded", "operation", "scanZigbee2MqttNetwork"))).toBe(
      "Requested network scan",
    );
  });

  it("uses the edited aggregate and plural objects for batch operations", () => {
    expect(auditActionLabel(event("created", "group_members", "updateGroup"))).toBe(
      "Updated group",
    );
    expect(auditActionLabel(event("deleted", "devices", "batchDeleteDevices"))).toBe(
      "Deleted devices",
    );
    expect(auditActionLabel(event("created", "room_members", "batchAddRoomMembers"))).toBe(
      "Added room members",
    );
    expect(auditActionLabel(event("updated", "users", "updateCurrentUser"))).toBe(
      "Updated profile",
    );
  });

  it("handles irregular verbs and command delivery", () => {
    expect(auditActionLabel(event("succeeded", "operation", "runDeviceCommand"))).toBe(
      "Ran device command",
    );
    expect(auditActionLabel(event("succeeded", "operation", "applyScene"))).toBe("Applied scene");
    expect(auditActionLabel(event("succeeded", "operation", "forceLogoutAllSessions"))).toBe(
      "Ended sessions",
    );
    expect(auditActionLabel(event("command.dispatched", "delivery"))).toBe("Sent device command");
    expect(auditActionLabel(event("confirmed", "device_state"))).toBe("Changed device state");
  });

  it.each([
    ["sv", "Uppdaterade enheten", "Raderade enheten"],
    ["ru", "Обновили устройство", "Удалили устройство"],
  ] as const)("keeps verb and noun grammatical in %s", (language, updated, deleted) => {
    setLanguage(language);
    expect(auditActionLabel(event("updated", "devices", "updateDevice"))).toBe(updated);
    expect(auditActionLabel(event("deleted", "devices"))).toBe(deleted);
  });

  it("uses a complete description for an unidentified operation", () => {
    expect(auditActionLabel(event("succeeded", "operation", "unknownMutation"))).toBe(
      "Completed operation",
    );
    expect(auditActionLabel(event("failed", "operation", "constructor"))).toBe(
      "Attempted operation",
    );
    expect(auditActionLabel(event("constructor", "__proto__", "toString"))).toBe(
      "Attempted operation",
    );
  });

  it("suppresses duplicate actor subtitles while retaining useful source context", () => {
    expect(auditActorSourceLabel({ actorName: "System", source: "system" })).toBe("");
    expect(auditActorSourceLabel({ actorName: "Emil", source: "human" })).toBe("");
    expect(auditActorSourceLabel({ actorName: "zigbee2mqtt", source: "integration" })).toBe(
      "Integration",
    );
    expect(auditActorSourceLabel({ actorName: "Emil", source: "assistant" })).toBe("Assistant");
  });
});

describe("audit drawer", () => {
  beforeEach(() => setLanguage("en"));

  it("shows a rename and a light override without counting identical rewrites or temporary target positions", () => {
    const sceneId = "scene";
    const light = (deviceId: string, adding: boolean) => {
      const row = { sceneId, deviceId, brightness: 254 };
      return {
        entityType: "scene_light_overrides",
        entityId: sceneId + ":" + deviceId,
        entityName: "Cleaning",
        before: adding ? "null" : JSON.stringify(row),
        after: adding ? JSON.stringify(row) : "null",
        changes: Object.entries(row).map(([path, value]) => ({
          path,
          before: adding ? "null" : JSON.stringify(value),
          after: adding ? JSON.stringify(value) : "null",
        })),
      };
    };
    const position = (before: string, after: string) => ({
      entityType: "scene_targets",
      entityId: "target",
      entityName: "Cleaning",
      before: "{}",
      after: "{}",
      changes: [{ path: "position", before, after }],
    });
    const changes = auditChanges(
      [
        light("lifx:strip", true),
        light("lamp", true),
        light("lamp", false),
        position("1000000000", "0"),
        position("0", "1000000000"),
        {
          entityType: "scenes",
          entityId: sceneId,
          entityName: "Cleaning",
          before: '{"name":"Bright"}',
          after: '{"name":"Cleaning"}',
          changes: [{ path: "name", before: '"Bright"', after: '"Cleaning"' }],
        },
      ],
      (id) => (id === "lifx:strip" ? "Studio strip" : undefined),
      () => undefined,
    );
    expect(changes).toEqual([
      { path: "name", before: '"Bright"', after: '"Cleaning"' },
      { path: "brightness", before: "null", after: "254", subject: "Studio strip" },
    ]);
    expect(auditValue("name", changes[0].before)).toBe("Bright");
    expect(auditValue("brightness", changes[1].before)).toBe("—");
    expect(auditProperty("onState")).toBe("Power");
    expect(auditValue("onState", "0")).toBe("Off");
  });

  it("preserves removed room links and identifies the vacuum from snapshots or the cleaning request", () => {
    const target = { deviceId: "robot", mapId: "2" };
    const row = {
      entityType: "cleaning_room_links",
      entityId: "robot:2:room:1",
      entityName: "robot:2:room:1",
      operation: "updateCleaningRoomLinks",
      proposed: "{}",
      before: JSON.stringify({ ...target, roomId: "room", areaId: "1" }),
      after: "null",
      changes: [{ path: "areaId", before: '"1"', after: "null" }],
    };
    expect(cleaningAuditTarget(row)).toMatchObject(target);
    expect(
      auditChanges(
        [row],
        () => undefined,
        () => "Kitchen",
      ),
    ).toEqual([{ path: "areaId", subject: "Kitchen", before: '"1"', after: "null" }]);
    expect(
      cleaningAuditTarget({
        ...row,
        entityType: "operation",
        operation: "prepareCleaning",
        proposed: JSON.stringify({ request: { input: target } }),
      }),
    ).toEqual(target);
  });
});
