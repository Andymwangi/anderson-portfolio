/**
 * Renders one gallop stride of the cheetah and of the gazelle as strips of frames, by day and by night:
 * public/chase/{cheetah,gazelle}-{day,night}.webp. Run it again after a change: node scripts/draw-chase.mjs
 *
 * Each foot is planted on the ground and carried back at exactly the running speed, then folded and swung forward.
 * The joints are worked out from the feet, the spine bends and stretches with the stride, and the head stays level.
 * Every part is then drawn as a contour over those bones and shaded as if lit from above.
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { lerp, limb, outline } from "./ink.mjs";

const FRAMES = 16;
const CELL = { width: 220, height: 130, x: 116, y: 118 };
/** Pixels to a drawing unit in the finished strips. */
const DETAIL = 1.5;
/** A fine dark outline round the whole animal, like the ones in the painting it runs through. */
const EDGE = `<filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="0.45" result="wide"/><feFlood flood-color="#24170f" flood-opacity="0.9"/><feComposite in2="wide" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
/** Matched to the light in the day and night paintings. */
const LIGHT = { day: { saturation: 1.25 }, night: { brightness: 1.55, saturation: 1.1 } };
const TURN = Math.PI * 2;
const wrap = (t) => ((t % 1) + 1) % 1;
const add = ([x, y], [dx, dy]) => [x + dx, y + dy];
const polar = (length, degrees) => [Math.cos((degrees * Math.PI) / 180) * length, Math.sin((degrees * Math.PI) / 180) * length];

/** How the paw rolls through a stride: flat on landing, heel up to push off, trailing behind, then reaching ahead. */
const ROLL = [[0, -122], [0.5, -92], [1, -58], [1.2, -24], [1.38, -4], [1.56, -14], [1.86, -130], [2, -122]];
function roll(progress) {
  const i = Math.max(0, ROLL.findIndex(([at]) => at >= progress) - 1);
  const [[from, a], [to, b]] = [ROLL[i], ROLL[i + 1]];
  const u = (progress - from) / (to - from);
  return lerp(a, b, u * u * (3 - 2 * u));
}

/** Where a foot is. Progress runs from 0 to 1 on the ground and from 1 to 2 in the air. */
function footAt(t, { start, contact, from, stride, lift, reach }) {
  const phase = wrap(t - start);
  const pushed = stride * contact;
  if (phase < contact) return { x: from - (phase / contact) * pushed, y: 0, progress: phase / contact };
  const u = (phase - contact) / (1 - contact);
  const back = from - pushed;
  // The foot trails on after it leaves the ground, and reaches past its mark before it lands.
  const x = (2 * u ** 3 - 3 * u ** 2 + 1) * back + (u ** 3 - 2 * u ** 2 + u) * -reach
    + (3 * u ** 2 - 2 * u ** 3) * from + (u ** 3 - u ** 2) * -reach;
  return { x, y: -lift * Math.sin(Math.PI * u ** 0.8) ** 1.25, progress: 1 + u };
}

/** The joint between two bones, bending forwards (1) or backwards (-1). */
function joint([ax, ay], [bx, by], upper, lower, bend) {
  const distance = Math.min(Math.hypot(bx - ax, by - ay), (upper + lower) * 0.995);
  const along = (upper ** 2 - lower ** 2 + distance ** 2) / (2 * distance);
  const out = Math.sqrt(Math.max(0, upper ** 2 - along ** 2));
  const angle = Math.atan2(by - ay, bx - ax);
  return [
    ax + Math.cos(angle) * along + Math.sin(angle) * out * bend,
    ay + Math.sin(angle) * along - Math.cos(angle) * out * bend,
  ];
}

/** Keeps the end of a leg within reach of the body, and never folded up through it. */
function within([ax, ay], [bx, by], length, progress) {
  const folded = progress <= 1 ? 0.3 : lerp(0.3, 0.56, Math.sin(Math.PI * (progress - 1)) ** 0.6);
  const [dx, dy] = [bx - ax, Math.max(by - ay, length * 0.3)];
  const distance = Math.hypot(dx, dy);
  const scale = Math.min(length * 0.985, Math.max(length * folded, distance)) / distance;
  return [ax + dx * scale, ay + dy * scale];
}

/** Points along the back from hip to shoulder, arched when the legs are gathered. */
function spine(hip, shoulder, arch, steps = 6) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const s = i / steps;
    return [lerp(hip[0], shoulder[0], s), lerp(hip[1], shoulder[1], s) - Math.sin(Math.PI * s) * arch];
  });
}

const COATS = {
  day: {
    cat: "#cf9f5c", "cat-far": "#a87a44", "cat-pale": "#f3e6cf", "cat-spot": "#38251a", "cat-ear": "#4a3324", eye: "#c98a2b",
    fawn: "#bd8450", "fawn-far": "#93633d", "fawn-pale": "#f5ebdd", band: "#33211a", face: "#8c5733",
    ink: "#1f1511", shade: "#4a2a14", light: "#fff0cf", horn: "#2e2420", ridge: "#7a675a",
  },
  night: {
    cat: "#574631", "cat-far": "#392e23", "cat-pale": "#6d6357", "cat-spot": "#17100c", "cat-ear": "#201713", eye: "#b9a05e",
    fawn: "#5a4433", "fawn-far": "#3c2e24", "fawn-pale": "#70675d", band: "#120c09", face: "#40291b",
    ink: "#0b0706", shade: "#080504", light: "#7d7a74", horn: "#120e0c", ridge: "#3d3631",
  },
};

/** One frame being drawn. Parts are filled, then shaded inside their own outline. */
class Sheet {
  constructor(coat) {
    this.coat = coat;
    this.parts = [];
    this.clips = [];
  }
  fill(d, colour, opacity = 1) {
    this.parts.push(`<path d="${d}" fill="${this.coat[colour]}" opacity="${opacity}"/>`);
  }
  /** Paints inside an outline: [path, colour, opacity, softness]. */
  inside(d, paints) {
    const id = `c${this.clips.length}`;
    this.clips.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);
    this.parts.push(`<g clip-path="url(#${id})">${paints
      .map(([path, colour, opacity, soft]) => `<path d="${path}" fill="${this.coat[colour]}" opacity="${opacity}"${soft ? ` filter="url(#s${String(soft).replace(".", "_")})"` : ""}/>`)
      .join("")}</g>`);
  }
  svg() {
    const softness = [0.5, 1, 1.6, 2.4].map((size) => `<filter id="s${String(size).replace(".", "_")}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${size}"/></filter>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL.width * DETAIL * 3}" height="${CELL.height * DETAIL * 3}" viewBox="${-CELL.x} ${-CELL.y} ${CELL.width} ${CELL.height}"><defs>${softness.join("")}${this.clips.join("")}${EDGE}</defs><g filter="url(#edge)">${this.parts.join("")}</g></svg>`;
  }
}

const blob = (x, y, rx, ry, angle = 0) =>
  outline(Array.from({ length: 8 }, (_, i) => {
    const [px, py] = [Math.cos((i / 8) * TURN) * rx, Math.sin((i / 8) * TURN) * ry];
    const [c, s] = polar(1, angle);
    return [x + px * c - py * s, y + px * s + py * c];
  }));

/** A place along a chain of bones (2.5 is halfway along the third), and which way is forwards from it. */
function along(chain, at) {
  const i = Math.min(chain.length - 2, Math.floor(at));
  const t = at - i;
  const way = (k) => {
    const [a, b] = [chain[k], chain[k + 1]];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  };
  let [dx, dy] = way(i);
  // Skin turns the corner of a joint gradually.
  const blend = (k, weight) => {
    const [ox, oy] = way(k);
    [dx, dy] = [dx + ox * weight, dy + oy * weight];
  };
  if (t < 0.3 && i > 0) blend(i - 1, 1 - t / 0.3);
  if (t > 0.7 && i < chain.length - 2) blend(i + 1, (t - 0.7) / 0.3);
  const length = Math.hypot(dx, dy) || 1;
  return { point: [lerp(chain[i][0], chain[i + 1][0], t), lerp(chain[i][1], chain[i + 1][1], t)], front: [dy / length, -dx / length] };
}
const beside = (chain, at, out) => {
  const { point, front } = along(chain, at);
  return [point[0] + front[0] * out, point[1] + front[1] * out];
};

/** Skin over a chain of bones: each row is [place, how far out in front, how far out behind]. The top end is rounded. */
function skin(chain, rows, top = 0) {
  const { point, front } = along(chain, 0);
  const crown = top ? [[point[0] + front[1] * top, point[1] - front[0] * top]] : [];
  return outline([...crown, ...rows.map(([at, out]) => beside(chain, at, out)), ...[...rows].reverse().map(([at, , behind]) => beside(chain, at, -behind))]);
}

function bones(root, foot, { upper, lower, pastern, bend }) {
  const tilt = roll(foot.progress);
  const ankle = within(root, add([foot.x, foot.y], polar(pastern, tilt)), upper + lower, foot.progress);
  const [ox, oy] = polar(pastern, tilt);
  return { chain: [root, joint(root, ankle, upper, lower, bend), ankle, [ankle[0] - ox, ankle[1] - oy]], bent: Math.max(-6, (tilt + 98) * 0.95) };
}

/** Turns a shape drawn around (0, 0) and moves it into place. */
const place = (points, [x, y], degrees) => {
  const [c, s] = polar(1, degrees);
  return points.map(([px, py]) => [x + px * c - py * s, y + px * s + py * c]);
};

const PAW = [[-3, -2.6], [0, -3.6], [3, -2.9], [5.6, -1], [6, 0.9], [3.6, 1.7], [0, 1.5], [-2.9, 0.9]];
const HOOF = [[-1.7, -2.4], [1.4, -2.7], [3, -0.4], [4, 1.3], [0.8, 1.6], [-1.7, 1.2]];

const CAT_HIND = [[0, 7, 8], [0.28, 9.6, 10.4], [0.55, 8.6, 8], [0.85, 6, 4.4], [1.02, 5.2, 4], [1.2, 4.2, 6.2], [1.45, 3, 4.8], [1.75, 2.2, 2.6], [1.96, 2.2, 3.7], [2.12, 2.2, 2.8], [2.5, 1.9, 1.9], [2.95, 2.1, 1.9]];
const CAT_FORE = [[0, 5.4, 6.4], [0.32, 6.6, 7.8], [0.68, 4.6, 6.2], [0.95, 3.6, 5], [1.15, 4.6, 4], [1.4, 3.8, 3.1], [1.75, 2.6, 2.3], [2, 2.7, 2.2], [2.45, 2.2, 2.2], [2.95, 2.2, 1.9]];
const DEER_HIND = [[0, 5.4, 6.4], [0.3, 7.4, 8.4], [0.62, 5.8, 5.6], [0.93, 4, 2.9], [1.18, 3, 4.1], [1.5, 1.8, 2.6], [1.85, 1.5, 2], [1.97, 1.7, 2.7], [2.14, 1.5, 1.7], [2.5, 1.05, 1.15], [2.8, 1.25, 1.35], [2.96, 1.1, 1.2]];
const DEER_FORE = [[0, 4.2, 5], [0.36, 4.8, 5.8], [0.78, 3, 3.8], [0.98, 2.3, 3], [1.2, 2.7, 2.3], [1.55, 1.8, 1.7], [1.9, 1.8, 1.5], [2.02, 1.9, 1.5], [2.2, 1.3, 1.3], [2.5, 1, 1.1], [2.8, 1.25, 1.35], [2.96, 1.1, 1.2]];

function drawLeg(sheet, { chain, bent }, rows, { colour, end, endColour, far, spots = [], body }) {
  const d = skin(chain, rows, rows[0][2] * 0.75);
  const foot = outline(place(end, chain[3], bent));
  const strip = (side, from, to, width) =>
    limb(rows.filter(([at]) => at >= from && at <= to).map(([at, front, behind], i, all) => [...beside(chain, at, side > 0 ? front * 0.75 : -behind * 0.75), i === 0 || i === all.length - 1 ? 0.6 : width * (at < 1 ? 1.7 : 1)]));
  if (body) {
    // The fold of skin where the limb slides over the body.
    sheet.inside(body, [[limb([[...beside(chain, 0.1, rows[1][1] + 1), 1], [...beside(chain, 0.5, rows[2][1] + 2), 5], [...beside(chain, 0.95, rows[3][1] + 2), 3]]), "shade", 0.42, 1.6]]);
  }
  sheet.fill(foot, endColour ?? colour);
  sheet.fill(d, colour);
  sheet.inside(d, [
    [strip(-1, 0.3, 2.9, 3), "shade", far ? 0.3 : 0.42, 1],
    [strip(1, 0.3, 2.6, 2), "light", far ? 0.1 : 0.34, 1],
    ...(far ? [[d, "shade", 0.16, 0]] : [[blob(...beside(chain, 0.42, 1), 6, 9, 60), "light", 0.2, 2.4]]),
    ...(rows === CAT_HIND || rows === DEER_HIND ? [[limb([[...beside(chain, 1.25, -1), 0.6], [...beside(chain, 1.6, -0.8), 1.3], [...beside(chain, 1.9, -1), 0.5]]), "shade", 0.35, 0.5]] : []),
    ...spots.map(([at, out, size]) => [blob(...beside(chain, at, out), size, size * 0.8, 70), "cat-spot", 0.9, 0]),
  ]);
  if (end === PAW) {
    const toe = (x) => limb(place([[x, -1.6], [x + 0.9, 0.1], [x + 0.6, 1.4]], chain[3], bent).map(([px, py]) => [px, py, 0.55]));
    sheet.inside(foot, [[toe(2.4), "shade", 0.6, 0], [toe(4), "shade", 0.6, 0], [outline(place([[-3, 0.6], [6, 0.8], [5, 2.4], [-3, 2.2]], chain[3], bent)), "shade", 0.45, 0.5]]);
  }
}

/** A repeatable scatter, so the spots stay on the same places of the coat in every frame. */
const jitter = (i, k) => {
  const value = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return value - Math.floor(value) - 0.5;
};

function cheetah(sheet, t) {
  const gathered = Math.cos(TURN * t);
  const rise = 2.4 * Math.cos(2 * TURN * t);
  const hip = [-27 + gathered * 8.5, -47 - rise + gathered * 1.5];
  const shoulder = [28 - gathered * 5, -47 - rise - gathered * 1.5];
  const back = spine(hip, shoulder, 2 + gathered * 7.5);
  const stride = 276;
  const hind = { upper: 25, lower: 25, pastern: 17, bend: 1 };
  const fore = { upper: 23, lower: 25, pastern: 9, bend: -1 };
  const hindFoot = (start) => footAt(t, { start, contact: 0.17, from: -4, stride, lift: 17, reach: 78 });
  const foreFoot = (start) => footAt(t, { start, contact: 0.17, from: 50, stride, lift: 24, reach: 66 });
  const hipJoint = add(hip, [1, 6]);
  const elbowTop = add(shoulder, [1, 9]);
  const skull = [57 + gathered * -1.5, -59.5 - rise * 0.25];

  // The tail swings against the hips, each part a little later than the one before.
  let point = add(hip, [-9, -1.5]);
  const tail = [[...add(hip, [-2, -1]), 7]];
  for (let i = 0; i < 9; i++) {
    tail.push([...point, [4.8, 3.8, 3.4, 3.2, 3.1, 3.2, 3.5, 3.8, 3.4][i]]);
    point = add(point, polar(7.4, 184 - i * 4 + Math.sin(TURN * (t - i * 0.06)) * (11 + i * 4)));
  }
  const tailShape = limb([...tail, [...point, 1.4]]);
  const ring = (at, wide) => {
    const [a, b] = [tail[at], tail[at + 1]];
    return limb([[a[0], a[1], 5], [lerp(a[0], b[0], wide), lerp(a[1], b[1], wide), 5]]);
  };

  const hindSpots = [[0.12, 3, 1.2], [0.16, -5, 1.2], [0.3, 7, 1.1], [0.34, -1, 1.3], [0.42, -7.5, 1.1], [0.52, 4.5, 1.2], [0.58, -3.2, 1.2], [0.72, 1, 1.1], [0.8, -5, 1], [0.86, 4, 1], [1.05, -0.5, 1], [1.2, -3.6, 0.9], [1.25, 1.4, 0.9], [1.42, -1.4, 0.9], [1.6, 0.5, 0.75], [1.75, -0.8, 0.7], [2.2, 0, 0.7], [2.45, 0.4, 0.6]];
  const foreSpots = [[0.2, 3.5, 1.1], [0.24, -4, 1.2], [0.42, 0.4, 1.2], [0.5, -5, 1.1], [0.62, 3, 1], [0.74, -2, 1], [0.95, 1.5, 0.95], [1.1, -1.8, 0.9], [1.25, 1.6, 0.85], [1.42, -0.8, 0.8], [1.6, 0.8, 0.7], [1.8, -0.4, 0.65]];
  const farHind = { colour: "cat-far", end: PAW, far: true, spots: hindSpots };
  drawLeg(sheet, bones(add(hipJoint, [2, 0]), hindFoot(0.2), hind), CAT_HIND, farHind);
  drawLeg(sheet, bones(add(elbowTop, [2, 0]), foreFoot(0.68), fore), CAT_FORE, { ...farHind, spots: foreSpots });

  sheet.fill(tailShape, "cat");
  sheet.inside(tailShape, [
    [limb(tail.map(([x, y, w]) => [x, y + w * 0.4, w * 0.5])), "shade", 0.4, 0.5],
    ...[[2, 0.2], [4, 0.24], [5, 0.3], [6, 0.4], [7, 0.45]].map(([at, wide]) => [ring(at, wide), "cat-spot", 0.92, 0]),
    [limb([[...point, 3], [lerp(tail[9][0], point[0], 0.45), lerp(tail[9][1], point[1], 0.45), 5]]), "cat-pale", 0.95, 0],
  ]);

  const neckBase = [lerp(shoulder[0], skull[0], 0.42), lerp(shoulder[1], skull[1], 0.48) + 1];
  const neckTop = [lerp(shoulder[0], skull[0], 0.76), lerp(shoulder[1], skull[1], 0.82) + 0.6];
  const chain = [add(hip, [-9, 3]), ...back.slice(1), neckBase, neckTop, add(skull, [-3, 0.5])];
  const loin = 1 + gathered * 0.12;
  const rows = [[0, 4, 5], [0.45, 7.4, 13], [1, 7.4, 13 * loin], [2, 7, 11 * loin], [3, 7, 11.4], [4, 7.4, 14.4], [5, 8.4, 18], [5.7, 9, 18.6], [6.2, 9, 16.4], [6.7, 8, 12.4], [7.4, 6.6, 8.2], [8, 5.6, 6.6], [8.9, 5.6, 5.4]];
  const body = skin(chain, rows);
  const under = (from, to, depth, width) => limb(rows.filter(([at]) => at >= from && at <= to).map(([at, , below], i, all) => [...beside(chain, at, -below * depth), i === 0 || i === all.length - 1 ? 1 : width]));
  const over = (from, to, height, width) => limb(rows.filter(([at]) => at >= from && at <= to).map(([at, above], i, all) => [...beside(chain, at, above * height), i === 0 || i === all.length - 1 ? 0.8 : width]));
  const spots = [];
  for (let row = 0; row < 6; row++) for (let i = 0; i < 19; i++) {
    const at = 0.4 + i * 0.43 + (row % 2) * 0.215 + jitter(i, row) * 0.2;
    if (at > 8.3) continue;
    const near = rows.findIndex(([place]) => place > at);
    const [low, high] = [rows[near - 1], rows[near]];
    const t2 = (at - low[0]) / (high[0] - low[0]);
    const [above, below] = [lerp(low[1], high[1], t2), lerp(low[2], high[2], t2)];
    const out = above * 0.8 - row * 4.1 + jitter(row, i) * 1.8;
    if (out < -below * 0.72) continue;
    const size = (at > 6.8 ? 0.8 : 1.22) + jitter(i + 40, row) * 0.45;
    spots.push([blob(...beside(chain, at, out), size * 1.05, size * 0.95, jitter(i, row + 9) * 60), "cat-spot", 0.92, 0]);
  }
  sheet.fill(body, "cat");
  sheet.inside(body, [
    [under(0.45, 8.9, 0.98, 8), "cat-pale", 0.95, 1.6],
    [under(1, 6.2, 1.02, 5), "shade", 0.4, 1.6],
    [over(0.45, 8, 0.7, 4), "light", 0.5, 1.6],
    [blob(...beside(chain, 4.4, -4), 13, 7, 8), "light", 0.2, 2.4],
    [blob(...beside(chain, 2.1, -4), 7, 5, 0), "shade", 0.24, 2.4],
    [blob(...beside(chain, 5.6, 1), 5, 9, 28), "light", 0.3, 1.6],
    [limb([[...beside(chain, 5.2, 7), 1], [...beside(chain, 4.95, 0), 2.6], [...beside(chain, 5.2, -9), 1]]), "shade", 0.34, 1],
    [limb([[...beside(chain, 6.3, 4), 1], [...beside(chain, 6.5, -3), 3], [...beside(chain, 6.2, -11), 1]]), "shade", 0.28, 1.6],
    ...spots,
  ]);

  const near = { colour: "cat", end: PAW, body };
  drawLeg(sheet, bones(hipJoint, hindFoot(0.12), hind), CAT_HIND, { ...near, spots: hindSpots });
  drawLeg(sheet, bones(elbowTop, foreFoot(0.59), fore), CAT_FORE, { ...near, spots: foreSpots });

  const at = (...points) => points.map(([x, y, w]) => (w === undefined ? add(skull, [x, y]) : [...add(skull, [x, y]), w]));
  sheet.fill(outline(at([-5.6, -5.4], [-5.8, -8.4], [-3.6, -9.8], [-1.4, -8.2], [-1.2, -5.4])), "cat-ear");
  const face = outline(at([-6.5, -3.4], [-3.4, -6.6], [0.4, -7], [3.4, -5.6], [5.6, -3.4], [8.6, -2], [10.7, -0.9], [11.3, 0.7], [10.6, 2.6], [8.6, 4.1], [5.6, 4.6], [2, 5.8], [-2.6, 6], [-6.4, 4.6]));
  sheet.fill(face, "cat");
  sheet.inside(face, [
    [outline(at([4.6, 1], [8, 0.2], [11.6, 1], [11, 5], [4, 6.4], [-6, 7.4], [-5, 4.4], [1, 3.6])), "cat-pale", 0.95, 0.5],
    [limb(at([-5, -5, 1], [-1, -6, 2.4], [4, -4.4, 1.6], [8, -1.8, 0.6])), "light", 0.5, 0.5],
    [blob(...at([0.6, 2])[0], 3.4, 2.4), "light", 0.25, 1],
    [limb(at([-6, 6, 2], [0, 6.4, 2.4], [7, 4.8, 1])), "shade", 0.35, 0.5],
    [blob(...at([4.1, -2])[0], 1.9, 1.3, 20), "cat-pale", 0.8, 0.5],
    ...[[-4, -4, 0.55], [-1.8, -5, 0.5], [-1.4, -2.8, 0.5], [-3.6, -1.4, 0.55], [0.8, -4.8, 0.45], [-1, 0, 0.45], [-3.8, 1.4, 0.5]].map(([x, y, size]) => [blob(...at([x, y])[0], size, size), "cat-spot", 0.85, 0]),
    [blob(...at([4, -1.7])[0], 1.35, 1.05, 15), "ink", 1, 0],
    [blob(...at([4.1, -1.75])[0], 0.75, 0.75), "eye", 1, 0],
    [blob(...at([4.3, -1.75])[0], 0.36, 0.4), "ink", 1, 0],
    [limb(at([4.8, -1.2, 0.9], [6, 0.4, 1], [6.5, 2.2, 0.95], [6.2, 3.8, 0.6])), "ink", 0.95, 0],
    [outline(at([9.4, -1.8], [11.6, -1.2], [11.6, 0.7], [10, 0.2])), "ink", 0.95, 0],
    [limb(at([10.8, 0.8, 0.4], [9.6, 2.2, 0.6], [7.4, 2.9, 0.4])), "ink", 0.8, 0],
  ]);
  sheet.fill(outline(at([-3.6, -5.2], [-4.4, -8], [-2.6, -9.6], [-0.2, -8.4], [0.4, -5.6])), "cat");
  sheet.fill(outline(at([-2.8, -5.8], [-3.4, -7.6], [-2.3, -8.6], [-0.9, -7.8], [-0.6, -6])), "cat-ear", 0.85);
}

function gazelle(sheet, t) {
  const gathered = Math.cos(TURN * t);
  const rise = 3 * Math.cos(2 * TURN * t);
  const hip = [-20 + gathered * 4, -51 - rise];
  const shoulder = [18 - gathered * 2.5, -51.5 - rise - gathered * 1.5];
  const back = spine(hip, shoulder, 1 + gathered * 3.2);
  const stride = 257;
  const hind = { upper: 20, lower: 23, pastern: 22, bend: 1 };
  const fore = { upper: 19, lower: 21, pastern: 18, bend: -1 };
  const hindFoot = (start) => footAt(t, { start, contact: 0.15, from: 2, stride, lift: 20, reach: 74 });
  const foreFoot = (start) => footAt(t, { start, contact: 0.15, from: 37, stride, lift: 27, reach: 54 });
  const hipJoint = add(hip, [0, 4]);
  const elbowTop = add(shoulder, [0, 7]);
  const skull = [38.5 - gathered, -78 - rise * 0.45];
  const flick = Math.sin(TURN * t) * 3;

  const far = { colour: "fawn-far", end: HOOF, endColour: "ink", far: true };
  drawLeg(sheet, bones(add(hipJoint, [2, 0]), hindFoot(0.19), hind), DEER_HIND, far);
  drawLeg(sheet, bones(add(elbowTop, [2, 0]), foreFoot(0.67), fore), DEER_FORE, far);
  sheet.fill(limb([[...add(hip, [-7, -1]), 2.4], [...add(hip, [-11.5, -4 + flick]), 3.2], [...add(hip, [-17, -4 + flick * 2]), 2.6], [...add(hip, [-20, -3 + flick * 2.2]), 0.6]]), "ink");

  const neckBase = [lerp(shoulder[0], skull[0], 0.36), lerp(shoulder[1], skull[1], 0.3) + 1];
  const neckMid = [lerp(shoulder[0], skull[0], 0.66), lerp(shoulder[1], skull[1], 0.64) + 0.6];
  const chain = [add(hip, [-8, 4]), ...back.slice(1), neckBase, neckMid, add(skull, [-1, 1.4])];
  const rows = [[0, 4, 4], [0.45, 7, 11], [1, 7.4, 12.6], [2, 7, 12.4], [3, 6.8, 13], [4, 7, 14.4], [5, 7.6, 16], [5.8, 8, 15.4], [6.3, 7.6, 12.4], [6.7, 6.6, 8.6], [7.3, 5, 5.4], [8, 3.9, 4], [8.9, 3.5, 3.6]];
  const body = skin(chain, rows);
  const band = (from, to, middle, width) => limb(rows.filter(([at]) => at >= from && at <= to).map(([at, , below], i, all) => [...beside(chain, at, -below * middle), i === 0 || i === all.length - 1 ? 0.8 : width]));
  sheet.fill(body, "fawn");
  sheet.inside(body, [
    [band(1, 6.3, 0.95, 7.4), "fawn-pale", 1, 0.5],
    [band(1, 6.3, 0.42, 4.4), "band", 0.95, 0.5],
    [band(1, 6.3, 1.06, 3.4), "shade", 0.35, 1],
    [blob(...beside(chain, 0.15, -4), 3.6, 6, 10), "fawn-pale", 1, 0.5],
    [limb([[...beside(chain, 0.55, -1), 0.6], [...beside(chain, 0.5, -6), 1.3], [...beside(chain, 0.6, -11), 0.5]]), "band", 0.85, 0],
    [limb(rows.filter(([at]) => at >= 0.45 && at <= 6.7).map(([at, above], i) => [...beside(chain, at, above * 0.72), i ? 3.4 : 1])), "light", 0.42, 1.6],
    [limb([[...beside(chain, 6.7, -7.6), 1], [...beside(chain, 7.3, -4.8), 3.4], [...beside(chain, 8, -3.6), 2.8], [...beside(chain, 8.8, -3.2), 1]]), "fawn-pale", 0.95, 0.5],
    [limb([[...beside(chain, 6.7, 5), 0.8], [...beside(chain, 7.4, 3.6), 2], [...beside(chain, 8.6, 2.6), 0.8]]), "light", 0.4, 1],
    [blob(...beside(chain, 5.5, -1), 4.4, 8, 24), "light", 0.24, 1.6],
    [limb([[...beside(chain, 6.35, 5), 0.8], [...beside(chain, 6.35, -3), 2.8], [...beside(chain, 6, -11), 0.8]]), "shade", 0.3, 1],
  ]);
  const near = { colour: "fawn", end: HOOF, endColour: "ink", body };
  drawLeg(sheet, bones(hipJoint, hindFoot(0.12), hind), DEER_HIND, near);
  drawLeg(sheet, bones(elbowTop, foreFoot(0.6), fore), DEER_FORE, near);

  // Ears and horns lie back at speed.
  const at = (...points) => place(points, skull, 6).map((spot, i) => (points[i][2] === undefined ? spot : [...spot, points[i][2]]));
  const horn = (dx, colour) => limb(at([1.6 + dx, -3.2, 2.5], [0.6 + dx, -8, 2.2], [-3 + dx, -13, 1.8], [-6.4 + dx, -17.4, 1.3], [-6.6 + dx, -21.6, 0.5]));
  sheet.fill(horn(1.8), "horn", 0.85);
  sheet.fill(outline(at([-1, -3], [-4.4, -6.2], [-9.4, -7.4], [-7.6, -4], [-3, -1.6])), "fawn-far");
  const face = outline(at([-4.2, -2.2], [-1.4, -4.5], [2.2, -4.3], [5.4, -2.6], [9.6, -0.9], [13.6, 0.8], [15.5, 2.4], [15.2, 4.2], [13, 5], [9.4, 4.5], [5.6, 5], [2, 5.8], [-1.8, 5], [-4, 2.4]));
  sheet.fill(face, "fawn");
  sheet.inside(face, [
    [limb(at([1, -4, 1.4], [6, -2, 2], [11, 0, 1.8], [14, 1.4, 0.8])), "face", 0.9, 0.5],
    [limb(at([1.6, -1.4, 0.8], [6, 0.4, 1.7], [10.4, 1.9, 1.5], [13.6, 3, 0.8])), "fawn-pale", 0.95, 0],
    [limb(at([4.2, 0.8, 0.6], [7.4, 2.3, 1.5], [11, 3.4, 1.1], [13, 3.9, 0.4])), "band", 0.9, 0],
    [limb(at([-2, 5.4, 1.4], [4, 5.4, 2.4], [10, 5, 1.8], [14, 5, 0.8])), "fawn-pale", 0.9, 0.5],
    [blob(...at([-0.6, 1.8])[0], 2.6, 2.4), "light", 0.25, 1],
    [blob(...at([2.8, -1.1])[0], 1.5, 1.2, 20), "ink", 1, 0],
    [blob(...at([3.1, -1.5])[0], 0.36, 0.3), "light", 0.95, 0],
    [outline(at([13.9, 0.6], [16.4, 2], [16, 3.7], [14.4, 2.8])), "ink", 0.95, 0],
    [limb(at([14.8, 4, 0.3], [12.6, 4.3, 0.5], [11, 4, 0.3])), "ink", 0.7, 0],
  ]);
  const ear = outline(at([-0.8, -3], [-3.6, -4.8], [-9, -4.6], [-11.4, -3], [-8, -1.6], [-3, -0.8]));
  sheet.fill(ear, "fawn");
  sheet.inside(ear, [[limb(at([-2.4, -2.6, 0.8], [-6, -2.8, 1.7], [-10, -2.9, 0.5])), "fawn-pale", 0.8, 0.5], [limb(at([-3, -1.2, 0.5], [-8, -1.6, 0.9], [-11, -2.8, 0.4])), "shade", 0.5, 0.5]]);
  const front = horn(0);
  sheet.fill(front, "horn");
  sheet.inside(front, [[1.4, -4.6], [1.1, -6.2], [0.5, -7.9], [-0.6, -9.6], [-1.8, -11.3], [-3.1, -13], [-4.3, -14.6]].map(([x, y]) => [limb(at([x - 1.6, y - 0.5, 0.45], [x + 1.6, y + 0.3, 0.45])), "ridge", 0.9, 0]));
}

const folder = fileURLToPath(new URL("../public/chase/", import.meta.url));
mkdirSync(folder, { recursive: true });
const [width, height] = [CELL.width * DETAIL, CELL.height * DETAIL];
await Promise.all(Object.entries(COATS).flatMap(([time, coat]) => Object.entries({ cheetah, gazelle }).map(async ([name, draw]) => {
  const frames = await Promise.all(Array.from({ length: FRAMES }, (_, i) => {
    const sheet = new Sheet(coat);
    draw(sheet, i / FRAMES);
    return sharp(Buffer.from(sheet.svg())).resize(width, height, { kernel: "lanczos3" }).png().toBuffer();
  }));
  const { size } = await sharp({ create: { width: width * FRAMES, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(frames.map((input, i) => ({ input, left: i * width, top: 0 })))
    .modulate(LIGHT[time])
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(`${folder}${name}-${time}.webp`);
  console.log(`public/chase/${name}-${time}.webp: ${(size / 1024).toFixed(1)} KB`);
})));
