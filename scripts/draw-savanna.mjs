/**
 * Draws the trees, shrubs, grass and animals used by components/hills.tsx into public/savanna.svg.
 * Run it again after a change: node scripts/draw-savanna.mjs
 * Colours are the --hill-* variables in app/globals.css, so the same drawings work by day and by night.
 */
import { writeFileSync } from "node:fs";

const n = (value) => String(Math.round(value * 10) / 10);
const lerp = (a, b, t) => a + (b - a) * t;

/** A repeatable source of chance, so every run draws the same plants. */
function seeded(seed) {
  let state = seed;
  return (from = 0, to = 1) => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return from + (state / 4294967296) * (to - from);
  };
}

/** A smooth closed outline through the points, always drawn the same way round so overlapping shapes join up. */
function outline(corners) {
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
function limb(points) {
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

const shape = (fill, ...paths) => `<path fill="var(--hill-${fill})" d="${paths.join("")}"/>`;
/** Round dabs of one size and colour, drawn as a single path. */
const dabs = (colour, size, points) =>
  points.length
    ? `<path fill="none" stroke="var(--hill-${colour})" stroke-width="${size}" stroke-linecap="round" d="${points.map(([x, y]) => `M${n(x)} ${n(y)}h0`).join("")}"/>`
    : "";

/** Leaves in clusters: dark underneath, light where the sun reaches the top. */
function leaves(pads, chance, density) {
  const back = [];
  const middle = [[], []];
  const light = [];
  for (const { x, y, w, h } of pads) {
    const count = Math.round(w * h * density);
    for (let i = 0; i < count; i++) {
      const angle = chance(0, Math.PI * 2);
      const reach = Math.sqrt(chance());
      const up = Math.sin(angle) * reach;
      // Flat underneath and domed on top, with loose leaves at the edge.
      const spot = [x + Math.cos(angle) * reach * w * chance(0.85, 1.12), y + up * h * (up > 0 ? 0.55 : 1)];
      if (up > 0.25) back.push(spot);
      else if (up < -0.35 && chance() < 0.62) light.push(spot);
      else middle[i % 2].push(spot);
    }
  }
  return {
    behind: dabs("leaf-dark", 3.4, back),
    front: dabs("leaf", 3, middle[0]) + dabs("leaf", 2.1, middle[1]) + dabs("leaf-light", 1.7, light),
  };
}

/** An umbrella thorn acacia: a leaning trunk that forks low and carries flat, layered shade. */
function acacia({ seed, spread, height, lean, limbs }) {
  const chance = seeded(seed);
  const fork = [lean * 0.3, -height * 0.27];
  const wood = [limb([[-1, 3, 11], [lean * 0.05, -4, 7.4], [lean * 0.12, -height * 0.14, 6.2], [fork[0], fork[1], 6.4]])];
  const pads = [];
  for (let i = 0; i < limbs; i++) {
    const side = limbs === 1 ? 0 : (i / (limbs - 1)) * 2 - 1;
    const elbow = [
      fork[0] + side * spread * 0.4 + chance(-4, 4),
      -height * (0.62 - Math.abs(side) * 0.05) + chance(-3, 3),
    ];
    const start = chance(3.6, 4.8);
    wood.push(limb([
      [fork[0], fork[1] + 2, start],
      [lerp(fork[0], elbow[0], 0.42), lerp(fork[1], elbow[1], 0.55) + chance(-2, 2), start * 0.72],
      [elbow[0], elbow[1], start * 0.55],
    ]));
    const twigs = 3;
    for (let j = 0; j < twigs; j++) {
      const out = side * 0.62 + (j - 1) * 0.3;
      const tip = [lean * 0.45 + out * spread + chance(-4, 4), -height * (0.93 - out * out * 0.16) + chance(-3, 3)];
      const bend = [lerp(elbow[0], tip[0], 0.55) + chance(-2, 2), lerp(elbow[1], tip[1], 0.4)];
      wood.push(limb([[elbow[0], elbow[1], start * 0.5], [bend[0], bend[1], 1.5], [tip[0], tip[1], 0.7]]));
      for (const way of [-1, 1]) {
        const end = [tip[0] + way * chance(7, 12), tip[1] + chance(-3, 1)];
        wood.push(limb([[bend[0], bend[1], 1.1], [lerp(bend[0], end[0], 0.6), lerp(bend[1], end[1], 0.5), 0.9], [end[0], end[1], 0.5]]));
      }
      pads.push({ x: tip[0], y: tip[1] - 2, w: spread * chance(0.2, 0.28), h: height * chance(0.075, 0.11) });
    }
  }
  const { behind, front } = leaves(pads, chance, 0.6);
  return behind + shape("bark", ...wood) + front;
}

function shrub({ seed, spread, height }) {
  const chance = seeded(seed);
  const stems = Array.from({ length: 6 }, (_, i) => {
    const x = (i / 5 - 0.5) * spread * 1.2;
    return limb([[x * 0.15, 2, 1.8], [x * 0.5, -height * 0.35, 1.2], [x, -height * 0.7, 0.6]]);
  });
  const pads = Array.from({ length: 5 }, (_, i) => {
    const out = i / 4 - 0.5;
    return { x: out * spread * 1.3, y: -height * (0.72 - out * out * 1.2) + chance(-2, 2), w: spread * chance(0.26, 0.36), h: height * chance(0.28, 0.4) };
  });
  const { behind, front } = leaves(pads, chance, 0.3);
  return behind + shape("bark", ...stems) + front;
}

function grass(seed) {
  const chance = seeded(seed);
  const blades = Array.from({ length: 17 }, (_, i) => {
    const x = (i - 8) * 1.7 + chance(-1, 1);
    const tall = chance(6, 15);
    const bend = (i - 8) * 0.5 + chance(-2, 3);
    return `M${n(x)} 1q${n(bend * 0.2)} ${n(-tall * 0.6)} ${n(bend)} ${n(-tall)}`;
  });
  return ["grass", "grass-light"]
    .map((colour, half) => `<path fill="none" stroke="var(--hill-${colour})" stroke-width=".9" stroke-linecap="round" d="${blades.filter((_, i) => i % 2 === half).join("")}"/>`)
    .join("");
}

/* Animals face right, stand on y = 0, and keep the moving part (head or tail) separate from the body. */
const hind = (x) => limb([[x + 1, -50, 14], [x + 4, -39, 10.5], [x, -30, 5.4], [x - 4.5, -22, 3.7], [x - 3.6, -12, 2.4], [x - 2.7, -3, 2.3], [x - 1.4, 0, 3.2]]);
const fore = (x) => limb([[x + 1, -49, 11], [x + 0.4, -38, 6.6], [x, -29, 4], [x + 0.4, -20, 3.4], [x, -11, 2.3], [x, -3, 2.2], [x + 1.4, 0, 3.2]]);

const gazelleBody =
  shape("coat-dark", hind(-14), fore(9)) +
  shape("coat", outline([[-28, -53], [-20, -59.5], [-6, -58.5], [8, -58.5], [17, -60], [25, -54], [25.5, -46], [19, -39.5], [6, -38], [-9, -40], [-18, -42], [-27, -44]]), hind(-21), fore(16)) +
  shape("coat-pale", outline([[21, -41], [14, -44.5], [0, -44.5], [-12, -45.5], [-13, -41.5], [-6, -39.6], [6, -37.8], [16, -38.6]]), outline([[-28.4, -53], [-25.6, -54], [-24.6, -47], [-26, -41], [-28, -44]])) +
  shape("stripe", limb([[20, -45.5, 1.4], [12, -46.4, 3.8], [-2, -46.6, 4.2], [-12, -48, 2.4], [-15, -50, 0.8]])) +
  shape("shine", limb([[-22, -58.4, 0.6], [-8, -57.6, 1.7], [8, -57.6, 1.5], [17, -59, 0.6]]));
const gazelleTail = shape("stripe", limb([[-27.4, -54, 2.2], [-30, -49, 2.4], [-30.4, -43, 0.8]]));

const head = (dark) =>
  shape("coat", limb([[-1.5, -0.5, 6], [1, 0, 7.6], [5.5, 0.6, 6.8], [10, 1.8, 4.4], [14, 2.8, 3.4], [15.2, 3.1, 1.6]])) +
  shape("coat-pale", limb([[4.5, -1.2, 0.5], [8.5, 0.4, 1.4], [12.5, 1.9, 0.6]])) +
  shape("stripe", limb([[5, 0.6, 0.5], [9, 2, 1.3], [12, 3, 0.5]]), limb([[14, 2.2, 1], [15.4, 2.8, 1.5]].concat([[15.8, 3.2, 0.6]]))) +
  dabs("stripe", 1.5, [[4.4, -0.7]]) +
  shape(dark, limb([[-0.5, -2.5, 1.2], [-4.5, -5, 3.4], [-8.5, -7.4, 0.5]])) +
  shape("stripe", limb([[2, -3, 2.1], [1.6, -10, 1.7], [-1.4, -17, 1.2], [-0.6, -22.5, 0.4]]), limb([[3.4, -3, 1.7], [4, -10, 1.4], [1.6, -17, 1], [2.8, -22, 0.4]]));

const gazelleAlert =
  shape("coat", limb([[15, -50, 17], [20.5, -60, 11.5], [25, -70, 7.8], [27.6, -78, 6.6], [28.4, -81, 5]])) +
  shape("coat-pale", limb([[25.5, -52, 0.6], [26, -60, 2.2], [28.6, -69, 1.8], [30.4, -76, 0.5]])) +
  `<g transform="translate(28 -81) rotate(6)">${head("coat-dark")}</g>`;
const gazelleGraze =
  shape("coat", limb([[14, -51, 17], [24, -46, 12], [32, -35, 8], [36.6, -24, 6.6], [37.4, -20, 5]])) +
  shape("coat-pale", limb([[23, -42, 0.6], [28, -36, 2], [33, -26, 1.6], [34.6, -20, 0.5]])) +
  `<g transform="translate(37.4 -19.5) rotate(60)">${head("coat-dark")}</g>`;

const fowlSpots = [];
for (let row = 0; row < 5; row++) for (let i = 0; i < 9; i++) {
  const [x, y] = [-13 + i * 2.7 + (row % 2) * 1.3, -19 + row * 2.9];
  if (((x + 1) / 12.5) ** 2 + ((y + 12.6) / 8) ** 2 < 0.86) fowlSpots.push([x, y]);
}
const fowlBody =
  shape("bark", limb([[-2, -6, 1.8], [-2.4, -2.6, 1], [-1.6, 0, 1], [1, 0.2, 0.7]]), limb([[3, -6, 1.8], [3.6, -2.6, 1], [3.4, 0, 1], [6, 0.2, 0.7]])) +
  shape("fowl", outline([[-19, -6.5], [-15, -14], [-8, -19.6], [0, -21.6], [7, -20], [11.6, -15.6], [11, -9.6], [6, -5.6], [-2, -4.4], [-11, -5]])) +
  dabs("fowl-spot", 0.75, fowlSpots);
const fowlHead =
  shape("fowl", limb([[6.6, -15.5, 8], [10, -20.6, 4.2], [11.8, -25, 2.5]])) +
  shape("fowl-neck", limb([[10.6, -22, 2.8], [12, -26, 2.4], [13, -28, 3.4], [15.4, -27.8, 2.6]])) +
  shape("tusk", limb([[15.4, -28.2, 2], [17.4, -27.2, 1.3], [18.6, -26.2, 0.4]]), limb([[13, -29, 2.4], [12, -31, 1.6], [11, -32.6, 0.4]])) +
  dabs("stripe", 0.9, [[14.2, -28.2]]);

const hogLeg = (x, back) => limb([[x, -26, 12], [x + (back ? 2 : 0), -17, 7], [x - (back ? 2 : 0), -10, 3.8], [x - (back ? 1 : 0), -3, 3], [x + 1, 0, 3.8]]);
const hogBody =
  shape("hog-dark", hogLeg(-16, true), hogLeg(9, false)) +
  shape("hog", outline([[-29, -32], [-22, -41], [-8, -42.5], [6, -45], [16, -46], [24, -40], [24, -26], [14, -18.6], [0, -17.4], [-14, -18.6], [-26, -22]]), hogLeg(-22, true), hogLeg(15, false)) +
  shape("hog-dark", limb([[-14, -42, 0.8], [-4, -43.6, 3], [8, -46.4, 4.6], [17, -47, 5], [23, -43, 1]]), limb([[13, -43, 1], [8, -36, 3.4], [5, -29, 0.6]])) +
  shape("hog-light", limb([[-25, -38, 0.6], [-14, -40.4, 1.6], [0, -41.6, 0.7]]));
const hogTail = shape("hog-dark", limb([[-28, -34, 1.8], [-31.6, -28, 1.3], [-31.4, -20, 1], [-32, -16, 2.6], [-32, -13, 0.6]]));
const hogHead =
  shape("hog", limb([[14, -36, 21], [24, -33, 17], [32, -27, 12.4], [40, -20.6, 8.4], [45, -16.6, 8], [46.8, -15.2, 5]])) +
  shape("hog-dark", limb([[20, -42, 2], [16.6, -47.6, 4.6], [15.4, -52, 0.6]]), limb([[25, -41, 1.6], [24.6, -47, 4], [25.6, -51, 0.6]]), limb([[28, -25, 1], [31, -22, 3.6], [33.6, -20.6, 1]])) +
  shape("tusk", limb([[38.6, -18.4, 2], [42, -21.6, 1.8], [41.4, -26.2, 0.4]])) +
  dabs("stripe", 1.5, [[27.4, -34]]) + dabs("stripe", 1.2, [[46.2, -15.6]]);

const symbols = {
  "acacia-1": acacia({ seed: 7, spread: 62, height: 88, lean: 12, limbs: 4 }),
  "acacia-2": acacia({ seed: 41, spread: 50, height: 96, lean: -14, limbs: 3 }),
  "acacia-3": acacia({ seed: 93, spread: 72, height: 80, lean: 6, limbs: 5 }),
  "shrub-1": shrub({ seed: 5, spread: 26, height: 20 }),
  "shrub-2": shrub({ seed: 23, spread: 18, height: 15 }),
  "grass-1": grass(11),
  "grass-2": grass(67),
  "gazelle-body": gazelleBody,
  "gazelle-tail": gazelleTail,
  "gazelle-alert": gazelleAlert,
  "gazelle-graze": gazelleGraze,
  "fowl-body": fowlBody,
  "fowl-head": fowlHead,
  "hog-body": hogBody,
  "hog-tail": hogTail,
  "hog-head": hogHead,
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(symbols).map(([id, art]) => `<g id="${id}">${art}</g>`).join("\n")}</svg>\n`;
writeFileSync(new URL("../public/savanna.svg", import.meta.url), svg);
console.log(`public/savanna.svg: ${(svg.length / 1024).toFixed(1)} KB`);
