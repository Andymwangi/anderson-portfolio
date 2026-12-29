import type { ReactNode } from "react";

/** The part of the tall original pictures that is shown. Places in a scene are in pixels of those pictures. */
const PICTURE = { left: 14, top: 20, width: 728, height: 1294 };
export const WIDTH = PICTURE.width;
export const across = (x: number) => `${((x - PICTURE.left) / PICTURE.width) * 100}%`;
export const down = (y: number) => `${((y - PICTURE.top) / PICTURE.height) * 100}%`;

/** Part of a painting that moves over it, in percent of its size. The soft edge hides where it begins. */
export type Patch = { left: number; top: number; width: number; height: number; move: string; seconds: number; delay: number };
type Scene = "ocean" | "savanna";

/** One tall painting beside the page, kept to the outer edge, and its mirror image carrying on behind the page. */
export function Side({ scene, side, patches, children }: { scene: Scene; side: "left" | "right"; patches: Patch[]; children?: ReactNode }) {
  const paint = `${scene}-${side}`;
  return (
    <div className={`side absolute ${side === "left" ? "left-0" : "right-0"}`}>
      <div className={`absolute inset-y-0 w-full -scale-x-100 bg-[length:100%_100%] ${paint} ${side === "left" ? "left-full" : "side-meet right-full"}`} />
      <div className={`absolute inset-0 bg-[length:100%_100%] ${paint}`} />
      {patches.map(({ left, top, width, height, move, seconds, delay }) => (
        <span
          key={`${left} ${top}`}
          className={`hills-move paint-patch absolute ${paint} ${move}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${width}%`,
            height: `${height}%`,
            backgroundSize: `${10000 / width}% ${10000 / height}%`,
            backgroundPosition: `${width < 100 ? (left / (100 - width)) * 100 : 0}% ${(top / (100 - height)) * 100}%`,
            animationDuration: `${seconds}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
      {children}
    </div>
  );
}

/** Something cut from a sheet by scripts/cut-scenes.mjs: its box on the sheet, and the spot where it meets the ground. */
export type Drawing = { box: [x: number, y: number, width: number, height: number]; foot: [x: number, y: number] };
export type Place = { x: number; y: number; size: number; flip?: boolean };

/** Stands a drawing on a spot in the painting. */
export function Stand({ drawing, x, y, size, flip, shade = true, wary, className = "", children }: Place & { drawing: Drawing; shade?: boolean; wary?: "calm" | "raised"; className?: string; children: ReactNode }) {
  const { box, foot } = drawing;
  const [left, top, width, height] = box;
  return (
    <span
      data-wary={wary}
      className={`absolute ${className}`}
      style={{
        left: across(x - (foot[0] - left) * size),
        top: down(y - (foot[1] - top) * size),
        width: `${((width * size) / PICTURE.width) * 100}%`,
        height: `${((height * size) / PICTURE.height) * 100}%`,
        transform: flip ? "scaleX(-1)" : undefined,
        transformOrigin: `${((foot[0] - left) / width) * 100}% 100%`,
      }}
    >
      {shade && <span className="paint-shade absolute -bottom-[4%] left-[6%] h-[14%] w-[88%]" />}
      {children}
    </span>
  );
}

/** One layer of a drawing, turning about a joint. */
export function Part({ art, drawing, joint, move = "", delay = 0 }: { art: string; drawing: Drawing; joint?: [x: number, y: number]; move?: string; delay?: number }) {
  const [left, top, width, height] = drawing.box;
  return (
    <span
      className={`hills-move absolute inset-0 bg-[length:100%_100%] ${move}`}
      style={{
        backgroundImage: `url(/${art}.webp)`,
        transformOrigin: joint ? `${((joint[0] - left) / width) * 100}% ${((joint[1] - top) / height) * 100}%` : "50% 100%",
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export function Stars({ places }: { places: [left: number, top: number][] }) {
  return places.map(([left, top], i) => (
    <span
      key={left}
      className="hills-move hills-stars absolute hidden h-[2px] w-[2px] rounded-full bg-[#dbe9ee] dark:block"
      style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -1.7}s` }}
    />
  ));
}
