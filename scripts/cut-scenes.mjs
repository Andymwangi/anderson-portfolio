/**
 * Prepares the paintings for both scenes and cuts the animals and beach objects off their green sheets.
 * Run: node scripts/cut-scenes.mjs <folder with the savanna-*.jpeg and ocean-*.jpeg originals>
 */
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const to = path.resolve(import.meta.dirname, "../public");
const MOONLIT = { brightness: 0.62, saturation: 0.6 };

/** Where each thing is on its sheet. A head or tail is cut off its body so it can turn. */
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
/** The crab hides part of the lantern on the sheet, so it is finished with a mirror image of its clear half. The crab is in scripts/walk.mjs. */
const BEACH = {
  umbrella: { box: [38, 82, 286, 278] },
  resting: { box: [352, 136, 308, 230] },
  dhow: { box: [1022, 60, 286, 298] },
  ball: { box: [576, 456, 186, 186] },
  folded: { night: true, box: [308, 396, 86, 306] },
  lantern: { box: [1022, 446, 76, 164], mirror: (x) => (x < 1060 ? 2120 - x : x) },
};

/** Folds the back of the painted chair down onto the seat: the raised back is painted out in green and drawn again lying flat. */
const LOUNGER = [684, 164, 308, 202];
const FOLDED_CHAIR = {
  left: LOUNGER[0],
  top: LOUNGER[1],
  input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="308" height="202" viewBox="0 0 1540 1010" stroke-linejoin="round" stroke-linecap="round">
    <path d="M0 0H800V424L445 512V558L44 466L0 470Z" fill="#0f0"/>
    <g stroke="#4a2f1f" stroke-width="7">
      <path d="M44 470L372 392L800 470L450 562Z" fill="#8a5a35"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${70 + i * 98} ${474 + i * 22}L${388 + i * 98} ${398 + i * 18}l62 11L${132 + i * 98} ${488 + i * 22}Z" fill="#bd8250"/>`).join("")}
      <path d="M450 478L985 590V634L450 520Z" fill="#d9ccb8"/>
      <path d="M985 590L1290 482V524L985 634Z" fill="#cbbba4"/>
      <path d="M450 456L985 568V594L450 482Z" fill="#a56c3e"/>
      <path d="M985 568L1290 460V486L985 594Z" fill="#8f5b34"/>
      <path d="M450 456L775 368L1290 460L985 568Z" fill="#8a5a35"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${460 + i * 106} ${456 + i * 22}L${776 + i * 103} ${370 + i * 18.4}l76 14L${538 + i * 106} ${472 + i * 22}Z" fill="#c48a56"/>`).join("")}
    </g>
  </svg>`),
};

const read = (name, change) => sharp(path.join(from, `${name}.jpeg`)).composite(change ? [change] : []).removeAlpha().raw().toBuffer({ resolveWithObject: true });

async function cut(sheet, file, [left, top, width, height], { keep = () => true, mirror = (x) => x, night = false, fade = false, scale = 1 }) {
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = sheet.data.subarray(((top + y) * sheet.info.width + mirror(left + x)) * 3);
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
const beach = await read("ocean-beach");
await cut(await read("ocean-beach", FOLDED_CHAIR), "ocean/lounger", LOUNGER, { night: true });
for (const [name, { box, ...how }] of Object.entries(BEACH)) await cut(beach, `ocean/${name}`, box, how);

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
