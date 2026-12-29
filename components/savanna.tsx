import { Birds } from "@/components/birds";
import { Chase } from "@/components/chase";
import { Walker } from "@/components/walker";
import { GIRAFFE, ZEBRA, type Walk } from "@/lib/walk";
import { across, down, Part, Side, Stand, Stars, type Drawing, type Patch, type Place } from "@/components/painting";

/** `head` and `tail` are the joints they turn on. */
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
} satisfies Record<string, Drawing & { head?: [number, number]; tail?: [number, number] }>;
type Pose = keyof typeof DRAWINGS;

/** By day they feed and look about. By night most lie down, and one of each herd keeps watch. */
type Animal = Place & { day: Pose; night: Pose; delay: number; walks?: keyof typeof WALKS };

/** The walking frames, drawn by scripts/walk.mjs. */
const WALKS = {
  giraffe: { walk: GIRAFFE, frame: [518, 66, 270, 344], begin: 52 },
  zebra: { walk: ZEBRA, frame: [774, 162, 286, 246], begin: 22 },
} satisfies Record<string, { walk: Walk; frame: [number, number, number, number]; begin: number }>;

/** Behind the chase. */
const FAR_LEFT: Animal[] = [
  { day: "giraffe", night: "giraffe", x: 345, y: 976, size: 0.45, delay: -6, walks: "giraffe" },
];
const FAR_RIGHT: Animal[] = [
  { day: "zebra", night: "zebra-asleep", x: 560, y: 958, size: 0.28, flip: true, delay: -1 },
  { day: "zebra", night: "zebra", x: 640, y: 972, size: 0.32, delay: -9, walks: "zebra" },
];

/** In front of it. */
const NEAR_LEFT: Animal[] = [
  { day: "gazelle-alert", night: "gazelle-alert", x: 190, y: 1040, size: 0.3, flip: true, delay: -4 },
  { day: "gazelle-grazing", night: "gazelle-asleep", x: 92, y: 1066, size: 0.33, delay: 0 },
  { day: "warthog", night: "warthog-asleep", x: 350, y: 1078, size: 0.36, delay: -2 },
];
const NEAR_RIGHT: Animal[] = [
  { day: "gazelle-grazing", night: "gazelle-asleep", x: 665, y: 1076, size: 0.33, flip: true, delay: -3 },
  { day: "gazelle-alert", night: "gazelle-alert", x: 470, y: 1050, size: 0.3, delay: -5 },
];

/** The two pictures have the same grass at the front. */
const GRASS: Patch[] = [
  { left: 0, top: 77, width: 32, height: 11, move: "savanna-sway", seconds: 5, delay: 0 },
  { left: 56, top: 78, width: 42, height: 9, move: "savanna-sway", seconds: 6, delay: -2 },
  { left: 2, top: 86, width: 40, height: 12, move: "savanna-sway", seconds: 5.5, delay: -3 },
];

function Mist({ seconds, delay }: { seconds: number; delay: number }) {
  return (
    <span
      className="hills-move hills-mist absolute left-[-5%] top-[60%] h-[5%] w-[90%]"
      style={{ animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
    />
  );
}

/** How each one moves its head. The rest look about. */
const HEADS: Partial<Record<Pose, string>> = { "gazelle-grazing": "hills-graze", warthog: "savanna-root", giraffe: "savanna-browse" };

function Drawn({ pose, time, delay }: { pose: Pose; time: "day" | "night"; delay: number }) {
  const drawing = DRAWINGS[pose];
  if (!("head" in drawing)) return <Part art={`savanna/${pose}`} drawing={drawing} move="hills-breathe" delay={delay} />;
  const part = (name: string) => `savanna/${pose}-${name}${time === "night" ? "-night" : ""}`;
  return (
    <span className="hills-move savanna-breathe absolute inset-0" style={{ animationDelay: `${delay * 0.7}s` }}>
      <Part art={part("tail")} drawing={drawing} joint={drawing.tail} move="hills-tail" delay={delay} />
      <Part art={part("body")} drawing={drawing} />
      <Part art={part("head")} drawing={drawing} joint={drawing.head} move={HEADS[pose] ?? "hills-look"} delay={delay} />
    </span>
  );
}

function Animals({ animals }: { animals: Animal[] }) {
  return animals.map(({ day, night, delay, walks, ...place }) => (
    <span key={place.x} className="absolute inset-0">
      {walks && (
        <Walker art={`savanna/${walks}-walk`} foot={DRAWINGS[day].foot} {...WALKS[walks]} {...place}>
          <Stand drawing={DRAWINGS[day]} {...place}>
            <Drawn pose={day} time="day" delay={delay} />
          </Stand>
        </Walker>
      )}
      <span className="absolute inset-0 dark:hidden">
        {!walks && (
          <Stand drawing={DRAWINGS[day]} {...place} wary={day === "gazelle-grazing" ? "calm" : undefined}>
            <Drawn pose={day} time="day" delay={delay} />
          </Stand>
        )}
        {day === "gazelle-grazing" && (
          <Stand drawing={DRAWINGS["gazelle-alert"]} {...place} wary="raised" className="opacity-0">
            <Drawn pose="gazelle-alert" time="day" delay={delay} />
          </Stand>
        )}
      </span>
      <span className="absolute inset-0 hidden dark:block">
        <Stand drawing={DRAWINGS[night]} {...place}>
          <Drawn pose={night} time="night" delay={delay} />
        </Stand>
      </span>
    </span>
  ));
}

/** The painted savannah, with its animals, mast and mist. Decoration only, and only loaded when it is the scene on show. */
export function Savanna() {
  return (
    <div
      aria-hidden="true"
      className="hills scenery scene-blend scene-savanna pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <Side scene="savanna" side="left" patches={GRASS}>
        <Stars places={[[10, 12], [29, 5], [46, 9], [38, 30]]} />
        <Mist seconds={26} delay={0} />
        <Animals animals={FAR_LEFT} />
      </Side>
      <Side scene="savanna" side="right" patches={GRASS}>
        <Stars places={[[44, 14], [60, 6], [72, 11], [91, 27]]} />
        <Mist seconds={31} delay={-12} />
        <span className="absolute h-0 w-0" style={{ left: across(600), top: down(427) }}>
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className="hills-move hills-signal absolute -left-[38px] -top-[38px] h-[76px] w-[76px] rounded-full border-[1.5px] border-accent"
              style={{ animationDelay: `${ring * -1.6}s` }}
            />
          ))}
          <span className="hills-lamp absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full" />
        </span>
        <Animals animals={FAR_RIGHT} />
      </Side>
      <Chase />
      <div className="side absolute left-0">
        <Animals animals={NEAR_LEFT} />
      </div>
      <div className="side absolute right-0">
        <Animals animals={NEAR_RIGHT} />
      </div>
      <Birds top="24%" seconds={52} delay={-6} size={20} className="text-[#5b463b]" />
      <Birds top="13%" seconds={70} delay={-55} size={15} className="text-[#5b463b]" />
    </div>
  );
}
