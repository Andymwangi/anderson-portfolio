import { Birds } from "@/components/birds";
import { down, Part, Side, Stand, Stars, type Drawing, type Patch, type Place } from "@/components/painting";

const LEFT: Patch[] = [
  { left: 28, top: 52, width: 15, height: 6, move: "ocean-spray", seconds: 5, delay: 0 },
  { left: 18, top: 58, width: 48, height: 9, move: "ocean-swell", seconds: 7, delay: -2 },
  { left: 60, top: 63, width: 40, height: 9, move: "ocean-swell", seconds: 9, delay: -4 },
  { left: 6, top: 58, width: 26, height: 14, move: "ocean-wash", seconds: 8, delay: -5 },
  { left: 46, top: 72, width: 54, height: 16, move: "ocean-wash", seconds: 8, delay: -3 },
];
const RIGHT: Patch[] = [
  { left: 12, top: 55, width: 34, height: 4, move: "ocean-swell", seconds: 9, delay: -4 },
  { left: 8, top: 59, width: 74, height: 9, move: "ocean-swell", seconds: 7, delay: -2 },
  { left: 22, top: 68, width: 50, height: 9, move: "ocean-wash", seconds: 8, delay: -3 },
];

/** Light on the water under the sun: how far down the painting, and how wide. */
const GLITTER = [[51.8, 9], [53, 6], [54.6, 8], [56.4, 5], [58.2, 6.5], [69, 6], [71, 4], [73.4, 5], [76.6, 4]];

const DRAWINGS = {
  umbrella: { box: [38, 82, 286, 278], foot: [207, 354] },
  resting: { box: [352, 136, 308, 230], foot: [506, 356] },
  dhow: { box: [1022, 60, 286, 298], foot: [1150, 352] },
  ball: { box: [576, 456, 186, 186], foot: [669, 634] },
  crab: { box: [856, 512, 240, 136], foot: [976, 642] },
  lounger: { box: [684, 164, 308, 202], foot: [838, 356] },
  folded: { box: [308, 396, 86, 306], foot: [351, 696] },
  lantern: { box: [1022, 446, 76, 164], foot: [1060, 604] },
  lighthouse: { box: [66, 72, 624, 1160], foot: [378, 1205] },
} satisfies Record<string, Drawing>;

function Thing({ art, move, delay, ...place }: Place & { art: Exclude<keyof typeof DRAWINGS, "crab" | "lighthouse">; move?: string; delay?: number; shade?: boolean }) {
  return (
    <Stand drawing={DRAWINGS[art]} {...place}>
      <Part art={`ocean/${art}`} drawing={DRAWINGS[art]} joint={DRAWINGS[art].foot} move={move} delay={delay} />
    </Stand>
  );
}

/** Walks sideways along the beach day and night, and stops to lift its claws. Both drawings keep the same clock. */
function Crab(place: Place) {
  const drawing = DRAWINGS.crab;
  return (
    <span className="hills-move ocean-scuttle absolute inset-0">
      <Stand drawing={drawing} className="saturate-[1.35] contrast-[1.1] dark:saturate-[0.75] dark:brightness-[0.75]" {...place}>
        <span className="hills-move ocean-running absolute inset-0 overflow-hidden opacity-0">
          <span className="hills-move ocean-legs absolute left-0 top-0 h-full w-[800%] bg-[length:100%_100%]" style={{ backgroundImage: "url(/ocean/crab-run.webp)" }} />
        </span>
        <span className="hills-move ocean-resting absolute inset-0">
          <Part art="ocean/crab-left" drawing={drawing} joint={[938, 584]} move="ocean-claw-left" />
          <Part art="ocean/crab-right" drawing={drawing} joint={[1014, 584]} move="ocean-claw-right" />
          <Part art="ocean/crab-body" drawing={drawing} />
        </span>
      </Stand>
    </span>
  );
}

/** Stands on the far headland. At night the lamp is lit and its beam turns. */
function Lighthouse(place: Place) {
  const drawing = DRAWINGS.lighthouse;
  return (
    <Stand drawing={drawing} shade={false} {...place}>
      <span className="absolute inset-0 dark:hidden">
        <Part art="ocean/lighthouse" drawing={drawing} />
      </span>
      <span className="absolute inset-0 hidden dark:block">
        <span className="hills-move ocean-beam absolute left-1/2 top-[8%] h-[17%] w-[520%]" />
        <Part art="ocean/lighthouse-night" drawing={drawing} />
        <span className="hills-move ocean-lamp absolute left-1/2 top-[16.5%] aspect-square w-[130%]" />
      </span>
    </Stand>
  );
}

/** A painted beach with moving surf. Decoration only, and only loaded when it is the scene on show. */
export function Ocean() {
  return (
    <div
      aria-hidden="true"
      className="scenery scene-blend scene-ocean pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <Side scene="ocean" side="left" patches={LEFT}>
        <Stars places={[[12, 10], [31, 6], [47, 14], [22, 21]]} />
        <Lighthouse x={344} y={662} size={0.105} />
        <span className="absolute inset-0 dark:hidden">
          <Thing art="umbrella" x={128} y={1112} size={0.62} shade={false} move="ocean-breeze" />
          <Thing art="resting" x={150} y={1132} size={0.47} />
        </span>
        <span className="absolute inset-0 hidden dark:block">
          <Thing art="folded" x={92} y={1112} size={0.55} shade={false} />
          <Thing art="lounger" x={150} y={1132} size={0.47} />
          <span className="hills-move ocean-lantern absolute aspect-square w-[24%]" style={{ left: "20%", top: down(1040) }} />
          <Thing art="lantern" x={245} y={1140} size={0.28} />
        </span>
      </Side>
      <Side scene="ocean" side="right" patches={RIGHT}>
        <Stars places={[[42, 9], [58, 16], [77, 7], [90, 20]]} />
        {GLITTER.map(([top, width], i) => (
          <span
            key={top}
            className="hills-move ocean-glitter absolute h-[0.25%] rounded-full"
            style={{
              top: `${top}%`,
              left: `${64 - width / 2 + (i % 3) - 1}%`,
              width: `${width}%`,
              animationDuration: `${2.6 + (i % 4) * 0.7}s`,
              animationDelay: `${i * -0.9}s`,
            }}
          />
        ))}
        <span className="absolute inset-0 dark:hidden">
          <span className="hills-move ocean-voyage absolute inset-0">
            <Thing art="dhow" x={0} y={692} size={0.24} shade={false} move="ocean-bob" />
          </span>
          <Thing art="ball" x={650} y={1112} size={0.24} move="ocean-roll" />
        </span>
        <Crab x={450} y={1112} size={0.42} />
      </Side>
      <Birds top="22%" seconds={58} delay={-8} size={20} className="text-[#4d5a68]" />
      <Birds top="12%" seconds={76} delay={-60} size={14} className="text-[#4d5a68]" />
    </div>
  );
}
