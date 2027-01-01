import type { ActivityQuery } from "$lib/gql/graphql";

type AvailabilityEvent = Pick<ActivityQuery["activity"][number], "timestamp" | "payload" | "id">;

export function recentOutages(events: readonly AvailabilityEvent[]) {
  const outages: { start: Date; end?: Date }[] = [];
  let open: Date | undefined;
  for (const event of events.toSorted(
    (a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp) || Number(a.id) - Number(b.id),
  )) {
    const at = new Date(event.timestamp);
    if (event.payload === "false") open ??= at;
    if (event.payload === "true" && open) {
      outages.push({ start: open, end: at });
      open = undefined;
    }
  }
  if (open) outages.push({ start: open });
  return outages.slice(-5).reverse();
}
