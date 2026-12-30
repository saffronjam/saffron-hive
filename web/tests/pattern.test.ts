import { describe, expect, it } from "bun:test";
import { capturedPattern, defaultPattern, frame, zoneHex } from "$lib/pattern";
import { zonePositions } from "$lib/strip-path";

describe("strip previews", () => {
  const pattern = defaultPattern(["#ff0000", "#0000ff"]);

  it("includes the end stops and reverses the zone order", () => {
    const colors = frame(pattern, 3).map((z) => zoneHex(z));
    expect(colors).toEqual(["#ff0000", "#800080", "#0000ff"]);
    expect(frame({ ...pattern, reverse: true }, 3).map((z) => zoneHex(z))).toEqual(
      colors.toReversed(),
    );
  });

  it("captures painted zones at their own brightness", () => {
    const zones = frame(pattern, 3);
    zones[0].brightness = 0.25;
    zones[1].brightness = 0;
    const captured = capturedPattern(zones);
    expect(frame(captured, 3).map((z) => zoneHex(z))).toEqual(["#400000", "#000000", "#0000ff"]);
  });

  it("loops Flow over one cycle and samples a single lamp in the middle", () => {
    const flow = { ...pattern, motion: "flow" };
    expect(zoneHex(frame(flow, 1, 0)[0])).toEqual("#800080");
    expect(zoneHex(frame(flow, 1, 0.5)[0])).toEqual("#ff0000");
    expect(frame(flow, 24, 1)).toEqual(frame(flow, 24, 0));
  });

  it("spaces zones by distance through a bend", () => {
    const path = [
      { x: 0, y: 1 },
      { x: 0, y: 0 },
      { x: 3, y: 0 },
    ];
    expect(zonePositions(path, 5)).toEqual([
      { x: 0, y: 1 },
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
    ]);
  });
});
