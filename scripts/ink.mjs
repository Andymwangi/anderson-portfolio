/** Shapes shared by the drawing scripts. Colours are the --hill-* variables in app/globals.css. */

export const n = (value) => String(Math.round(value * 10) / 10);
export const lerp = (a, b, t) => a + (b - a) * t;

/** A smooth closed outline through the points, always drawn the same way round so overlapping shapes join up. */
export function outline(corners) {
  const area = corners.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = corners[(i + 1) % corners.length];
    return sum + x * nextY - nextX * y;
  }, 0);
  const points = area < 0 ? [...corners].reverse() : corners;
  const at = (i) => points[(i + points.length) % points.length];
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  points.forEach((point, i) => {
    const [before, next, after] = [at(i - 1), at(i + 1), at(i + 2)];
    d += `C${[
      point[0] + (next[0] - before[0]) / 6,
      point[1] + (next[1] - before[1]) / 6,
      next[0] - (after[0] - point[0]) / 6,
      next[1] - (after[1] - point[1]) / 6,
      next[0],
      next[1],
    ].map(n).join(" ")}`;
  });
  return `${d}Z`;
}

/** A limb that changes thickness along its length: points are [x, y, width]. */
export function limb(points) {
  const left = [];
  const right = [];
  points.forEach(([x, y, width], i) => {
    const [ax, ay] = points[Math.max(0, i - 1)];
    const [bx, by] = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const [ox, oy] = [(-(by - ay) / length) * (width / 2), ((bx - ax) / length) * (width / 2)];
    left.push([x + ox, y + oy]);
    right.unshift([x - ox, y - oy]);
  });
  return outline([...left, ...right]);
}

export const shape = (fill, ...paths) => `<path fill="var(--hill-${fill})" d="${paths.join("")}"/>`;
/** Round dabs of one size and colour, drawn as a single path. */
export const dabs = (colour, size, points) =>
  points.length
    ? `<path fill="none" stroke="var(--hill-${colour})" stroke-width="${size}" stroke-linecap="round" d="${points.map(([x, y]) => `M${n(x)} ${n(y)}h0`).join("")}"/>`
    : "";
