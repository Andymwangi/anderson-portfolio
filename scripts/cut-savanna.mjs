/**
 * Prepares the savannah paintings for the page and cuts the animals off their green sheet.
 * Run: node scripts/cut-savanna.mjs <folder with savanna-day, -night, -cover and -animals .jpeg>
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const to = path.resolve(import.meta.dirname, "../public/savanna");
mkdirSync(to, { recursive: true });

/** Where each animal is on the sheet. A head or tail is cut off its body so it can turn. */
const ANIMALS = {
  "gazelle-grazing": { box: [38, 218, 250, 190], head: (x, y) => x < 135 - (y - 235) * 0.2, tail: (x, y) => x > 270 && y < 300 },
  "gazelle-alert": { night: true, box: [304, 124, 236, 284], head: (x, y) => x < 395 && y < 262 - (x - 335) * 0.6, tail: (x, y) => x > 521 && y < 305 },
  giraffe: { night: true, box: [538, 70, 236, 340], head: (x, y) => y < 232 - (x - 620) * 0.75, tail: (x, y) => x > 750 && y < 345 },
  zebra: { night: true, box: [792, 166, 252, 242], head: (x, y) => x < 900 && y < 275 - (x - 835) * 0.9, tail: (x, y) => x > 1020 && y < 345 },
  warthog: { box: [1052, 215, 262, 194], head: (x, y) => x < 1150 - (y - 225) * 0.14, tail: (x, y) => x > 1290 && y < 345 },
  "gazelle-asleep": { box: [50, 476, 222, 182] },
  "giraffe-asleep": { box: [542, 486, 274, 176] },
  "zebra-asleep": { box: [806, 498, 242, 160] },
  "warthog-asleep": { box: [1062, 536, 250, 118] },
};

const sheet = await sharp(path.join(from, "savanna-animals.jpeg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });

const MOONLIT = { brightness: 0.62, saturation: 0.6 };

async function cut(name, [left, top, width, height], keep, night = false) {
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = sheet.data.subarray(((top + y) * sheet.info.width + left + x) * 3);
      const green = g - Math.max(r, b);
      const alpha = keep(left + x, top + y) ? Math.min(1, Math.max(0, 1 - (green - 12) / 130)) : 0;
      // The feet fade into the grass.
      const ground = Math.min(1, (height - y) / (height * 0.09));
      pixels.set([r, Math.min(g, Math.max(r, b)), b, Math.round(alpha * ground * 255)], (y * width + x) * 4);
    }
  }
  await sharp(pixels, { raw: { width, height, channels: 4 } }).modulate(night ? MOONLIT : {}).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(path.join(to, `${name}.webp`));
}

for (const [name, { box, head, tail, night }] of Object.entries(ANIMALS)) {
  if (!head) {
    await cut(name, box, () => true, true);
    continue;
  }
  // The body runs a little way under both, so no gap opens when they turn.
  const body = (x, y) => !(head(x + 7, y + 7) && head(x, y)) && !(tail(x - 3, y) && tail(x, y));
  for (const [part, keep] of Object.entries({ head, tail, body })) {
    await cut(`${name}-${part}`, box, keep);
    if (night) await cut(`${name}-${part}-night`, box, keep, true);
  }
}

for (const [name, colour] of [["day", 1.14], ["night", 1]]) {
  await sharp(path.join(from, `savanna-${name}.jpeg`))
    .extract({ left: 8, top: 5, width: 1328, height: 747 })
    .resize(1920, 1080, { fit: "fill", kernel: "lanczos3" })
    .modulate({ saturation: colour })
    .sharpen({ sigma: 0.8, m1: 0.4, m2: 1.2 })
    .webp({ quality: 78, effort: 6 })
    .toFile(path.join(to, `${name}.webp`));
}
await sharp(path.join(from, "savanna-cover.jpeg"))
  .extract({ left: 10, top: 10, width: 1473, height: 618 })
  .modulate({ saturation: 1.1 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(to, "cover.jpg"));
