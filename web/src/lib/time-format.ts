import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import { intlLocale } from "$lib/i18n/format";

export type TimeMode = "12h" | "24h";

const days = new Map<string | undefined, Intl.DateTimeFormat>();
const clocks = new Map<string, Intl.DateTimeFormat>();

export function formatDate(date: Date, timeZone?: string): string {
  let formatter = days.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("sv-SE", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone,
    });
    days.set(timeZone, formatter);
  }
  return formatter.format(date);
}

function clockFormatter(mode: TimeMode, timeZone?: string, seconds = true): Intl.DateTimeFormat {
  const key = [locale.intlLocale, mode, timeZone, seconds].join("/");
  let formatter = clocks.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale.intlLocale, {
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      hourCycle: mode === "12h" ? "h12" : "h23",
      timeZone,
    });
    clocks.set(key, formatter);
  }
  return formatter;
}

/**
 * Format a past Date as a short relative string: "just now", "12m ago",
 * "3h ago", falling through to a clock time after a day.
 * The relative mode keeps older dates in days.
 */
export function formatRelative(
  date: Date,
  now: Date,
  mode: TimeMode | "relative",
  style: "short" | "long" = "short",
): string {
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return m.time_just_now({}, locale.messageOptions());
  const formatter = new Intl.RelativeTimeFormat(intlLocale(), {
    numeric: "always",
    style,
  });
  const minutes = Math.floor(seconds / 60);
  if (style === "short" && minutes < 60) {
    return m.time_minutes_ago({ count: minutes }, locale.messageOptions());
  }
  if (minutes < 60) return formatter.format(-minutes, "minute");
  const hours = Math.floor(minutes / 60);
  if (style === "short" && hours < 24) {
    return m.time_hours_ago({ count: hours }, locale.messageOptions());
  }
  if (hours < 24) return formatter.format(-hours, "hour");
  if (mode === "relative") return formatter.format(-Math.floor(hours / 24), "day");
  return formatTime(date, mode);
}

/** Format a future Date in the nearest useful relative unit. */
export function formatFutureRelative(date: Date, now: Date): string {
  const diff = Math.max(0, date.getTime() - now.getTime());
  const formatter = new Intl.RelativeTimeFormat(intlLocale(), {
    numeric: "always",
    style: "long",
  });
  if (diff < 60 * 60 * 1000) {
    return formatter.format(Math.max(1, Math.round(diff / 60_000)), "minute");
  }
  if (diff < 24 * 60 * 60 * 1000) {
    return formatter.format(Math.max(1, Math.round(diff / 3_600_000)), "hour");
  }
  return formatter.format(Math.max(1, Math.round(diff / 86_400_000)), "day");
}

/** Clock time in the user's chosen 12h/24h format, seconds included. */
export function formatTime(date: Date, mode: TimeMode): string {
  return clockFormatter(mode).format(date);
}

/** A calendar date and clock time in the same time zone. */
export function formatTimestamp(date: Date, mode: TimeMode, timeZone?: string): string {
  return `${formatDate(date, timeZone)} ${clockFormatter(mode, timeZone).format(date)}`;
}

export function formatDateRange(from: Date, to: Date, mode: TimeMode, timeZone?: string): string {
  const start = formatDate(from, timeZone);
  const end = formatDate(to, timeZone);
  const clock = clockFormatter(mode, timeZone, false);
  return `${start} ${clock.format(from)} – ${start === end ? "" : end + " "}${clock.format(to)}`;
}

/**
 * Parse a relative duration like "30s", "15m", "2h", "7d" as a Date that far
 * in the past from now. Returns null if the string doesn't match.
 */
export function parseSince(raw: string, now = Date.now()): Date | null {
  const m = raw.match(/^(\d+)([smhd])$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  const unit = m[2];
  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return new Date(now - n * multipliers[unit]);
}
