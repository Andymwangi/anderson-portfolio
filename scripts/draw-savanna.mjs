/**
 * Draws the trees, shrubs, grass and animals used by components/hills.tsx into public/savanna.svg.
 * Run it again after a change: node scripts/draw-savanna.mjs
 * Colours are the --hill-* variables in app/globals.css, so the same drawings work by day and by night.
 */
import { writeFileSync } from "node:fs";
import { dabs, lerp, limb, n, outline, shape } from "./ink.mjs";

/** A repeatable source of chance, so every run draws the same plants. */
function seeded(seed) {
  let state = seed;
  return (from = 0, to = 1) => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return from + (state / 4294967296) * (to - from);
  };
}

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

const head = (dark, asleep) =>
  shape("coat", limb([[-1.5, -0.5, 6], [1, 0, 7.6], [5.5, 0.6, 6.8], [10, 1.8, 4.4], [14, 2.8, 3.4], [15.2, 3.1, 1.6]])) +
  shape("coat-pale", limb([[4.5, -1.2, 0.5], [8.5, 0.4, 1.4], [12.5, 1.9, 0.6]])) +
  shape("stripe", limb([[5, 0.6, 0.5], [9, 2, 1.3], [12, 3, 0.5]]), limb([[14, 2.2, 1], [15.4, 2.8, 1.5]].concat([[15.8, 3.2, 0.6]]))) +
  (asleep ? shape("stripe", limb([[3, -0.9, 0.4], [4.4, -0.3, 0.8], [5.6, -0.7, 0.4]])) : dabs("stripe", 1.5, [[4.4, -0.7]])) +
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

/* At night they lie with their legs folded under them, on the same ground line. */
const gazelleLying =
  shape("coat-dark", limb([[13, -9, 7], [23, -5.4, 4], [28, -3, 3], [20, -1.6, 2.4], [13, -1.2, 2]])) +
  shape("coat", outline([[-31, -11], [-27.5, -19], [-17, -24], [-3, -22.6], [9, -23.6], [19, -25.4], [26, -20], [26.6, -11], [20, -3.4], [6, -0.8], [-12, -0.4], [-27, -1.4]])) +
  shape("coat-pale", outline([[18, -7], [9, -9.4], [-3, -9], [-5, -4], [3, -1.2], [15, -2.4]]), outline([[-31, -11], [-28.6, -14.6], [-27, -8], [-28, -2.4], [-30.4, -4]])) +
  shape("stripe", limb([[20, -10.6, 1.2], [12, -11.8, 3.4], [2, -11.8, 3.6], [-6, -13, 0.8]])) +
  shape("coat", outline([[-28, -5], [-24.6, -14.6], [-15, -18], [-5.4, -12.6], [-2.6, -5.4], [-9, -2], [-22, -1.4]]), limb([[17, -11, 10], [24, -7, 5.4], [30.4, -3.4, 3.6], [23, -1.8, 2.6], [15, -1.4, 2.2]])) +
  shape("coat-dark", limb([[-14, -17.6, 0.5], [-5.4, -12.4, 1.4], [-3, -5.4, 1.2], [-9, -2.8, 0.5]]), limb([[-25, -2.6, 3], [-12, -1.6, 2.4], [-1, -1.2, 2], [2, -1, 1.6]])) +
  shape("stripe", limb([[1, -1.1, 2], [3, -1, 2.2], [5, -0.8, 0.8]]), limb([[16, -1.4, 2], [13.6, -1.2, 2.2], [12, -1, 0.8]])) +
  shape("shine", limb([[-26, -19.4, 0.5], [-16, -23, 1.6], [-2, -21.8, 1.4], [10, -22.8, 1.5], [18, -24.4, 0.5]]));
const gazelleLyingTail = shape("stripe", limb([[-29.6, -13, 2], [-33, -8, 2.2], [-34, -2.4, 0.8]]));
const gazelleAsleep =
  shape("coat", limb([[13, -17, 15], [22, -15.4, 10.6], [31, -10, 7.4], [38, -6, 6]])) +
  shape("coat-pale", limb([[22, -9, 0.5], [28, -7.4, 1.8], [34, -4.4, 1.4], [38, -3, 0.4]])) +
  `<g transform="translate(38.4 -5) rotate(5)">${head("coat-dark", true)}</g>`;
const gazelleAwake = `<g transform="translate(2.5 33)">${gazelleAlert}</g>`;

const hogLeg = (x, back) => limb([[x, -26, 12], [x + (back ? 2 : 0), -17, 7], [x - (back ? 2 : 0), -10, 3.8], [x - (back ? 1 : 0), -3, 3], [x + 1, 0, 3.8]]);
const hogBody =
  shape("hog-dark", hogLeg(-16, true), hogLeg(9, false)) +
  shape("hog", outline([[-29, -32], [-22, -41], [-8, -42.5], [6, -45], [16, -46], [24, -40], [24, -26], [14, -18.6], [0, -17.4], [-14, -18.6], [-26, -22]]), hogLeg(-22, true), hogLeg(15, false)) +
  shape("hog-dark", limb([[-14, -42, 0.8], [-4, -43.6, 3], [8, -46.4, 4.6], [17, -47, 5], [23, -43, 1]]), limb([[13, -43, 1], [8, -36, 3.4], [5, -29, 0.6]])) +
  shape("hog-light", limb([[-25, -38, 0.6], [-14, -40.4, 1.6], [0, -41.6, 0.7]]));
const hogTail = shape("hog-dark", limb([[-28, -34, 1.8], [-31.6, -28, 1.3], [-31.4, -20, 1], [-32, -16, 2.6], [-32, -13, 0.6]]));
const hogFace =
  shape("hog", limb([[14, -36, 21], [24, -33, 17], [32, -27, 12.4], [40, -20.6, 8.4], [45, -16.6, 8], [46.8, -15.2, 5]])) +
  shape("hog-dark", limb([[20, -42, 2], [16.6, -47.6, 4.6], [15.4, -52, 0.6]]), limb([[25, -41, 1.6], [24.6, -47, 4], [25.6, -51, 0.6]]), limb([[28, -25, 1], [31, -22, 3.6], [33.6, -20.6, 1]])) +
  shape("tusk", limb([[38.6, -18.4, 2], [42, -21.6, 1.8], [41.4, -26.2, 0.4]])) +
  dabs("stripe", 1.2, [[46.2, -15.6]]);
const hogHead = hogFace + dabs("stripe", 1.5, [[27.4, -34]]);
const hogLying =
  shape("hog-dark", limb([[13, -8, 9], [23, -4.4, 5], [31, -2.4, 3.8], [35, -1.8, 2]])) +
  shape("hog", outline([[-31, -9], [-27, -18], [-14, -22.4], [2, -24], [16, -26], [25, -20], [26, -9], [18, -2], [2, -0.4], [-14, -0.4], [-27, -1.2]]), limb([[14, -9, 11], [21, -4.6, 6], [29, -2, 4], [32, -1.6, 2]])) +
  shape("hog-dark", limb([[-14, -22, 0.8], [-3, -23.4, 3], [9, -25.8, 4.4], [18, -26, 4.4], [23, -22, 1]]), limb([[-16, -17.6, 0.6], [-7, -12.6, 1.5], [-4, -5.6, 1.2], [-9, -2.6, 0.5]]), limb([[-25, -2.4, 3.4], [-12, -1.6, 3], [-3, -1.4, 2.6], [0, -1.2, 1]])) +
  shape("hog-light", limb([[-26, -17, 0.6], [-15, -20.6, 1.6], [-1, -21.8, 0.7]]));
const hogLyingTail = shape("hog-dark", limb([[-30, -12, 1.8], [-34, -7, 1.3], [-35, -2.6, 2.2], [-36, -0.8, 0.6]]));
const hogAsleep = `<g transform="translate(-2 11.6)">${hogFace}${shape("stripe", limb([[25.8, -34.2, 0.5], [27.4, -33.4, 0.9], [29, -33.8, 0.5]]))}</g>`;

/** Height of an outline's top or bottom edge at x, for markings that follow the body. */
function edges(points, x) {
  const ys = points.flatMap(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    return (ax <= x && bx > x) || (bx <= x && ax > x) ? [lerp(ay, by, (x - ax) / (bx - ax))] : [];
  });
  return [Math.min(...ys), Math.max(...ys)];
}
/** Bands across a limb, like the stripes on a zebra's neck and legs. */
const bands = (points, count, thick, from = 0.08, to = 0.95) =>
  Array.from({ length: count }, (_, i) => {
    const place = lerp(from, to, i / (count - 1)) * (points.length - 1);
    const k = Math.min(points.length - 2, Math.floor(place));
    const [p, q] = [points[k], points[k + 1]];
    const [x, y, width] = [0, 1, 2].map((j) => lerp(p[j], q[j], place - k));
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const [ox, oy] = [(-(q[1] - p[1]) / length) * width * 0.43, ((q[0] - p[0]) / length) * width * 0.43];
    return limb([[x - ox, y - oy, thick], [x, y, thick * 0.85], [x + ox, y + oy, thick * 0.6]]);
  });

const zebraHind = (x) => [[x, -43, 16], [x + 3, -33, 9.6], [x - 1, -24, 5.6], [x - 3.4, -17.6, 4.6], [x - 2.4, -9, 3], [x - 1.8, -3, 3], [x - 0.4, 0, 4.2]];
const zebraFore = (x) => [[x, -43, 13], [x, -32, 7.4], [x, -23, 5], [x, -18, 4.6], [x, -9, 3], [x, -3, 3], [x + 1.2, 0, 4.2]];
const zebraTrunk = [[-30, -46], [-27, -54], [-18, -57.4], [-4, -55], [10, -56], [19, -58], [26, -51], [26.4, -43], [19, -35], [4, -31.4], [-12, -32.4], [-25, -37]];
const zebraStripes = (trunk) =>
  [-10, -5, 0, 5, 10, 15, 20].map((x, i) => {
    const [top, bottom] = edges(trunk, x);
    const lean = (3 - i) * 0.7;
    return limb([[x, top + 0.6, 2.5], [x - lean * 0.4, lerp(top, bottom, 0.45), 2.1], [x - lean, lerp(top, bottom, 0.86), 0.5]]);
  });
/** On the haunch the stripes sweep back towards the tail. */
const haunch = (drop) => [0, 1, 2, 3].map((i) => limb([[-12 - i * 1.6, -52 + i * 5 + drop, 0.6], [-20 - i * 0.6, -50 + i * 5.2 + drop, 2.3], [-28 + i * 0.6, -45.4 + i * 4.4 + drop, 0.8]]));
const zebraBody =
  shape("zebra-far", limb(zebraHind(-13)), limb(zebraFore(11))) +
  shape("zebra", outline(zebraTrunk), limb(zebraHind(-21)), limb(zebraFore(18))) +
  shape("zebra-stripe", ...zebraStripes(zebraTrunk), ...haunch(0), ...bands(zebraHind(-21), 7, 1.5, 0.3, 0.86), ...bands(zebraFore(18), 7, 1.5, 0.2, 0.86)) +
  shape("zebra-stripe", ...[-21.6, 18.4].map((x) => limb([[x - 1, -1.6, 2.6], [x + 0.6, -0.4, 3.8], [x + 2, 0, 1.6]])));
const zebraTail = shape("zebra", limb([[-28.6, -51, 2.6], [-32, -44, 2], [-32.6, -37, 1.6]])) + shape("zebra-stripe", limb([[-32.4, -38, 2], [-33.4, -31, 3.2], [-33, -25, 0.8]]));
const zebraHead = (asleep) =>
  shape("zebra", limb([[-1.4, -0.6, 7], [2.4, 0, 9.4], [8, 1.4, 7.8], [13.4, 3, 5.6], [17.4, 4, 4.6], [18.8, 4.3, 2.6]]), limb([[0, -3.6, 3], [-1.6, -7.6, 3.6], [-2.4, -11, 0.7]])) +
  shape("zebra-stripe", limb([[13.8, 3.1, 5], [17.4, 4, 4.7], [19, 4.4, 2.4]]), limb([[1, -4.4, 0.7], [3.4, 0, 1.4], [3, 4, 0.5]]), limb([[5.6, -3.2, 0.6], [7.4, 1, 1.4], [6.8, 4.6, 0.5]]), limb([[9.6, -1.8, 0.5], [11, 2, 1.2], [10.4, 5, 0.4]]), limb([[-1.4, -7.4, 0.8], [-2, -9.6, 2], [-2.4, -11, 0.5]])) +
  (asleep ? "" : dabs("zebra-stripe", 1.7, [[4.8, -1.4]]));
const zebraNeck = (points, turn, asleep) => {
  const [x, y] = points[points.length - 1];
  const mane = points.map(([px, py, width], i) => {
    const [ax, ay] = points[Math.max(0, i - 1)];
    const [bx, by] = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(bx - ax, by - ay);
    return [px + ((by - ay) / length) * width * 0.47, py - ((bx - ax) / length) * width * 0.47, i ? 3.2 : 1];
  });
  return shape("zebra-stripe", limb(mane)) + shape("zebra", limb(points)) + shape("zebra-stripe", ...bands(points, 6, 2, 0.2, 0.96)) + `<g transform="translate(${x} ${y}) rotate(${turn})">${zebraHead(asleep)}</g>`;
};
const zebraAlert = zebraNeck([[16, -48, 19], [22, -59, 14], [28, -70, 10.4], [31.4, -78, 8]], 14);
const zebraGraze = zebraNeck([[15, -48, 19], [26, -41, 14], [34, -30, 10.4], [39, -19.4, 8]], 62);
const zebraLyingTrunk = [[-34, -12], [-30, -21], [-18, -26.6], [-3, -25], [10, -26], [20, -28], [28, -22], [28.6, -12], [21, -3.6], [6, -0.8], [-13, -0.4], [-30, -1.4]];
const zebraLyingLeg = [[18, -12, 11], [26, -7.6, 6], [33, -3.8, 4], [25, -2, 3], [16, -1.6, 2.6]];
const zebraLying =
  shape("zebra-far", limb([[14, -10, 8], [25, -6, 4.6], [31, -3.4, 3.4], [21, -1.8, 2.8]])) +
  shape("zebra", outline(zebraLyingTrunk), limb(zebraLyingLeg)) +
  shape("zebra-stripe", ...zebraStripes(zebraLyingTrunk), ...[0, 1, 2, 3].map((i) => limb([[-10 - i * 1.4, -20 + i * 4, 0.6], [-20 - i, -20.6 + i * 4.8, 2.3], [-31 + i * 0.4, -14 + i * 3.4, 0.7]])), ...bands(zebraLyingLeg, 5, 1.3, 0.25, 0.9)) +
  shape("zebra-far", limb([[-27, -2.8, 3.4], [-13, -1.8, 2.8], [-1, -1.4, 2.4], [3, -1.2, 1.8]])) +
  shape("zebra-stripe", limb([[2, -1.2, 2.2], [4, -1.1, 2.4], [6, -0.9, 0.8]]));
const zebraLyingTail = shape("zebra-stripe", limb([[-32, -14, 1.8], [-36, -8, 2.2], [-37, -2, 1]]));
const zebraAsleep = zebraNeck([[15, -18, 17], [25, -16.4, 12.6], [34, -11.4, 9.4], [40, -7.6, 7.6]], 6, true);
const zebraAwake = `<g transform="translate(2 31)">${zebraAlert}</g>`;

const giraffeTrunk = [[-25, -65], [-23, -73], [-15, -78], [-4, -82], [8, -88], [18, -90], [23.6, -80], [21, -68], [12, -61.4], [-3, -59.6], [-16, -60]];
const giraffeLeg = (x) => [[x, -65, 13], [x + 0.4, -51, 7.2], [x, -37, 4.8], [x, -32.6, 5], [x, -19, 3.1], [x, -4, 3.1], [x + 1.2, 0, 4.6]];
const giraffeNeck = [[12, -80, 21], [21, -94, 12.6], [28, -109, 9], [33, -122, 7.4]];
/** The brown patches: uneven, close together, and smaller towards the edges. */
const patches = (() => {
  const chance = seeded(19);
  const patch = (x, y, size) => outline(Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2 + chance(-0.25, 0.25);
    return [x + Math.cos(angle) * size * chance(0.85, 1.15), y + Math.sin(angle) * size * chance(0.8, 1.1)];
  }));
  return {
    trunk: (points) => [-20.5, -14, -7.5, -1, 5.5, 12, 18].flatMap((x, column) => {
      const [top, bottom] = edges(points, x);
      const rows = Math.max(2, Math.round((bottom - top) / 7));
      return Array.from({ length: rows }, (_, i) => patch(x + (i % 2 ? 1.4 : -1), lerp(top + 3.2, bottom - 4.4, i / (rows - 1)) + (column % 2), 2.9));
    }),
    along: (points, count, share, from, to) => Array.from({ length: count }, (_, i) => {
      const place = lerp(from, to, i / (count - 1)) * (points.length - 1);
      const k = Math.min(points.length - 2, Math.floor(place));
      const [x, y, width] = [0, 1, 2].map((j) => lerp(points[k][j], points[k + 1][j], place - k));
      return patch(x + (i % 2 ? 1 : -1) * width * 0.21, y, width * share);
    }),
  };
})();
const giraffeBody =
  shape("giraffe-far", limb(giraffeLeg(-12)), limb(giraffeLeg(10))) +
  shape("giraffe", outline(giraffeTrunk), limb(giraffeLeg(-19)), limb(giraffeLeg(17))) +
  shape("giraffe-patch", ...patches.trunk(giraffeTrunk), ...patches.along(giraffeLeg(-19), 5, 0.26, 0.1, 0.42), ...patches.along(giraffeLeg(17), 5, 0.26, 0.12, 0.42));
const giraffeTail = shape("giraffe-far", limb([[-24, -71, 2.4], [-28, -62, 1.7], [-28.6, -52, 1.3]])) + shape("stripe", limb([[-28.6, -53, 1.4], [-29.4, -46, 2.8], [-29, -40, 0.7]]));
const giraffeHead =
  shape("giraffe-patch", limb([[4, -86, 1], [13.6, -99, 2.8], [22.4, -112, 2.6], [29, -124, 1.6]])) +
  shape("giraffe", limb(giraffeNeck)) +
  shape("giraffe-patch", ...patches.along(giraffeNeck, 11, 0.25, 0.14, 0.95)) +
  `<g transform="translate(33.4 -124) rotate(12)">${
    shape("giraffe", limb([[-1.6, -0.6, 6], [2, 0, 7.6], [7, 1, 6], [12, 2.4, 4.6], [16, 3.2, 4], [17.2, 3.4, 2]]), limb([[0.6, -2.6, 1.8], [-0.4, -8, 1.5]]), limb([[2.8, -3, 1.8], [2.4, -8.4, 1.5]])) +
    shape("giraffe-far", limb([[-1.4, -2, 1.4], [-5, -3.6, 3], [-8.4, -4.4, 0.5]])) +
    dabs("stripe", 2, [[-0.5, -8.6], [2.4, -9]]) + dabs("stripe", 1.5, [[4.4, -0.9]])}</g>`;
const giraffeLyingTrunk = giraffeTrunk.map(([x, y]) => [x * 1.08, (y + 59.6) * 1.04]);
const giraffeLyingLeg = [[17, -12, 13], [27, -8, 6.6], [36, -4, 4.6], [26, -2.2, 3.2], [15, -1.8, 2.8]];
const giraffeLying =
  shape("giraffe-far", limb([[13, -11, 9], [30, -7, 5], [40, -3.6, 3.8], [28, -1.8, 3]])) +
  shape("giraffe", outline(giraffeLyingTrunk), limb(giraffeLyingLeg)) +
  shape("giraffe-patch", ...patches.trunk(giraffeLyingTrunk), ...patches.along(giraffeLyingLeg, 4, 0.26, 0.1, 0.5)) +
  shape("giraffe-far", limb([[-24, -3.4, 4.4], [-10, -2.2, 3.4], [4, -1.6, 2.8], [9, -1.4, 1.8]]));
const giraffeLyingTail = shape("stripe", limb([[-27, -11, 1.4], [-31, -5, 2.2], [-32, -1.4, 0.8]]));
const giraffeResting = `<g transform="translate(1 59)">${giraffeHead}</g>`;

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
  "gazelle-lying": gazelleLying,
  "gazelle-lying-tail": gazelleLyingTail,
  "gazelle-asleep": gazelleAsleep,
  "gazelle-awake": gazelleAwake,
  "hog-body": hogBody,
  "hog-tail": hogTail,
  "hog-head": hogHead,
  "hog-lying": hogLying,
  "hog-lying-tail": hogLyingTail,
  "hog-asleep": hogAsleep,
  "zebra-body": zebraBody,
  "zebra-tail": zebraTail,
  "zebra-alert": zebraAlert,
  "zebra-graze": zebraGraze,
  "zebra-lying": zebraLying,
  "zebra-lying-tail": zebraLyingTail,
  "zebra-asleep": zebraAsleep,
  "zebra-awake": zebraAwake,
  "giraffe-body": giraffeBody,
  "giraffe-tail": giraffeTail,
  "giraffe-head": giraffeHead,
  "giraffe-lying": giraffeLying,
  "giraffe-lying-tail": giraffeLyingTail,
  "giraffe-resting": giraffeResting,
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(symbols).map(([id, art]) => `<g id="${id}">${art}</g>`).join("\n")}</svg>\n`;
writeFileSync(new URL("../public/savanna.svg", import.meta.url), svg);
console.log(`public/savanna.svg: ${(svg.length / 1024).toFixed(1)} KB`);
