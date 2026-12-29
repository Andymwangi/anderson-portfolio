/**
 * Turns the painted giraffe, zebra and crab into strips of moving frames, made only from the paint on their sheets.
 * Run: node scripts/walk.mjs <folder with savanna-animals.jpeg and ocean-beach.jpeg>
 *
 * Every leg is bent smoothly at the hip and the knee, so no joint opens. A foot on the ground is carried back at the
 * walking speed, then lifted and swung forward. The strides printed at the end are used in components/savanna.tsx.
 */
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const to = path.resolve(import.meta.dirname, "../public");
/** How finely the paint is sampled before it is moved. */
const FINE = 4;
const STANCE = 0.62;
const smooth = (from, to, value) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const turn = ([x, y], [cx, cy], angle) => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
};
/** The x of a dividing line through the points at height y. */
const lineAt = (points, y) => {
  const i = Math.min(points.length - 2, Math.max(0, points.findIndex(([, at]) => at > y) - 1));
  const [[ax, ay], [bx, by]] = [points[i], points[i + 1]];
  return ax + (bx - ax) * Math.min(1, Math.max(0, (y - ay) / (by - ay)));
};

async function paint(sheet, [left, top, width, height]) {
  const { data, info } = await sharp(path.join(from, `${sheet}.jpeg`)).extract({ left, top, width, height })
    .resize(width * FINE, height * FINE, { kernel: "cubic" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const dots = [];
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const [r, g, b] = data.subarray((y * info.width + x) * 3);
      const alpha = Math.min(1, Math.max(0, 1 - (g - Math.max(r, b) - 12) / 130));
      if (alpha > 0.02) dots.push({ x: left + (x + 0.5) / FINE, y: top + (y + 0.5) / FINE, r, g: Math.min(g, Math.max(r, b)), b, alpha });
    }
  }
  return dots;
}

/** Draws layers of moved dots over each other into one frame. */
function draw(layers, [left, top, width, height]) {
  const out = new Float32Array(width * height * 4);
  for (const dots of layers) {
    const sum = new Float32Array(width * height * 4);
    for (const { at: [x, y], r, g, b, alpha } of dots) {
      const [col, row] = [Math.floor(x - left), Math.floor(y - top)];
      if (col < 0 || row < 0 || col >= width || row >= height) continue;
      const i = (row * width + col) * 4;
      sum[i] += r * alpha;
      sum[i + 1] += g * alpha;
      sum[i + 2] += b * alpha;
      sum[i + 3] += alpha;
    }
    for (let i = 0; i < sum.length; i += 4) {
      if (!sum[i + 3]) continue;
      const cover = Math.min(1, sum[i + 3] / (FINE * FINE * 0.9));
      for (let c = 0; c < 3; c++) out[i + c] = (sum[i + c] / sum[i + 3]) * cover + out[i + c] * (1 - cover);
      out[i + 3] = cover + out[i + 3] * (1 - cover);
    }
  }
  const pixels = Buffer.alloc(out.length);
  for (let i = 0; i < out.length; i += 4) {
    const alpha = out[i + 3];
    for (let c = 0; c < 3; c++) pixels[i + c] = alpha ? Math.min(255, out[i + c] / alpha) : 0;
    pixels[i + 3] = alpha * 255;
  }
  return sharp(pixels, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

/** Frames are stored at half the size of the sheet, which is still larger than they are shown. */
async function strip(file, frames, [, , width, height]) {
  const small = await Promise.all(frames.map((frame) => sharp(frame).resize(width / 2, height / 2, { kernel: "lanczos3" }).png().toBuffer()));
  await sharp({ create: { width: (width / 2) * frames.length, height: height / 2, channels: 4, background: "#0000" } })
    .composite(small.map((input, i) => ({ input, left: (i * width) / 2, top: 0 })))
    .webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(path.join(to, `${file}.webp`));
}

/** `hip` is where a leg leaves the body. Legs are listed as far fore, near fore, far hind, near hind. */
const WALKERS = {
  giraffe: {
    box: [538, 70, 236, 340], frame: [518, 66, 270, 344], frames: 20, swing: 0.23, fold: [0.6, 0.34], belly: [670, 705], ground: 400,
    fore: [[634, 262], [648, 295], [650, 340], [646, 402]], hind: [[711, 280], [727, 307], [732, 325], [724, 402]], middle: 685, tail: 752,
    legs: [{ hip: [637, 276], knee: 335 }, { hip: [657, 284], knee: 337 }, { hip: [706, 282], knee: 324 }, { hip: [731, 286], knee: 322 }],
    neck: { joint: [652, 212], part: ({ x, y }) => 232 - (x - 620) * 0.75 - y },
  },
  zebra: {
    box: [792, 166, 252, 242], frame: [774, 162, 286, 246], frames: 16, swing: 0.27, fold: [0.7, 0.4], belly: [910, 974], ground: 400,
    fore: [[886, 300], [887, 402]], hind: [[981, 294], [997, 322], [998, 360], [989, 402]], middle: 935, tail: 1021,
    legs: [{ hip: [873, 307], knee: 348 }, { hip: [898, 311], knee: 352 }, { hip: [977, 304], knee: 334 }, { hip: [1003, 310], knee: 335 }],
    neck: { joint: [870, 245], part: ({ x, y }) => (x < 900 ? 275 - (x - 835) * 0.9 - y : -99) },
  },
};
/** When each foot lands, in shares of a stride: near hind, near fore, far hind, far fore. */
const LANDS = [0.75, 0.25, 0.5, 0];

for (const [name, { box, frame, frames, swing, fold, ground, belly, fore, hind, middle, tail, legs, neck }] of Object.entries(WALKERS)) {
  const dots = await paint("savanna-animals", box);
  const parts = [[], [], [], [], []];
  for (const dot of dots) {
    const leg = dot.x < middle ? (dot.x < lineAt(fore, dot.y) ? 0 : 1) : dot.x < lineAt(hind, dot.y) ? 2 : 3;
    parts[(dot.x > tail && dot.y < 347) || dot.y < legs[leg].hip[1] || (dot.y < 322 && dot.x > belly[0] && dot.x < belly[1]) ? 4 : leg].push(dot);
  }
  const drawn = [];
  for (let i = 0; i < frames; i++) {
    const time = i / frames;
    const bob = Math.cos(time * Math.PI * 4) * 0.9;
    const moved = parts.map((part, leg) => {
      if (leg === 4) {
        const nod = Math.sin(time * Math.PI * 4 + 0.6) * 0.022;
        return part.map((dot) => {
          const [x, y] = turn([dot.x, dot.y], neck.joint, nod * smooth(-14, 26, neck.part(dot)));
          return { ...dot, at: [x, y + bob] };
        });
      }
      const { hip, knee } = legs[leg];
      const t = (time - LANDS[leg] + 1) % 1;
      // The animals face left, so a foot lands ahead at -1 and leaves the ground behind at 1.
      const down = t < STANCE;
      const u = down ? t / STANCE : (t - STANCE) / (1 - STANCE);
      const reach = down ? -1 + 2 * u : 1 - 2 * smooth(0, 1, u);
      const angle = -Math.asin(reach * Math.sin(swing));
      const bend = down ? 0 : -(Math.sin(Math.PI * u) ** 1.3) * fold[leg > 1 ? 1 : 0];
      return part.map((dot) => {
        const joint = [hip[0], knee];
        const low = turn([dot.x, dot.y], [hip[0] + (leg > 1 ? 10 : 0), joint[1]], bend * smooth(knee - 12, knee + 12, dot.y));
        const [x, y] = turn(low, hip, angle * smooth(hip[1] - 2, hip[1] + 16, dot.y));
        return { ...dot, at: [x, y + bob * (1 - smooth(hip[1], ground, dot.y))] };
      });
    });
    drawn.push(await draw([moved[0], moved[2], moved[4], moved[1], moved[3]], frame));
  }
  await strip(`savanna/${name}-walk`, drawn, frame);
  const length = ground - (legs[1].hip[1] + 8);
  console.log(name, "stride on the sheet:", ((2 * length * Math.sin(swing)) / STANCE).toFixed(1));
}

// The crab: its left half is clear on the sheet, so the right half mirrors it. A wave runs through the legs.
const CRAB = [856, 512, 240, 136];
const half = (await paint("ocean-beach", [872, 524, 104, 124])).flatMap((dot) => [dot, { ...dot, x: 1952 - dot.x, mirrored: true }]);
const isClaw = ({ x, y, mirrored }) => {
  const at = mirrored ? 1952 - x : x;
  return at > 921 && at < 973 && y > 583 + Math.max(0, at - 946) * 0.5;
};
const steps = [];
for (let i = 0; i < 8; i++) {
  const moved = half.map((dot) => {
    const from = dot.mirrored ? 1952 - dot.x : dot.x;
    const free = isClaw(dot) ? 0 : 1 - smooth(900, 934, from);
    const beat = (i / 8) * Math.PI * 2 + from / 6 + (dot.mirrored ? Math.PI : 0);
    return { ...dot, at: [dot.x + Math.cos(beat) * 10 * free, dot.y - Math.max(0, Math.sin(beat)) * 11 * free + Math.sin((i / 4) * Math.PI * 2) * 1.6 * (1 - free)] };
  });
  steps.push(await draw([moved], CRAB));
}
await strip("ocean/crab-run", steps, CRAB);
/** Standing still, with each claw on its own so it can be raised. */
const still = (keep) => draw([half.filter(keep).map((dot) => ({ ...dot, at: [dot.x, dot.y] }))], CRAB);
await strip("ocean/crab-body", [await still((dot) => !isClaw(dot))], CRAB);
await strip("ocean/crab-left", [await still((dot) => isClaw(dot) && !dot.mirrored)], CRAB);
await strip("ocean/crab-right", [await still((dot) => isClaw(dot) && dot.mirrored)], CRAB);
