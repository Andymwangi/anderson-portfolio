import { Birds } from "@/components/birds";
import { Walker } from "@/components/walker";
import { GIRAFFE, ZEBRA } from "@/lib/walk";
import { across, down, Part, Side, Stand, Stars, type Drawing, type Patch, type Place } from "@/components/painting";

/** `head` and `tail` are the joints they turn on. */
const GIRAFFE_DRAWING = { box: [538, 70, 236, 340], foot: [690, 400], head: [652, 212], tail: [750, 240] } satisfies Jointed;
const ZEBRA_DRAWING = { box: [792, 166, 252, 242], foot: [945, 398], head: [870, 245], tail: [1020, 250] } satisfies Jointed;
const ZEBRA_ASLEEP: Drawing = { box: [806, 498, 242, 160], foot: [940, 646] };
type Jointed = Drawing & { head: [number, number]; tail: [number, number] };

const GIRAFFE_PLACE: Place = { x: 345, y: 976, size: 0.45 };
const ZEBRA_PLACE: Place = { x: 600, y: 972, size: 0.32 };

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

/** An animal on its feet. It moves its head and tail and breathes. */
function Standing({ name, drawing, look, delay, night = "" }: { name: string; drawing: Jointed; look: string; delay: number; night?: "-night" | "" }) {
  return (
    <span className="hills-move savanna-breathe absolute inset-0" style={{ animationDelay: `${delay * 0.7}s` }}>
      <Part art={`savanna/${name}-tail${night}`} drawing={drawing} joint={drawing.tail} move="hills-tail" delay={delay} />
      <Part art={`savanna/${name}-body${night}`} drawing={drawing} />
      <Part art={`savanna/${name}-head${night}`} drawing={drawing} joint={drawing.head} move={look} delay={delay} />
    </span>
  );
}

/** Walks through by day and keeps watch at night. The walking frames are drawn by scripts/walk.mjs. */
function Giraffe() {
  const standing = { name: "giraffe", drawing: GIRAFFE_DRAWING, look: "savanna-browse", delay: -6 };
  return (
    <>
      <Walker art="savanna/giraffe-walk" walk={GIRAFFE} frame={[518, 66, 270, 344]} foot={GIRAFFE_DRAWING.foot} begin={52} {...GIRAFFE_PLACE}>
        <Stand drawing={GIRAFFE_DRAWING} {...GIRAFFE_PLACE}>
          <Standing {...standing} />
        </Stand>
      </Walker>
      <span className="absolute inset-0 hidden dark:block">
        <Stand drawing={GIRAFFE_DRAWING} {...GIRAFFE_PLACE}>
          <Standing {...standing} night="-night" />
        </Stand>
      </span>
    </>
  );
}

/** Walks through by day and sleeps at night. */
function Zebra() {
  return (
    <>
      <Walker art="savanna/zebra-walk" walk={ZEBRA} frame={[774, 162, 286, 246]} foot={ZEBRA_DRAWING.foot} begin={22} {...ZEBRA_PLACE}>
        <Stand drawing={ZEBRA_DRAWING} {...ZEBRA_PLACE}>
          <Standing name="zebra" drawing={ZEBRA_DRAWING} look="hills-look" delay={-9} />
        </Stand>
      </Walker>
      <span className="absolute inset-0 hidden dark:block">
        <Stand drawing={ZEBRA_ASLEEP} {...ZEBRA_PLACE}>
          <Part art="savanna/zebra-asleep" drawing={ZEBRA_ASLEEP} move="hills-breathe" delay={-9} />
        </Stand>
      </span>
    </>
  );
}

/** The painted savannah, with a giraffe, a zebra, the mast and mist. Decoration only, and only loaded when it is the scene on show. */
export function Savanna() {
  return (
    <div
      aria-hidden="true"
      className="hills scenery scene-blend scene-savanna pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <Side scene="savanna" side="left" patches={GRASS}>
        <Stars places={[[10, 12], [29, 5], [46, 9], [38, 30]]} />
        <Mist seconds={26} delay={0} />
        <Giraffe />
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
        <Zebra />
      </Side>
      <Birds top="24%" seconds={52} delay={-6} size={20} className="text-[#5b463b]" />
    </div>
  );
}
