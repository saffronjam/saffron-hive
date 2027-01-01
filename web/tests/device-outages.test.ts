import { expect, it } from "bun:test";
import { recentOutages } from "$lib/device-outages";

function event(second: number, online: boolean) {
  return {
    id: String(second),
    timestamp: new Date(second * 1000).toISOString(),
    payload: String(online),
  };
}

it("pairs availability events across restarts without inventing missing outages", () => {
  expect(
    recentOutages([
      event(50, false),
      event(40, true),
      event(30, true),
      event(20, false),
      event(10, false),
      event(0, true),
    ]),
  ).toEqual([{ start: new Date(50000) }, { start: new Date(10000), end: new Date(30000) }]);
});
it("keeps the most recent five incidents", () => {
  const results = recentOutages(
    Array.from({ length: 14 }, (_, index) => event(index, index % 2 === 1)),
  );
  expect(results.map((x) => x.start.getTime())).toEqual([12000, 10000, 8000, 6000, 4000]);
});
