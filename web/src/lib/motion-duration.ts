export function motionDuration(duration: number): number {
  if (typeof window === "undefined" || typeof Element.prototype.animate !== "function") return 0;
  return typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : duration;
}
