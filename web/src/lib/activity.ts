import { graphql } from "$lib/gql";
import { ActivityComparison, type ActivityCondition, type ActivityFilter } from "$lib/gql/graphql";
import type { SearchState } from "$lib/components/hive-searchbar";
import { activityTypeOptions } from "$lib/i18n/activity";

export const activityQuery = graphql(`
  query Activity($filter: ActivityFilter) {
    activity(filter: $filter) {
      id
      type
      timestamp
      payload
      runId
      target
      source {
        kind
        id
        name
        type
        roomId
        roomName
      }
    }
  }
`);

export const activityStream = graphql(`
  subscription ActivityStream($filter: ActivityFilter) {
    activityStream(filter: $filter) {
      id
      type
      timestamp
      payload
      runId
      target
      source {
        kind
        id
        name
        type
        roomId
        roomName
      }
    }
  }
`);

export const catalogQuery = graphql(`
  query ActivityCatalog {
    activityCatalog {
      timezone
      fields {
        name
        kind
      }
      sources {
        kind
        id
        name
        fields
      }
    }
  }
`);

export const reportQuery = graphql(`
  query ActivityReport(
    $filter: ActivityFilter!
    $conditions: [ActivityCondition!]!
    $cursor: String
  ) {
    activityReport(filter: $filter, conditions: $conditions, cursor: $cursor) {
      answer
      href
      since
      until
      count
      transitions
      matchingDevices
      activeAtEnd
      durationSeconds
      minimum
      maximum
      incomplete
      next
      items {
        id
        deviceId
        name
        start
        end
        values {
          field
          value
          maximum
        }
        carried
        ongoing
      }
    }
  }
`);

export const askActivity = graphql(`
  mutation AskActivity($question: String!, $selection: ID, $unit: String) {
    askActivity(question: $question, selection: $selection, unit: $unit) {
      href
      clarification
      choices {
        kind
        id
        name
      }
    }
  }
`);

export const chatAboutActivity = graphql(`
  mutation ChatAboutActivity(
    $filter: ActivityFilter!
    $conditions: [ActivityCondition!]!
    $question: String
    $clientId: ID!
  ) {
    chatAboutActivity(
      filter: $filter
      conditions: $conditions
      question: $question
      clientId: $clientId
    ) {
      id
    }
  }
`);

export function activitySearch(state: SearchState, defaultAdvanced: boolean) {
  function values(keyword: string) {
    return state.chips.filter((c) => c.keyword === keyword).map((c) => c.value);
  }
  const first = (keyword: string) => values(keyword)[0];
  const advanced = first("advanced") ? first("advanced") === "true" : defaultAdvanced;
  const conditions: ActivityCondition[] = [];
  for (const { keyword, value } of state.chips) {
    const current = conditions.at(-1);
    if (keyword === "field")
      conditions.push({ field: value, comparison: ActivityComparison.Any, values: [] });
    else if (current && keyword === "op") current.comparison = value as ActivityComparison;
    else if (current && keyword === "value") current.values.push(value);
  }
  const search = state.freeText.trim();
  const labels = values("label");
  const filter: ActivityFilter = {
    devices: values("device"),
    deviceTypes: values("device-type"),
    roles: values("role"),
    capabilities: values("capability"),
    rooms: values("room"),
    types: values("type"),
    automations: values("automation"),
    scenes: values("scene"),
    webhooks: values("webhook"),
    effects: values("effect"),
    advanced,
    search,
    since: first("from"),
    until: first("to"),
    period: first("since"),
    labelTypes:
      !search || labels.length
        ? labels
        : activityTypeOptions([], advanced)
            .filter((t) => t.label.toLowerCase().includes(search.toLowerCase()))
            .map((t) => t.value),
  };
  const live =
    !conditions.length &&
    !filter.until &&
    !["last-week", "yesterday"].includes(filter.period ?? "");
  const filtered = !!search || state.chips.some((c) => c.keyword !== "advanced");
  return { filter, conditions, live, filtered };
}
