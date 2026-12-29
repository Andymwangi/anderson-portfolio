import { Birds } from "@/components/birds";

/** Parts of the painting that move over it, in percent of its size. The soft edges hide where each one begins. */
const WATER = [
  { left: 13, top: 52, width: 11, height: 21, move: "ocean-spray", seconds: 5, delay: 0 },
  { left: 20, top: 66, width: 25, height: 16, move: "ocean-swell", seconds: 7, delay: -2 },
  { left: 72, top: 61, width: 28, height: 13, move: "ocean-swell", seconds: 9, delay: -4 },
  { left: 60, top: 75, width: 23, height: 13, move: "ocean-swell", seconds: 6.5, delay: -1 },
  { left: 40, top: 83, width: 30, height: 11, move: "ocean-wash", seconds: 8, delay: -3 },
];

/** Light on the water under the sun: how far down the painting, and how wide. */
const GLITTER = [
  [52.5, 3.2], [54.6, 2.2], [57, 3], [59.4, 1.8], [62, 2.6], [70, 2.8], [73, 1.8], [76.5, 2.4], [87, 2.2], [91, 1.6],
];

const STARS = [[4, 8], [16, 5], [30, 11], [58, 6], [71, 13], [80, 5], [88, 17], [96, 9], [93, 24], [66, 21]];

/** A painted coast with moving surf. Decoration only, and only loaded when it is the scene on show. */
export function Ocean() {
  return (
    <div
      aria-hidden="true"
      className="scenery scene-ocean pointer-events-none fixed inset-0 hidden overflow-hidden min-[1080px]:block print:hidden"
    >
      <div className="ocean-frame absolute left-0 aspect-video">
        <div className="ocean-paint absolute inset-0 bg-[length:100%_100%]" />
        {WATER.map(({ left, top, width, height, move, seconds, delay }) => (
          <span
            key={`${left} ${top}`}
            className={`hills-move ocean-paint ocean-water absolute ${move}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              backgroundSize: `${10000 / width}% ${10000 / height}%`,
              backgroundPosition: `${(left / (100 - width)) * 100}% ${(top / (100 - height)) * 100}%`,
              animationDuration: `${seconds}s`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
        {GLITTER.map(([top, width], i) => (
          <span
            key={top}
            className="hills-move ocean-glitter absolute h-[0.35%] rounded-full"
            style={{
              top: `${top}%`,
              left: `${74.8 - width / 2 + (i % 3) * 0.4 - 0.4}%`,
              width: `${width}%`,
              animationDuration: `${2.6 + (i % 4) * 0.7}s`,
              animationDelay: `${i * -0.9}s`,
            }}
          />
        ))}
        {STARS.map(([left, top], i) => (
          <span
            key={left}
            className="hills-move hills-stars absolute hidden h-[2px] w-[2px] rounded-full bg-[#dbe9ee] dark:block"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -1.7}s` }}
          />
        ))}
      </div>
      <div className="ocean-haze absolute inset-0" />
      <Birds top="22%" seconds={58} delay={-8} size={20} className="text-[#4d5a68]" />
      <Birds top="12%" seconds={76} delay={-60} size={14} className="text-[#4d5a68]" />
    </div>
  );
}
