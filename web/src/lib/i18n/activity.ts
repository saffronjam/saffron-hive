import type { ActivityCondition, ActivityReportQuery } from "$lib/gql/graphql";
import { formatDateRange } from "$lib/time-format";
import { me } from "$lib/stores/me.svelte";
import { temperatureValue, temperatureUnitLabel } from "$lib/sensor-format";
import { formatNumber, formatPercent, formatShortDuration } from "$lib/i18n/format";

import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import { uniqueFilterOptions } from "$lib/list-helpers";
import { historyFieldLabel, identifierLabel } from "$lib/i18n/vocabulary";

/** Includes supported activity types and any additional types present in the feed. */
export function activityTypeOptions(eventTypes: readonly string[], advanced: boolean) {
  const options = locale.messageOptions();
  const basic: Record<string, string> = {
    "effect.started": m.activity_query_started({}, options),
    "effect.ended": m.activity_query_ended({}, options),
    "command.failed": m.activity_event_command_failed({}, options),
    "device.state_changed": m.activity_event_state_changed({}, options),
    "device.action_fired": m.activity_event_device_action({}, options),
    "device.availability_changed": m.activity_event_availability({}, options),
    "device.added": m.activity_event_device_added({}, options),
    "device.removed": m.activity_event_device_removed({}, options),
    "scene.applied": m.activity_event_scene_applied({}, options),
    "automation.triggered": m.activity_event_automation_fired({}, options),
    "webhook.received": m.activity_event_webhook_received({}, options),
  };
  const extra: Record<string, string> = {
    "command.confirmed": m.activity_event_command_confirmed({}, options),
    "command.dispatched": m.activity_event_command_sent({}, options),
    "automation.node_activated": m.activity_event_node_activated({}, options),
  };
  const labels = { ...basic, ...extra };
  return uniqueFilterOptions(
    [...Object.keys(advanced ? labels : basic), ...eventTypes],
    (type) => labels[type] ?? identifierLabel(type),
  );
}

export interface ActivityPresentationSource {
  name?: string | null;
}

export interface ActivityPresentationEvent {
  type: string;
  payload: string;
  source: ActivityPresentationSource;
  target?: string | null;
  timestamp?: string;
}

function payloadValue(payload: string): unknown {
  try {
    return JSON.parse(payload) as unknown;
  } catch {
    return null;
  }
}

/** Formats event data at render time so cached events follow locale changes. */
export function activityMessage(
  event: ActivityPresentationEvent,
  timestamp: (date: Date) => string,
): string {
  const options = locale.messageOptions();
  const value = payloadValue(event.payload);
  const payload =
    value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};
  const name = event.source.name?.trim() || m.activity_generic_device({}, options);
  switch (event.type) {
    case "effect.started":
    case "effect.ended": {
      const start = typeof payload.startedAt === "string" ? new Date(payload.startedAt) : null;
      const end =
        event.type === "effect.ended" && event.timestamp ? new Date(event.timestamp) : null;
      return [
        event.target,
        end && typeof payload.reason === "string"
          ? identifierLabel(payload.reason)
          : end
            ? m.activity_query_ended({}, options)
            : m.activity_query_started({}, options),
        end && start ? activityDuration((end.getTime() - start.getTime()) / 1000) : null,
        start ? timestamp(start) : null,
      ]
        .filter(Boolean)
        .join(" · ");
    }
    case "device.state_changed": {
      if (payload.state && typeof payload.state === "object") {
        const details = Object.entries(payload.state)
          .filter(([field, v]) => v !== null && typeof v !== "object" && field !== "transition")
          .map(([field, v]) => historyFieldLabel(field) + " " + activityValue(field, String(v)));
        if (details.length) return details.join(" · ");
      }
      return m.activity_device_state_changed({ name }, options);
    }
    case "device.action_fired": {
      const action = typeof payload.action === "string" ? payload.action : "";
      return action
        ? m.activity_device_action({ name, action }, options)
        : m.activity_device_action_generic({ name }, options);
    }
    case "device.availability_changed":
      return value === true || payload.online === true
        ? m.activity_device_online({ name }, options)
        : m.activity_device_offline({ name }, options);
    case "device.added":
      return event.source.name
        ? m.activity_device_added({ name }, options)
        : m.activity_device_added_generic({}, options);
    case "device.removed":
      return event.source.name
        ? m.activity_device_removed({ name }, options)
        : m.activity_device_removed_generic({}, options);
    case "command.confirmed":
      return m.activity_command_confirmed({ name }, options);
    case "command.failed":
      return m.activity_command_failed({ name }, options);
    case "command.dispatched":
      return m.activity_command_sent({ name }, options);
    case "scene.applied":
      return event.source.name
        ? m.activity_scene_applied({ name }, options)
        : m.activity_scene_applied_generic({}, options);
    case "automation.triggered":
      return event.source.name
        ? m.activity_automation_fired({ name }, options)
        : m.activity_automation_fired_generic({}, options);
    case "automation.node_activated": {
      const automation = event.source.name?.trim() || m.activity_generic_automation({}, options);
      if (payload.pendingUntil) return m.activity_node_pending({ name: automation }, options);
      return payload.active === false
        ? m.activity_node_deactivated({ name: automation }, options)
        : m.activity_node_activated({ name: automation }, options);
    }
    case "webhook.received":
      return event.source.name
        ? m.activity_webhook_received({ name }, options)
        : m.activity_webhook_received_generic({}, options);
    default:
      return m.activity_unknown({}, options);
  }
}

export function isTemperature(field: string) {
  return field === "temperature" || field === "targetTemperature";
}

export function activityUnit(field: string) {
  if (isTemperature(field)) return temperatureUnitLabel(me.user?.temperatureUnit ?? "celsius");
  const units: Record<string, string> = {
    humidity: "%",
    battery: "%",
    illuminance: "lx",
    pressure: "hPa",
    power: "W",
    voltage: "V",
    current: "A",
    energy: "kWh",
    colorTemp: "mired",
  };
  return units[field] ?? "";
}

export function activityValue(field: string, value: string) {
  const o = locale.messageOptions();
  const on = value === "true";
  switch (field) {
    case "contact":
      return on ? m.state_closed({}, o) : m.state_open({}, o);
    case "on":
      return on ? m.state_on({}, o) : m.state_off({}, o);
    case "occupancy":
      return on ? m.state_occupied({}, o) : m.state_clear({}, o);
    case "presence":
      return on ? m.state_present({}, o) : m.state_absent({}, o);
  }
  if (!Number.isFinite(Number(value))) return identifierLabel(value);
  const number = isTemperature(field)
    ? temperatureValue(Number(value), me.user?.temperatureUnit ?? "celsius")
    : Number(value);
  return formatNumber(number, { maximumFractionDigits: 3 }) + activityUnit(field);
}

export function activityDuration(seconds: number) {
  const total = Math.max(0, Math.round(seconds));
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function activityDateRange(since: string, until: string, zone: string) {
  return formatDateRange(
    new Date(since),
    new Date(Date.parse(until) - 1),
    me.user?.timeFormat ?? "24h",
    zone,
  );
}

export function activityComparisonLabels() {
  const o = locale.messageOptions();
  return {
    ANY: m.activity_query_any({}, o),
    EQ: m.activity_query_is({}, o),
    NE: m.activity_query_is_not({}, o),
    ENTER: m.activity_query_changed_to({}, o),
    GT: m.activity_query_higher({}, o),
    GTE: m.activity_query_gte({}, o),
    LT: m.activity_query_lower({}, o),
    LTE: m.activity_query_lte({}, o),
  };
}

export function activityFieldLabel(name: string) {
  return name === "on"
    ? m.effect_timeline_on_off({}, locale.messageOptions())
    : historyFieldLabel(name);
}

export function activityReading(field: string, value: string) {
  return field === "brightness"
    ? formatPercent(Number(value) / 254, { maximumFractionDigits: 1 })
    : activityValue(field, value);
}

export function activityConditionLabel(condition: ActivityCondition) {
  const { field, comparison, values } = condition;
  const label = activityComparisonLabels()[comparison]?.toLowerCase();
  return [activityFieldLabel(field), label, values.map((v) => activityReading(field, v)).join(", ")]
    .filter(Boolean)
    .join(" ");
}

export function activityAnswer(
  report: ActivityReportQuery["activityReport"],
  conditions: ActivityCondition[],
  numeric: boolean,
  timestamp: (date: Date) => string,
  lights = false,
) {
  const o = locale.messageOptions();
  const { count } = report;
  if (!count)
    return report.incomplete ? m.activity_query_none_partial({}, o) : m.activity_query_none({}, o);
  if (!conditions.length) return m.activity_query_events({ count }, o);

  const { field, comparison, values } =
    conditions.find((c) => c.comparison === "ENTER") ?? conditions[0];
  const latest = report.items[0];
  if (comparison === "ENTER" && latest && !latest.carried) {
    const change = { name: latest.name, time: timestamp(new Date(latest.start)) };
    const reading = latest.values.find((v) => v.field === field);
    if (!reading) return "";
    if (field === "on")
      return reading.value === "true"
        ? m.activity_query_last_on(change, o)
        : m.activity_query_last_off(change, o);
    return m.activity_query_last_change(
      { ...change, value: activityReading(field, reading.value) },
      o,
    );
  }
  if (numeric) {
    const low = activityReading(field, String(report.minimum));
    const high = activityReading(field, String(report.maximum));
    return (
      m.activity_query_readings({ count }, o) + " · " + (low === high ? low : low + " – " + high)
    );
  }

  if (
    (lights || report.matchingDevices > 1) &&
    conditions.some(
      (c) =>
        c.field === "on" &&
        c.comparison === "EQ" &&
        c.values.length === 1 &&
        c.values[0] === "true",
    )
  )
    return "";
  const seconds = report.durationSeconds;
  const duration =
    seconds >= 3600
      ? formatShortDuration(seconds / 3600, "hour")
      : seconds >= 60
        ? formatShortDuration(seconds / 60, "minute")
        : formatShortDuration(seconds, "second");
  if (
    conditions.length === 1 &&
    field === "contact" &&
    values.length === 1 &&
    values[0] === "false" &&
    comparison !== "NE"
  )
    return m.activity_query_open({ duration, transitions: report.transitions }, o);
  return m.activity_query_periods({ count, duration }, o);
}
