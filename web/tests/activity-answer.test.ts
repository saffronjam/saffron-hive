import { describe, expect, it } from "bun:test";
import { ActivityComparison, type ActivityReportQuery } from "$lib/gql/graphql";
import { activityAnswer } from "$lib/i18n/activity";

import { formatTimestamp } from "$lib/time-format";

const dates = (date: Date) => formatTimestamp(date, "24h", "Europe/Stockholm");
const latest = {
  id: "latest",
  deviceId: "strip",
  name: "Studio strip",
  start: "2026-12-30T09:35:47Z",
  values: [{ field: "on", value: "true" }],
  carried: false,
  ongoing: true,
};
const report: ActivityReportQuery["activityReport"] = {
  answer: "",
  href: "/activity",
  since: "2026-12-24T00:00:00Z",
  until: "2026-12-31T00:00:00Z",
  count: 2,
  transitions: 2,
  matchingDevices: 1,
  activeAtEnd: 1,
  durationSeconds: 86400,
  incomplete: true,
  items: [latest, { ...latest, id: "earlier", start: "2026-12-29T17:33:35Z", ongoing: false }],
};
const turnedOn = { field: "on", comparison: ActivityComparison.Enter, values: ["true"] };

describe("Activity answers", () => {
  it("reports the most recent matching change in the home's time zone", () => {
    expect(activityAnswer(report, [turnedOn], false, dates)).toBe(
      "Studio strip last turned on 2026-12-30 10:35:47.",
    );
  });

  it("does not claim a switch-on time for a state carried into the period", () => {
    const active = { ...report, count: 1, items: [{ ...latest, carried: true }], transitions: 0 };
    const condition = { ...turnedOn, comparison: ActivityComparison.Eq };
    expect(activityAnswer(active, [condition], false, dates)).toBe(
      "24 hr across 1 matching period.",
    );
  });

  it("lets matching lights speak for themselves across pages", () => {
    const condition = { ...turnedOn, comparison: ActivityComparison.Eq };
    const many = { ...report, count: 15, matchingDevices: 8, activeAtEnd: 3, next: "cursor" };
    expect(activityAnswer(many, [condition], false, dates, true)).toBe("");
    expect(activityAnswer(many, [condition], false, dates)).toBe("");
  });

  it("does not infer an event when no change is recorded", () => {
    expect(activityAnswer({ ...report, items: [], count: 0 }, [turnedOn], false, dates)).toBe(
      "No matches in the available history.",
    );
    expect(
      activityAnswer(
        { ...report, incomplete: false, items: [], count: 0 },
        [turnedOn],
        false,
        dates,
      ),
    ).toBe("No matches recorded in this period.");
  });
});
