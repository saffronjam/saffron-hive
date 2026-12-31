import { expect, it } from "bun:test";
import { ActivityComparison as Op } from "$lib/gql/graphql";
import { activitySearch } from "$lib/activity";

it("keeps each comparison and its values together in a shared Activity link", () => {
  const criteria = [
    "field:on",
    "op:EQ",
    "value:true",
    "field:brightness",
    "op:GT",
    "value:127",
    "field:brightness",
    "op:LTE",
    "value:200",
    "field:fanMode",
    "op:EQ",
    "value:low",
    "value:auto",
  ];
  const chips = criteria.map((c) => {
    const [keyword, value] = c.split(":");
    return { keyword, value };
  });
  const result = activitySearch({ freeText: "", chips }, false);
  expect(result.conditions).toEqual([
    { field: "on", comparison: Op.Eq, values: ["true"] },
    { field: "brightness", comparison: Op.Gt, values: ["127"] },
    { field: "brightness", comparison: Op.Lte, values: ["200"] },
    { field: "fanMode", comparison: Op.Eq, values: ["low", "auto"] },
  ]);
  expect(result.live).toBe(false);
});
