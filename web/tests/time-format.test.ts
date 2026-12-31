import { beforeEach, describe, it, expect } from "bun:test";
import {
  formatFutureRelative,
  formatRelative,
  formatTime,
  formatTimestamp,
  parseSince,
} from "$lib/time-format";
import { setLanguage } from "$lib/i18n/locale.svelte";

const sample = new Date(2026, 4, 2, 14, 32, 9); // 2026-05-02 14:32:09 local
const morning = new Date(2026, 4, 2, 9, 7, 4); // 09:07:04 local
const midnight = new Date(2026, 4, 2, 0, 0, 0); // 00:00:00 local
const noon = new Date(2026, 4, 2, 12, 0, 0); // 12:00:00 local

describe("formatTime", () => {
  beforeEach(() => setLanguage("en"));

  it("renders zero-padded 24h clock", () => {
    expect(formatTime(sample, "24h")).toBe("14:32:09");
    expect(formatTime(morning, "24h")).toBe("09:07:04");
  });

  it("renders 12h clock with AM/PM", () => {
    expect(formatTime(sample, "12h")).toBe("02:32:09 PM");
    expect(formatTime(morning, "12h")).toBe("09:07:04 AM");
    expect(formatTime(midnight, "12h")).toBe("12:00:00 AM");
    expect(formatTime(noon, "12h")).toBe("12:00:00 PM");
  });
});

describe("formatTimestamp", () => {
  beforeEach(() => setLanguage("en"));

  it("uses the same time zone for the date and clock on either side of midnight", () => {
    const date = new Date("2026-12-31T23:05:04Z");
    expect(formatTimestamp(date, "24h", "Europe/Stockholm")).toBe("2027-01-01 00:05:04");
    setLanguage("ru");
    expect(formatTimestamp(date, "24h", "America/New_York")).toBe("2026-12-31 18:05:04");
  });

  it("renders YYYY-MM-DD HH:mm:ss in 24h mode", () => {
    expect(formatTimestamp(sample, "24h")).toBe("2026-05-02 14:32:09");
  });

  it("renders YYYY-MM-DD hh:mm:ss AM/PM in 12h mode", () => {
    expect(formatTimestamp(sample, "12h")).toBe("2026-05-02 02:32:09 PM");
  });
});

describe("formatRelative", () => {
  beforeEach(() => setLanguage("en"));

  it('returns "Just now" within a minute', () => {
    const now = new Date(2026, 4, 2, 14, 32, 30);
    const past = new Date(2026, 4, 2, 14, 32, 0);
    expect(formatRelative(past, now, "24h")).toBe("Just now");
  });

  it("uses locale-aware relative minutes inside the hour", () => {
    const now = new Date(2026, 4, 2, 14, 45, 0);
    const past = new Date(2026, 4, 2, 14, 33, 0);
    expect(formatRelative(past, now, "24h")).toBe(
      new Intl.RelativeTimeFormat("en", { numeric: "always", style: "short" }).format(
        -12,
        "minute",
      ),
    );
  });

  it("uses locale-aware relative hours inside the day", () => {
    const now = new Date(2026, 4, 2, 14, 0, 0);
    const past = new Date(2026, 4, 2, 11, 0, 0);
    expect(formatRelative(past, now, "24h")).toBe(
      new Intl.RelativeTimeFormat("en", { numeric: "always", style: "short" }).format(-3, "hour"),
    );
  });

  it("changes relative-time grammar with the active locale", () => {
    setLanguage("sv");
    const now = new Date(2026, 4, 2, 14, 45, 0);
    const past = new Date(2026, 4, 2, 14, 33, 0);
    expect(formatRelative(past, now, "24h")).toBe("för 12 min sedan");
  });

  it("falls through to formatTime past a day", () => {
    const now = new Date(2026, 4, 4, 14, 32, 9);
    expect(formatRelative(sample, now, "24h")).toBe("14:32:09");
    expect(formatRelative(sample, now, "12h")).toBe("02:32:09 PM");
  });

  it("uses full Swedish time units when requested and keeps the compact default", () => {
    setLanguage("sv");
    const now = new Date(2026, 4, 2, 14, 0, 0);
    const oneHourAgo = new Date(2026, 4, 2, 13, 0, 0);
    const threeHoursAgo = new Date(2026, 4, 2, 11, 0, 0);
    expect(formatRelative(oneHourAgo, now, "24h", "long")).toBe("för 1 timme sedan");
    expect(formatRelative(threeHoursAgo, now, "24h", "long")).toBe("för 3 timmar sedan");
    expect(formatRelative(threeHoursAgo, now, "24h")).toBe("för 3 tim sedan");
  });
});

describe("formatFutureRelative", () => {
  beforeEach(() => setLanguage("en"));

  it("rounds a duration to the nearest hour", () => {
    const now = new Date(2026, 4, 2, 14, 0, 0);
    expect(formatFutureRelative(new Date(now.getTime() + 4 * 3_600_000 + 9_000), now)).toBe(
      "in 4 hours",
    );
    expect(formatFutureRelative(new Date(now.getTime() + 4.6 * 3_600_000), now)).toBe("in 5 hours");
  });

  it("uses locale-aware future-time grammar", () => {
    setLanguage("sv");
    const now = new Date(2026, 4, 2, 14, 0, 0);
    expect(formatFutureRelative(new Date(now.getTime() + 4 * 3_600_000), now)).toBe(
      new Intl.RelativeTimeFormat("sv-SE", { numeric: "always", style: "long" }).format(4, "hour"),
    );
  });
});

describe("parseSince", () => {
  it("parses common units", () => {
    const now = Date.now();
    const ten = parseSince("10s")!.getTime();
    expect(now - ten).toBeGreaterThanOrEqual(9000);
    expect(now - ten).toBeLessThanOrEqual(11000);
    expect(parseSince("garbage")).toBeNull();
  });
});

it("keeps chat ages relative across minutes, hours and days in each locale", () => {
  const now = new Date("2026-10-18T12:00:00Z");
  setLanguage("en");
  expect(formatRelative(new Date(now.getTime() - 60_000), now, "relative")).toBe("1 min. ago");
  expect(formatRelative(new Date(now.getTime() - 5 * 86_400_000), now, "relative")).toBe(
    "5 days ago",
  );
  setLanguage("sv");
  expect(
    formatRelative(new Date(now.getTime() - 5 * 86_400_000), now, "relative").replace(/\s/g, " "),
  ).toBe("för 5 d sedan");
  setLanguage("ru");
  expect(formatRelative(new Date(now.getTime() - 5 * 86_400_000), now, "relative")).toBe(
    new Intl.RelativeTimeFormat("ru", { numeric: "always", style: "short" }).format(-5, "day"),
  );
});
