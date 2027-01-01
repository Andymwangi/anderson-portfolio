import { Part, Side, Stand, Stars, type Drawing, type Patch, type Place } from "@/components/painting";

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

const LIGHTHOUSE: Drawing = { box: [66, 72, 624, 1160], foot: [378, 1205] };

/** Stands on the far headland. At night the lamp is lit and its beam turns. */
function Lighthouse(place: Place) {
  return (
    <Stand drawing={LIGHTHOUSE} shade={false} {...place}>
      <span className="absolute inset-0 dark:hidden">
        <Part art="ocean/lighthouse" drawing={LIGHTHOUSE} />
      </span>
      <span className="absolute inset-0 hidden dark:block">
        <span className="hills-move ocean-beam absolute left-1/2 top-[8%] h-[17%] w-[520%]" />
        <Part art="ocean/lighthouse-night" drawing={LIGHTHOUSE} />
        <span className="hills-move ocean-lamp absolute left-1/2 top-[16.5%] aspect-square w-[130%]" />
      </span>
    </Stand>
  );
}

/** A painted beach with moving surf and a lighthouse. Decoration only, and only loaded when it is the scene on show. */
export function Ocean() {
  return (
    <div
      aria-hidden="true"
      className="scenery scene-blend scene-ocean pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <Side scene="ocean" side="left" patches={LEFT}>
        <Stars places={[[12, 10], [31, 6], [47, 14], [22, 21]]} />
        <Lighthouse x={344} y={662} size={0.105} />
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
      </Side>
    </div>
  );
}
