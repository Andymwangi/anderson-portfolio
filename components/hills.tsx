import type { ReactNode } from "react";
import { Chase, type Wary } from "@/components/chase";
import { BLUE, FAR, FIELDS, HEIGHT, heightAt, MIDDLE, NEAR, WIDTH, type Ridge } from "@/lib/ridges";

const along = (ridge: Ridge, drop = 0) =>
  Array.from({ length: 81 }, (_, i) => {
    const x = (i / 80) * WIDTH;
    return `${x} ${(heightAt(ridge, x) + drop).toFixed(1)}`;
  }).join("L");

const hill = (ridge: Ridge) => `M${along(ridge)}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`;

/** The ploughed rows, further apart towards the front of the hill. */
function Rows({ ridge, count, width }: { ridge: Ridge; count: number; width: number }) {
  return Array.from({ length: count }, (_, i) => (
    <path
      key={i}
      d={`M${along(ridge, 14 + i * 13 + i * i * 1.6)}`}
      fill="none"
      stroke="var(--hill-row)"
      strokeWidth={width}
      strokeDasharray="190 16 90 10 260 22"
      strokeDashoffset={i * 137}
    />
  ));
}

/** Drawn by scripts/draw-savanna.mjs. `down` is how far below the ridge line something stands. */
type Plant = { art: string; x: number; down: number; size: number; flip?: boolean };

const TREES: Plant[] = [
  { art: "acacia-2", x: 62, down: 5, size: 0.62 },
  { art: "acacia-3", x: 178, down: 9, size: 1 },
  { art: "acacia-1", x: 372, down: 11, size: 1.3 },
  { art: "acacia-2", x: 492, down: 4, size: 0.7, flip: true },
  { art: "acacia-3", x: 1408, down: 4, size: 0.6 },
  { art: "acacia-1", x: 1500, down: 8, size: 0.75, flip: true },
  { art: "acacia-2", x: 1668, down: 11, size: 1.2 },
  { art: "acacia-3", x: 1826, down: 10, size: 1.15, flip: true },
];
const SHRUBS: Plant[] = [
  { art: "shrub-1", x: 24, down: 10, size: 0.8 },
  { art: "shrub-2", x: 118, down: 6, size: 0.7 },
  { art: "shrub-1", x: 268, down: 9, size: 0.9, flip: true },
  { art: "shrub-2", x: 300, down: 14, size: 1 },
  { art: "shrub-2", x: 446, down: 8, size: 0.8 },
  { art: "shrub-1", x: 1450, down: 6, size: 0.7 },
  { art: "shrub-2", x: 1556, down: 8, size: 0.9 },
  { art: "shrub-1", x: 1596, down: 10, size: 0.8, flip: true },
  { art: "shrub-2", x: 1742, down: 12, size: 1 },
  { art: "shrub-1", x: 1894, down: 9, size: 0.9 },
];
const GRASS: Plant[] = [30, 96, 158, 180, 298, 322, 398, 420, 470, 530, 1390, 1452, 1480, 1522, 1612, 1670, 1710, 1790, 1846, 1900].map((x, i) => ({
  art: `grass-${(i % 2) + 1}`,
  x,
  down: 6 + ((i * 7) % 5) * 5,
  size: 0.8 + ((i * 3) % 4) * 0.15,
  flip: i % 3 === 0,
}));

/** A moving part turns about its joint. A wary part answers to the chase, in components/chase.tsx. */
type Part = { art: string; joint?: [x: number, y: number]; move?: string; wary?: Wary };
const TAIL: Part = { art: "gazelle-tail", joint: [-27, -54], move: "hills-tail" };
const GIRAFFE_TAIL: Part = { art: "giraffe-tail", joint: [-24, -71], move: "hills-tail" };
const ZEBRA_TAIL: Part = { art: "zebra-tail", joint: [-29, -51], move: "hills-tail" };
const LYING: Part[] = [
  { art: "gazelle-lying-tail", joint: [-30, -13], move: "hills-tail" },
  { art: "gazelle-lying", joint: [0, 0], move: "hills-breathe" },
];
/** By day they feed and look about. By night they lie down, and one of each herd keeps watch. */
const SPECIES = {
  watching: {
    day: [TAIL, { art: "gazelle-alert", joint: [16, -50], move: "hills-look" }, { art: "gazelle-body" }],
    night: [{ art: "gazelle-awake", joint: [18, -17], move: "hills-look" }, ...LYING],
  },
  grazing: {
    day: [TAIL, { art: "gazelle-graze", joint: [15, -51], move: "hills-graze", wary: "graze" }, { art: "gazelle-body" }],
    night: [
      { art: "gazelle-asleep", joint: [15, -18], wary: "asleep" },
      { art: "gazelle-awake", joint: [18, -17], wary: "awake" },
      ...LYING,
    ],
  },
  warthog: {
    day: [
      { art: "hog-tail", joint: [-28, -34], move: "hills-tail" },
      { art: "hog-body" },
      { art: "hog-head", joint: [14, -34], move: "hills-graze" },
    ],
    night: [{ art: "hog-lying-tail" }, { art: "hog-lying", joint: [0, 0], move: "hills-breathe" }, { art: "hog-asleep" }],
  },
  giraffe: {
    day: [GIRAFFE_TAIL, { art: "giraffe-body" }, { art: "giraffe-head", joint: [13, -80], move: "hills-graze" }],
    night: [{ art: "giraffe-lying-tail" }, { art: "giraffe-lying" }, { art: "giraffe-resting", joint: [14, -21] }],
  },
  giraffeWatching: {
    day: [GIRAFFE_TAIL, { art: "giraffe-body" }, { art: "giraffe-head", joint: [13, -80], move: "hills-look" }],
    night: [GIRAFFE_TAIL, { art: "giraffe-body" }, { art: "giraffe-head", joint: [13, -80] }],
  },
  zebra: {
    day: [ZEBRA_TAIL, { art: "zebra-body" }, { art: "zebra-graze", joint: [16, -48], move: "hills-graze", wary: "graze" }],
    night: [
      { art: "zebra-lying-tail" },
      { art: "zebra-lying", joint: [0, 0], move: "hills-breathe" },
      { art: "zebra-asleep", joint: [16, -18], wary: "asleep" },
      { art: "zebra-awake", joint: [18, -17], wary: "awake" },
    ],
  },
  zebraWatching: {
    day: [ZEBRA_TAIL, { art: "zebra-body" }, { art: "zebra-alert", joint: [17, -48], move: "hills-look" }],
    night: [ZEBRA_TAIL, { art: "zebra-body" }, { art: "zebra-alert", joint: [17, -48], move: "hills-look" }],
  },
} satisfies Record<string, Record<"day" | "night", Part[]>>;
const TIMES = [
  { time: "day", shown: "dark:hidden" },
  { time: "night", shown: "hidden dark:block" },
] as const;

type Animal = { kind: keyof typeof SPECIES; x: number; down: number; size: number; flip?: boolean; delay: number };

const ANIMALS: Animal[] = [
  { kind: "grazing", x: 196, down: 6, size: 0.44, delay: 0 },
  { kind: "watching", x: 276, down: 10, size: 0.49, flip: true, delay: -4 },
  { kind: "grazing", x: 372, down: 6, size: 0.41, flip: true, delay: -3 },
  { kind: "warthog", x: 1548, down: 18, size: 0.62, delay: -2 },
  { kind: "warthog", x: 1500, down: 16, size: 0.34, delay: -5 },
];
/** Far off, and faded by the mist in front of them. */
const GIRAFFES: Animal[] = [
  { kind: "giraffeWatching", x: 218, down: 3, size: 0.36, delay: -6 },
  { kind: "giraffe", x: 262, down: 5, size: 0.31, flip: true, delay: -2 },
];
const ZEBRAS: Animal[] = [
  { kind: "zebra", x: 1622, down: 60, size: 0.38, flip: true, delay: -1 },
  { kind: "zebraWatching", x: 1676, down: 54, size: 0.37, delay: -9 },
  { kind: "zebra", x: 1730, down: 60, size: 0.36, delay: -4 },
];

/** The square each animal is drawn in, with its feet on y = 0. */
const FRAME = { left: -60, top: -112, size: 120 };

const TOWER = { x: 1572, height: 168 };
const towerFoot = heightAt(FIELDS, TOWER.x);

const STARS = [
  [3, 9], [8, 24], [13, 6], [17, 33], [21, 15], [25, 41], [5, 44], [11, 52], [19, 56], [2, 63],
  [76, 12], [81, 30], [85, 7], [89, 21], [94, 36], [97, 11], [79, 47], [87, 43], [92, 55], [98, 61],
];

const MIST: { top: number; left: number; width: number; height: number; seconds: number; delay: number }[][] = [
  [
    { top: 26, left: -6, width: 52, height: 15, seconds: 26, delay: 0 },
    { top: 28, left: 56, width: 50, height: 15, seconds: 31, delay: -12 },
  ],
  [
    { top: 40, left: -12, width: 48, height: 18, seconds: 22, delay: -7 },
    { top: 42, left: 60, width: 54, height: 18, seconds: 27, delay: -18 },
  ],
  [
    { top: 57, left: -4, width: 44, height: 17, seconds: 24, delay: -15 },
    { top: 58, left: 62, width: 46, height: 17, seconds: 20, delay: -4 },
  ],
];

/** Each one is its own layer, so the browser only slides the mist and never redraws the hills. */
function Layer({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 h-full w-full">
      {children}
    </svg>
  );
}

function Plants({ ridge, plants }: { ridge: Ridge; plants: Plant[] }) {
  return plants.map(({ art, x, down, size, flip }) => (
    <g key={x} transform={`translate(${x} ${(heightAt(ridge, x) + down).toFixed(1)}) scale(${flip ? -size : size} ${size})`}>
      {art.startsWith("acacia") && <ellipse cx="14" cy="2" rx="48" ry="4.5" fill="var(--hill-shade)" />}
      <use href={`/savanna.svg#${art}`} />
    </g>
  ));
}

function Animals({ ridge, animals, fade = 1 }: { ridge: Ridge; animals: Animal[]; fade?: number }) {
  return animals.map(({ kind, x, down, size, flip, delay }) => {
    const width = FRAME.size * size;
    return (
      <span
        key={x}
        className="absolute aspect-square"
        style={{
          left: `${((x - width / 2) / WIDTH) * 100}%`,
          top: `${((heightAt(ridge, x) + down + FRAME.top * size) / HEIGHT) * 100}%`,
          width: `${(width / WIDTH) * 100}%`,
          transform: flip ? "scaleX(-1)" : undefined,
          opacity: fade,
        }}
      >
        <svg viewBox={`${FRAME.left} ${FRAME.top} ${FRAME.size} ${FRAME.size}`} className="absolute inset-0 h-full w-full overflow-visible">
          <ellipse cx="0" cy="0" rx="34" ry="3" fill="var(--hill-shade)" />
        </svg>
        {TIMES.map(({ time, shown }) =>
          SPECIES[kind][time].map(({ art, joint, move, wary }: Part) => (
            <svg
              key={art}
              data-wary={wary}
              viewBox={`${FRAME.left} ${FRAME.top} ${FRAME.size} ${FRAME.size}`}
              className={`absolute inset-0 h-full w-full overflow-visible ${shown} ${move ? `hills-move ${move}` : ""} ${wary === "awake" ? "opacity-0" : ""}`}
              style={
                joint && {
                  transformOrigin: `${((joint[0] - FRAME.left) / FRAME.size) * 100}% ${((joint[1] - FRAME.top) / FRAME.size) * 100}%`,
                  animationDelay: `${delay}s`,
                }
              }
            >
              <use href={`/savanna.svg#${art}`} />
            </svg>
          )),
        )}
      </span>
    );
  });
}

function Mist({ layer }: { layer: number }) {
  return MIST[layer].map(({ top, left, width, height, seconds, delay }) => (
    <span
      key={left}
      className="hills-move hills-mist absolute"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: `${width}%`,
        height: `${height}%`,
        animationDuration: `${seconds}s`,
        animationDelay: `${delay}s`,
      }}
    />
  ));
}

function Birds({ top, seconds, delay, size }: { top: string; seconds: number; delay: number; size: number }) {
  return (
    <span
      className="hills-move hills-birds absolute left-0 dark:hidden"
      style={{ top, animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
    >
      {[[0, 14], [26, 0], [44, 20]].map(([x, y], i) => (
        <svg
          key={x}
          width={size}
          height={size / 2}
          viewBox="0 0 24 12"
          className="hills-move hills-wings absolute"
          style={{ left: x, top: y, animationDelay: `${i * -0.35}s` }}
        >
          <path d="M1 8Q7 0 12 8Q17 0 23 8" fill="none" stroke="var(--hill-tree)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ))}
    </span>
  );
}

/** The header painting carried on behind the page: hills in moving mist. Decoration only, where there is room for it. */
export function Hills() {
  return (
    <div
      aria-hidden="true"
      className="hills pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      {[0, 1].map((half) => (
        <span key={half} className="hills-move hills-stars absolute inset-0 hidden dark:block" style={{ animationDelay: `${half * -3}s` }}>
          {STARS.filter((_, i) => i % 2 === half).map(([left, top], i) => (
            <span
              key={left}
              className="absolute rounded-full bg-[#dbe9ee]"
              style={{ left: `${left}%`, top: `${top}%`, width: i % 3 ? 2 : 3, height: i % 3 ? 2 : 3 }}
            />
          ))}
        </span>
      ))}
      <span className="hills-move hills-mist absolute dark:opacity-50 -left-[6%] top-[9%] h-[13%] w-[32%]" style={{ animationDuration: "34s" }} />
      <span className="hills-move hills-mist absolute dark:opacity-50 left-[74%] top-[17%] h-[12%] w-[34%]" style={{ animationDuration: "40s", animationDelay: "-14s" }} />
      <Birds top="24%" seconds={52} delay={-6} size={20} />
      <Birds top="13%" seconds={70} delay={-55} size={15} />

      <div
        className="absolute bottom-0 left-1/2 w-[max(100%,1500px)] -translate-x-1/2"
        style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      >
        <Layer>
          <path d={hill(FAR)} fill="var(--hill-1)" />
          <path d={hill(BLUE)} fill="var(--hill-2)" />
        </Layer>
        <Mist layer={0} />
        <Layer>
          <path d={hill(MIDDLE)} fill="var(--hill-3)" />
        </Layer>
        <Animals ridge={MIDDLE} animals={GIRAFFES} fade={0.8} />
        <Mist layer={1} />
        <Layer>
          <g transform={`translate(${TOWER.x} ${towerFoot + 4})`} fill="none" stroke="var(--hill-tree)">
            <path
              d={`M-13 0L-3 ${-TOWER.height}M13 0L3 ${-TOWER.height}M-13 0L10 -36L-8 -72L6 -106L-4 -138M13 0L-10 -36L8 -72L-6 -106L4 -138M-10 -36H10M-8 -72H8M-6 -106H6M-4 -138H4`}
              strokeWidth="1.8"
            />
            <path d={`M0 ${-TOWER.height}V${-TOWER.height - 16}`} strokeWidth="2" />
            <path d={`M-7 ${-TOWER.height + 4}V${-TOWER.height + 22}M7 ${-TOWER.height + 4}V${-TOWER.height + 22}M-8 -128V-114M8 -128V-114`} strokeWidth="3.4" />
          </g>
          <path d={hill(FIELDS)} fill="var(--hill-4)" />
          <Rows ridge={FIELDS} count={8} width={2.2} />
          <Plants ridge={FIELDS} plants={TREES} />
          <Plants ridge={FIELDS} plants={SHRUBS} />
        </Layer>
        <span
          className="absolute h-0 w-0"
          style={{ left: `${(TOWER.x / WIDTH) * 100}%`, top: `${((towerFoot - TOWER.height - 10) / HEIGHT) * 100}%` }}
        >
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className="hills-move hills-signal absolute -left-[38px] -top-[38px] h-[76px] w-[76px] rounded-full border-[1.5px] border-accent"
              style={{ animationDelay: `${ring * -1.6}s` }}
            />
          ))}
          <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 hills-lamp rounded-full" />
        </span>
        <Animals ridge={FIELDS} animals={ZEBRAS} />
        <Mist layer={2} />
        <Chase />
        <Layer>
          <path d={hill(NEAR)} fill="var(--hill-5)" />
          <Rows ridge={NEAR} count={7} width={3} />
        </Layer>
        <Animals ridge={NEAR} animals={ANIMALS} />
        <Layer>
          <Plants ridge={NEAR} plants={GRASS} />
        </Layer>
      </div>
    </div>
  );
}
