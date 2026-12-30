export interface StripPoint {
  x: number;
  y: number;
}
export function straightPath(): StripPoint[] {
  return [
    { x: -1, y: 0 },
    { x: 1, y: 0 },
  ];
}
export function zonePositions(path: StripPoint[], count: number) {
  if (path.length < 2 || count < 1) return [];
  const lengths = [0];
  for (let i = 1; i < path.length; i++)
    lengths.push(lengths[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
  let j = 1;
  return Array.from({ length: count }, (_, i) => {
    const length = (lengths[lengths.length - 1] * i) / Math.max(1, count - 1);
    while (j < path.length - 1 && lengths[j] <= length) j++;
    const f = (length - lengths[j - 1]) / Math.max(1e-12, lengths[j] - lengths[j - 1]);
    return {
      x: path[j - 1].x + (path[j].x - path[j - 1].x) * f,
      y: path[j - 1].y + (path[j].y - path[j - 1].y) * f,
    };
  });
}
