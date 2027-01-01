/**
 * Prepares the paintings for both scenes and cuts the animals and the lighthouse off their green sheets.
 * Run: node scripts/cut-scenes.mjs <folder with the savanna-*.jpeg and ocean-*.jpeg originals>
 */
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const to = path.resolve(import.meta.dirname, "../public");
const MOONLIT = { brightness: 0.62, saturation: 0.6 };

/** Where each thing is on its sheet. A head or tail is cut off its body so it can turn. */
const ANIMALS = {
  giraffe: { night: true, box: [538, 70, 236, 340], head: (x, y) => y < 232 - (x - 620) * 0.75, tail: (x, y) => x > 750 && y < 345 },
  zebra: { box: [792, 166, 252, 242], head: (x, y) => x < 900 && y < 275 - (x - 835) * 0.9, tail: (x, y) => x > 1020 && y < 345 },
  "zebra-asleep": { box: [806, 498, 242, 160] },
};
const read = (name) => sharp(path.join(from, `${name}.jpeg`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });

async function cut(sheet, file, [left, top, width, height], { keep = () => true, night = false, fade = false, scale = 1 }) {
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = sheet.data.subarray(((top + y) * sheet.info.width + left + x) * 3);
      const green = g - Math.max(r, b);
      const alpha = keep(left + x, top + y) ? Math.min(1, Math.max(0, 1 - (green - 12) / 130)) : 0;
      // The feet of the animals fade into the grass.
      const ground = fade ? Math.min(1, (height - y) / (height * 0.09)) : 1;
      pixels.set([r, Math.min(g, Math.max(r, b)), b, Math.round(alpha * ground * 255)], (y * width + x) * 4);
    }
  }
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(Math.round(width * scale))
    .modulate(night ? MOONLIT : {})
    .webp({ quality: 86, alphaQuality: 90, effort: 6 })
    .toFile(path.join(to, `${file}.webp`));
}

/** Takes the paper grain out of the smooth parts and leaves every edge as it was. The size is not changed. */
async function side(scene, name) {
  const picture = sharp(path.join(from, `${scene}-${name}.jpeg`)).extract({ left: 14, top: 20, width: 728, height: 1294 });
  const { data, info } = await picture.clone().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const soft = await picture.clone().removeAlpha().blur(1.6).raw().toBuffer();
  for (let i = 0; i < data.length; i++) {
    const detail = data[i] - soft[i];
    const kept = Math.sign(detail) * Math.max(0, Math.abs(detail) - 5 * Math.max(0, 1 - Math.abs(detail) / 16));
    data[i] = Math.min(255, Math.max(0, soft[i] + kept));
  }
  await sharp(data, { raw: info }).webp({ quality: 86, effort: 6 }).toFile(path.join(to, scene, `${name}.webp`));
}

const animals = await read("savanna-animals");
for (const [name, { box, head, tail, night }] of Object.entries(ANIMALS)) {
  if (!head) {
    await cut(animals, `savanna/${name}`, box, { night: true, fade: true });
    continue;
  }
  // The body runs a little way under both, so no gap opens when they turn.
  const body = (x, y) => !(head(x + 7, y + 7) && head(x, y)) && !(tail(x - 3, y) && tail(x, y));
  for (const [part, keep] of Object.entries({ head, tail, body })) {
    await cut(animals, `savanna/${name}-${part}`, box, { keep, fade: true });
    if (night) await cut(animals, `savanna/${name}-${part}-night`, box, { keep, fade: true, night: true });
  }
}

// It stands far away, so it is stored at a third of its size.
const lighthouse = await read("ocean-lighthouse");
for (const night of [false, true]) await cut(lighthouse, `ocean/lighthouse${night ? "-night" : ""}`, [66, 72, 624, 1160], { night, scale: 1 / 3 });

await Promise.all(["ocean", "savanna"].flatMap((scene) => ["left-day", "left-night", "right-day", "right-night"].map((name) => side(scene, name))));
for (const [name, saturation] of [["savanna/cover", 1.1], ["savanna/cover-night", 1], ["ocean/cover", 1], ["ocean/cover-night", 1]]) {
  await sharp(path.join(from, `${name.replace("/", "-")}.jpeg`))
    .extract({ left: 10, top: 10, width: 1473, height: 618 })
    .modulate({ saturation })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(to, `${name}.jpg`));
}
