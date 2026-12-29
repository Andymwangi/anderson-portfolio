import { Birds } from "@/components/birds";
import { Chase } from "@/components/chase";
import { Patches, type Patch } from "@/components/painting";

/** The part of the original pictures that is shown. Places below are in pixels of those pictures. */
const PICTURE = { left: 8, top: 5, width: 1328, height: 747 };
const across = (x: number) => `${((x - PICTURE.left) / PICTURE.width) * 100}%`;
const down = (y: number) => `${((y - PICTURE.top) / PICTURE.height) * 100}%`;

/** Cut from the painted sheet by scripts/cut-savanna.mjs. `foot` is the spot on the ground, `head` and `tail` the joints. */
type Drawing = { box: [x: number, y: number, width: number, height: number]; foot: [x: number, y: number]; head?: [x: number, y: number]; tail?: [x: number, y: number] };
const DRAWINGS = {
  "gazelle-grazing": { box: [38, 218, 250, 190], foot: [195, 398], head: [128, 280], tail: [270, 245] },
  "gazelle-alert": { box: [304, 124, 236, 284], foot: [445, 398], head: [370, 252], tail: [521, 250] },
  giraffe: { box: [538, 70, 236, 340], foot: [690, 400], head: [652, 212], tail: [750, 240] },
  zebra: { box: [792, 166, 252, 242], foot: [945, 398], head: [870, 245], tail: [1020, 250] },
  warthog: { box: [1052, 215, 262, 194], foot: [1215, 398], head: [1146, 280], tail: [1290, 265] },
  "gazelle-asleep": { box: [50, 476, 222, 182], foot: [165, 646] },
  "giraffe-asleep": { box: [542, 486, 274, 176], foot: [670, 650] },
  "zebra-asleep": { box: [806, 498, 242, 160], foot: [940, 646] },
  "warthog-asleep": { box: [1062, 536, 250, 118], foot: [1190, 644] },
} satisfies Record<string, Drawing>;
type Pose = keyof typeof DRAWINGS;

/** By day they feed and look about. By night most lie down, and one of each herd keeps watch. */
type Animal = { day: Pose; night: Pose; x: number; y: number; size: number; flip?: boolean; delay: number };

/** Behind the chase. */
const FAR: Animal[] = [
  { day: "giraffe", night: "giraffe", x: 196, y: 548, size: 0.27, delay: -6 },
  { day: "zebra", night: "zebra-asleep", x: 1118, y: 574, size: 0.19, flip: true, delay: -1 },
  { day: "zebra", night: "zebra", x: 1172, y: 586, size: 0.22, delay: -9 },
  { day: "gazelle-alert", night: "gazelle-alert", x: 1042, y: 618, size: 0.19, flip: true, delay: -4 },
  { day: "gazelle-grazing", night: "gazelle-asleep", x: 1232, y: 612, size: 0.19, flip: true, delay: -3 },
];
/** In front of it. */
const NEAR: Animal[] = [
  { day: "gazelle-grazing", night: "gazelle-asleep", x: 1112, y: 656, size: 0.23, flip: true, delay: 0 },
  { day: "warthog", night: "warthog-asleep", x: 296, y: 652, size: 0.26, delay: -2 },
];

const GRASS: Patch[] = [
  { left: 74, top: 84, width: 10, height: 13, move: "savanna-sway", seconds: 5, delay: 0 },
  { left: 89, top: 82, width: 10, height: 16, move: "savanna-sway", seconds: 6, delay: -2 },
  { left: 5, top: 80, width: 11, height: 16, move: "savanna-sway", seconds: 5.5, delay: -3 },
  { left: 22, top: 84, width: 8, height: 12, move: "savanna-sway", seconds: 4.6, delay: -1 },
];
const MIST = [
  { left: -4, top: 59, width: 40, height: 8, seconds: 26, delay: 0 },
  { left: 64, top: 60, width: 40, height: 8, seconds: 31, delay: -12 },
];
const STARS = [[6, 13], [15, 7], [21, 4], [27, 12], [73, 9], [81, 6], [86, 14], [91, 8], [96, 20], [71, 24]];

type Time = "day" | "night";

function Drawn({ pose, time, delay }: { pose: Pose; time: Time; delay: number }) {
  const { box, head, tail }: Drawing = DRAWINGS[pose];
  const [left, top, width, height] = box;
  const part = (name: string, move: string, joint?: [number, number]) => (
    <span
      className={`hills-move absolute inset-0 bg-[length:100%_100%] ${move}`}
      style={{
        backgroundImage: `url(/savanna/${name}.webp)`,
        transformOrigin: joint ? `${((joint[0] - left) / width) * 100}% ${((joint[1] - top) / height) * 100}%` : "50% 100%",
        animationDelay: `${delay}s`,
      }}
    />
  );

  const light = time === "night" ? "-night" : "";
  if (!head || !tail) return part(pose, "hills-breathe");
  return (
    <>
      {part(`${pose}-tail${light}`, "hills-tail", tail)}
      {part(`${pose}-body${light}`, "")}
      {part(`${pose}-head${light}`, pose === "gazelle-grazing" ? "hills-graze" : "hills-look", head)}
    </>
  );
}

function Standing({ pose, time, x, y, size, flip, delay, wary, className }: Omit<Animal, "day" | "night"> & { pose: Pose; time: Time; wary?: "calm" | "raised"; className?: string }) {
  const { box, foot } = DRAWINGS[pose];
  const [left, top, width, height] = box;
  return (
    <span
      data-wary={wary}
      className={`absolute ${className ?? ""}`}
      style={{
        left: across(x - (foot[0] - left) * size),
        top: down(y - (foot[1] - top) * size),
        width: `${((width * size) / PICTURE.width) * 100}%`,
        height: `${((height * size) / PICTURE.height) * 100}%`,
        transform: flip ? "scaleX(-1)" : undefined,
        transformOrigin: `${((foot[0] - left) / width) * 100}% 100%`,
      }}
    >
      <span className="savanna-shade absolute -bottom-[4%] left-[6%] h-[14%] w-[88%]" />
      <Drawn pose={pose} time={time} delay={delay} />
    </span>
  );
}

function Animals({ animals }: { animals: Animal[] }) {
  return animals.map(({ day, night, ...place }) => (
    <span key={place.x} className="absolute inset-0">
      <span className="absolute inset-0 dark:hidden">
        <Standing pose={day} time="day" {...place} wary={day === "gazelle-grazing" ? "calm" : undefined} />
        {day === "gazelle-grazing" && <Standing pose="gazelle-alert" time="day" {...place} wary="raised" className="opacity-0" />}
      </span>
      <span className="absolute inset-0 hidden dark:block">
        <Standing pose={night} time="night" {...place} />
      </span>
    </span>
  ));
}

/** The painted savannah, with its animals, mast and mist. Decoration only, and only loaded when it is the scene on show. */
export function Savanna() {
  return (
    <div
      aria-hidden="true"
      className="hills scenery scene-savanna pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <div className="savanna-frame absolute aspect-video">
        <div className="savanna-paint absolute inset-0 bg-[length:100%_100%]" />
        {STARS.map(([left, top], i) => (
          <span
            key={left}
            className="hills-move hills-stars absolute hidden h-[2px] w-[2px] rounded-full bg-[#dbe9ee] dark:block"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -1.7}s` }}
          />
        ))}
        {MIST.map(({ left, top, width, height, seconds, delay }) => (
          <span
            key={left}
            className="hills-move hills-mist absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              animationDuration: `${seconds}s`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
        <span className="absolute h-0 w-0" style={{ left: across(1054), top: down(134) }}>
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className="hills-move hills-signal absolute -left-[38px] -top-[38px] h-[76px] w-[76px] rounded-full border-[1.5px] border-accent"
              style={{ animationDelay: `${ring * -1.6}s` }}
            />
          ))}
          <span className="hills-lamp absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full" />
        </span>
        <Animals animals={FAR} />
        <Chase />
        <Animals animals={NEAR} />
        <Patches paint="savanna-paint" patches={GRASS} />
      </div>
      <div className="paint-haze absolute inset-0" />
      <Birds top="24%" seconds={52} delay={-6} size={20} className="text-[#5b463b]" />
      <Birds top="13%" seconds={70} delay={-55} size={15} className="text-[#5b463b]" />
    </div>
  );
}
