import { m } from "$lib/i18n/messages";
import { locale } from "$lib/i18n/locale.svelte";
import type { LightZoneInput as Zone, PatternInput, PatternStopInput } from "$lib/gql/graphql";

export const gradients = [
  { label: m.pattern_sunset, colors: ["#ff3814", "#ffab26", "#ff2484", "#6128ff"] },
  { label: m.pattern_ocean, colors: ["#00e7bd", "#1474ff", "#951dff"] },
  { label: m.pattern_amber, colors: ["#ff8722", "#ffe5a0", "#ff6500"] },
  { label: m.pattern_rainbow, colors: ["#ff2323", "#feef15", "#09fa60", "#006eff", "#bd11ff"] },
  { label: m.pattern_forest, colors: ["#006c59", "#10c475", "#a9ed58", "#ffe68a"] },
  { label: m.pattern_blossom, colors: ["#9442ff", "#fc67bc", "#ffc4af", "#ff8e69"] },
];

export function stopPercent(position: number) {
  return Math.round(position * 1000) / 10;
}

export function moveStop(stops: PatternStopInput[], index: number, position: number) {
  const min = stops[index - 1]?.position ?? 0;
  const max = stops[index + 1]?.position ?? 1;
  stops[index].position = Math.max(min, Math.min(max, Math.round(position * 1000) / 1000));
}

export function defaultPattern(colors = gradients[0].colors): PatternInput {
  return {
    stops: colors.map((color, i) => ({ color, position: i / (colors.length - 1), brightness: 1 })),
    motion: "static",
    arrangement: "path",
    angle: 0,
    reverse: false,
    mirror: false,
    repeat: 1,
    speed: 12,
    width: 0.25,
    brightness: 1,
  };
}
export function cleanPattern(p: PatternInput): PatternInput {
  const { motion, arrangement, angle, reverse, mirror, repeat, speed, width, brightness } = p;
  return {
    motion,
    arrangement,
    angle,
    reverse,
    mirror,
    repeat,
    speed,
    width,
    brightness,
    stops: p.stops.map(({ position, color, brightness }) => ({ position, color, brightness })),
  };
}
export function cleanZones(zones: Zone[]) {
  return zones.map(({ hue, saturation, brightness, kelvin }) => ({
    hue,
    saturation,
    brightness,
    kelvin,
  }));
}
export function zoneRgb(z: Zone, lit = true) {
  const channel = (n: number) => {
    const k = (n + z.hue / 60) % 6;
    return Math.round(
      255 * (lit ? z.brightness : 1) * (1 - z.saturation * Math.max(0, Math.min(k, 4 - k, 1))),
    );
  };
  return { r: channel(5), g: channel(3), b: channel(1) };
}
export function zoneHex(z: Zone, lit = true) {
  const { r, g, b } = zoneRgb(z, lit);
  return "#" + [r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("");
}
export function capturedPattern(zones: Zone[]) {
  const p = defaultPattern();
  p.stops = zones.map((z, i) => ({
    position: i / Math.max(1, zones.length - 1),
    brightness: z.brightness,
    color: zoneHex(z, false),
  }));
  if (p.stops.length === 1) p.stops.push({ ...p.stops[0], position: 1 });
  return p;
}
function sample(p: PatternInput, t: number, phase: number): Zone {
  if (p.reverse) t = 1 - t;
  t *= p.repeat;
  t = t > 0 && Number.isInteger(t) ? 1 : t % 1;
  if (p.mirror) t = 1 - Math.abs(t * 2 - 1);
  let gain = p.brightness;
  const distance = Math.abs(t - phase);
  switch (p.motion) {
    case "flow":
      t = (t - phase + 1) % 1;
      break;
    case "chase":
      gain *= Math.max(0, 1 - Math.min(distance, 1 - distance) / p.width);
      break;
    case "fill":
      if (t > phase) gain = 0;
      break;
    case "bounce":
      gain *= Math.max(0, 1 - Math.abs(t - 1 + Math.abs(2 * phase - 1)) / p.width);
      break;
    case "breathe":
      gain *= 0.5 - 0.5 * Math.cos(Math.PI * 2 * phase);
      break;
    case "wave":
      gain *= 0.5 + 0.5 * Math.cos(Math.PI * 2 * (t - phase));
      break;
    case "expand":
      gain *= Math.max(0, 1 - Math.abs(Math.abs(2 * t - 1) - phase) / p.width);
  }
  let lo = 0,
    hi = p.stops.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (p.stops[mid].position < t) lo = mid + 1;
    else hi = mid;
  }
  const a = p.stops[Math.max(0, lo - 1)],
    b = p.stops[Math.min(p.stops.length - 1, lo)];
  const u = Math.min(1, Math.max(0, (t - a.position) / Math.max(1e-12, b.position - a.position)));
  const mix = (x: number, y: number) => x + (y - x) * u;
  const channel = (stop: PatternStopInput, i: number) => parseInt(stop.color.slice(i, i + 2), 16);
  const [r, g, bv] = [1, 3, 5].map((i) => Math.round(mix(channel(a, i), channel(b, i))));
  const top = Math.max(r, g, bv),
    delta = top - Math.min(r, g, bv);
  const h =
    delta === 0
      ? 0
      : top === r
        ? (g - bv) / delta
        : top === g
          ? 2 + (bv - r) / delta
          : 4 + (r - g) / delta;
  return {
    hue: (h * 60 + 360) % 360,
    saturation: top ? delta / top : 0,
    brightness: (gain * mix(a.brightness, b.brightness) * top) / 255,
    kelvin: 3500,
  };
}
export function frame(p: PatternInput, count: number, phase = 0) {
  return Array.from({ length: count }, (_, i) =>
    sample(p, count === 1 ? 0.5 : i / (count - 1), phase),
  );
}
export function stripBackground(zones: Zone[]) {
  return "linear-gradient(90deg," + zones.map((z) => zoneHex(z)).join(",") + ")";
}

export function patternMotions() {
  const opts = locale.messageOptions();
  return {
    static: m.pattern_static({}, opts),
    flow: m.pattern_flow({}, opts),
    chase: m.pattern_chase({}, opts),
    fill: m.pattern_fill({}, opts),
    bounce: m.pattern_bounce({}, opts),
    breathe: m.pattern_breathe({}, opts),
    wave: m.pattern_wave({}, opts),
    expand: m.pattern_expand({}, opts),
  };
}

export function patternLabel(p: PatternInput) {
  const names = patternMotions();
  return (
    m.pattern_name({}, locale.messageOptions()) +
    " · " +
    (names[p.motion as keyof typeof names] ?? p.motion)
  );
}
