"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { across, down, WIDTH } from "@/components/painting";
import { round, type Walk } from "@/lib/walk";

type Props = {
  art: string;
  walk: Walk;
  /** The box of one walking frame on the sheet, and the spot on the ground both drawings share. */
  frame: [x: number, y: number, width: number, height: number];
  foot: [x: number, y: number];
  x: number;
  y: number;
  size: number;
  /** Seconds into the round when the page opens. */
  begin: number;
  children: ReactNode;
};

/** Walks an animal through the scene. It stands as `children`, and that is all there is when motion is off. */
export function Walker({ art, walk, frame, foot, x, y, size, begin, children }: Props) {
  const route = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = route.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [legs, still] = [...element.children] as HTMLElement[];
    const { seconds, arrives, leaves, from, to } = round(walk, size);
    const timing = { duration: seconds * 1000, iterations: Infinity };
    const place = (distance: number) => `translateX(${((distance / WIDTH) * 100).toFixed(2)}%)`;
    const swap = 0.25 / seconds;
    const shown = (walking: number, standing: number) => [
      { opacity: walking, offset: 0 },
      { opacity: walking, offset: arrives },
      { opacity: standing, offset: arrives + swap },
      { opacity: standing, offset: leaves - swap },
      { opacity: walking, offset: leaves },
      { opacity: walking, offset: 1 },
    ];
    const animations = [
      element.animate(
        [
          { transform: place(from), offset: 0 },
          { transform: place(0), offset: arrives },
          { transform: place(0), offset: leaves },
          { transform: place(to), offset: 1 },
        ],
        timing,
      ),
      legs.animate(shown(1, 0), timing),
      still.animate(shown(0, 1), timing),
      // Held to the same clock, so the feet land where the ground is.
      legs.firstElementChild!.animate([{ transform: "none" }, { transform: "translateX(-100%)" }], {
        duration: walk.pace * 1000,
        easing: `steps(${walk.frames})`,
        iterations: Infinity,
      }),
    ];
    animations.forEach((animation) => (animation.currentTime = begin * 1000));
    // The signal switch stops the walk with the rest of the scene.
    const stop = new MutationObserver(() => {
      const off = document.documentElement.dataset.signal === "off";
      animations.forEach((animation) => (off ? animation.pause() : animation.play()));
    });
    stop.observe(document.documentElement, { attributeFilter: ["data-signal"] });
    return () => {
      stop.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [walk, size, begin]);

  const [left, top, width, height] = frame;
  return (
    <span ref={route} className="absolute inset-0 dark:hidden">
      <span
        className="absolute overflow-hidden opacity-0"
        style={{
          left: across(x - (foot[0] - left) * size),
          top: down(y - (foot[1] - top) * size),
          width: `${((width * size) / WIDTH) * 100}%`,
          aspectRatio: `${width} / ${height}`,
        }}
      >
        <span className="absolute left-0 top-0 h-full bg-[length:100%_100%]" style={{ width: `${walk.frames * 100}%`, backgroundImage: `url(/${art}.webp)` }} />
      </span>
      <span className="absolute inset-0">{children}</span>
    </span>
  );
}
