import type { ReactNode } from "react";

/** Key widths on each row, in units of one letter key. Every row adds up to 15. */
const ROWS = [
  Array<number>(15).fill(1),
  [...Array<number>(13).fill(1), 2],
  [1.5, ...Array<number>(12).fill(1), 1.5],
  [1.75, ...Array<number>(11).fill(1), 2.25],
  [2.25, ...Array<number>(10).fill(1), 2.75],
  [1, 1, 1, 1.25, 5.5, 1.25, 1, 1, 1, 1],
];
const UNIT = 16;
const GAP = 1.6;

const KEYS = ROWS.flatMap((row, r) => {
  let x = 30;
  // The function row is half the height of the others.
  const y = r === 0 ? 15 : 9 + r * UNIT;
  return row.map((units) => {
    const key = { x, y, width: units * UNIT - GAP, height: r === 0 ? 8 : UNIT - GAP };
    x += units * UNIT;
    return key;
  });
});

const BODY = [1, 2, 3, 4, 5, 6];

function Deck() {
  return (
    <svg viewBox="0 0 300 196" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="laptop-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c3c6cd" />
          <stop offset="0.55" stopColor="#dfe1e6" />
          <stop offset="1" stopColor="#b9bdc6" />
        </linearGradient>
        <pattern id="laptop-speaker" width="2.6" height="2.6" patternUnits="userSpaceOnUse">
          <circle cx="1.3" cy="1.3" r="0.6" fill="#7d828d" />
        </pattern>
      </defs>
      <rect width="300" height="196" rx="8" fill="url(#laptop-metal)" />
      <rect x="40" width="220" height="5" rx="1.5" fill="#23262e" />
      <rect x="10" y="15" width="13" height="89" fill="url(#laptop-speaker)" />
      <rect x="277" y="15" width="13" height="89" fill="url(#laptop-speaker)" />
      <rect x="27.5" y="12.5" width="243.4" height="94" rx="3" fill="#0c0e13" />
      {KEYS.map((key) => (
        <rect key={`${key.x}-${key.y}`} {...key} rx="1.6" fill="#262a33" stroke="#3d424e" strokeWidth="0.4" />
      ))}
      <rect x="93" y="115" width="114" height="72" rx="4" fill="#d3d6dc" stroke="#a4a8b2" strokeWidth="0.7" />
      <path d="M130 196a4 4 0 0 0 4-3.4h32a4 4 0 0 0 4 3.4z" transform="translate(0 -0.2)" fill="#9da1ab" />
    </svg>
  );
}

/** An open laptop. Its screen is `children`, and the lid turns on the hinge at the back of the keyboard. */
export function Laptop({ children, control }: { children: ReactNode; control: ReactNode }) {
  return (
    <div className="origin-bottom [transform-style:preserve-3d] [transform:rotateX(-13deg)]">
      <div className="relative origin-bottom [transform-style:preserve-3d] [transform:rotateX(9deg)]">
        {[1, 2, 3].map((layer) => (
          <span
            key={layer}
            aria-hidden="true"
            className="absolute inset-0 rounded-t-[1.5cqw] bg-[#a9adb7]"
            style={{ transform: `translateZ(${layer * -0.25}cqw)` }}
          />
        ))}
        <div className="relative rounded-t-[1.5cqw] bg-[#c9ccd3] p-[0.18cqw] pb-0">
          <div className="relative rounded-t-[1.35cqw] bg-[#090a0e] p-[0.9cqw] pb-[1.5cqw]">
            {children}
            {/* Camera, and light falling across the glass. */}
            <span aria-hidden="true" className="absolute left-1/2 top-[0.3cqw] h-[0.35cqw] w-[0.35cqw] rounded-full bg-[#2c3444]" />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-t-[1.35cqw] bg-[linear-gradient(115deg,rgb(255_255_255/0.16)_0%,rgb(255_255_255/0.05)_28%,transparent_28.3%)]"
            />
          </div>
        </div>
        {control}
      </div>
      <div
        aria-hidden="true"
        className="absolute left-0 top-full aspect-[300/196] w-full origin-top [transform-style:preserve-3d] [transform:rotateX(90deg)]"
      >
        <span className="absolute inset-[2%] rounded-[2cqw] bg-black/50 blur-[2cqw] [transform:translateZ(-2.4cqw)]" />
        {BODY.map((layer) => (
          <span
            key={layer}
            className={`absolute inset-0 rounded-[1.6cqw] ${layer === 1 ? "bg-[#eceef1]" : layer < 5 ? "bg-[#a3a7b1]" : "bg-[#6f737e]"}`}
            style={{ transform: `translateZ(${layer * -0.22}cqw)` }}
          />
        ))}
        <Deck />
      </div>
    </div>
  );
}
