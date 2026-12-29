"use client";

import { useEffect, useRef, useState } from "react";
import { useSignal } from "@/components/signal";
import { currentScene } from "@/lib/scene";
import { arrival, CELL, CHEETAH, FRAMES, GAZELLE, groundAt, HEIGHT, route, strideSeconds, WIDTH } from "@/lib/chase";

const WAIT = 20_000;
/** Time for the drawings to load before anything moves. */
const READY = 1_500;
const RUNNERS = [
  { art: "gazelle", runner: GAZELLE },
  { art: "cheetah", runner: CHEETAH },
];
const DUST = Array.from({ length: 34 }, (_, i) => 10 + i * 56).filter((x) => x < 700 || x > 1220);

/** Kept in memory only, so it runs once per visit and nothing is stored. */
let seen = false;

const canRun = () =>
  document.visibilityState === "visible" &&
  currentScene() === "savanna" &&
  !("blend" in document.documentElement.dataset) &&
  !document.querySelector("dialog[open]") &&
  window.matchMedia("(min-width: 1080px) and (prefers-reduced-motion: no-preference)").matches;

/** Once per visit a cheetah chases a gazelle along the hill and behind the page. The gazelle gets away. */
export function Chase() {
  const { on } = useSignal();
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!on) return;
    let timer: number;
    const start = () => {
      if (seen) return;
      if (canRun()) {
        seen = true;
        setRunning(true);
      } else {
        timer = window.setTimeout(start, 2_000);
      }
    };
    timer = window.setTimeout(start, WAIT);
    return () => {
      window.clearTimeout(timer);
      setRunning(false);
    };
  }, [on]);

  return running && <Run onEnd={() => setRunning(false)} />;
}

function Run({ onEnd }: { onEnd: () => void }) {
  const scene = useRef<HTMLDivElement>(null);
  const end = useRef(onEnd);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const animations: Animation[] = [];
    const animate = (target: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = target.animate(frames, { fill: "both", ...options });
      animations.push(animation);
      return animation;
    };

    RUNNERS.forEach(({ runner }, i) => {
      const frame = element.querySelectorAll("[data-runner]")[i];
      const { frames, total } = route(runner);
      animate(frame.firstElementChild!, [{ transform: "none" }, { transform: "translateX(-100%)" }], {
        duration: strideSeconds(runner) * 1000,
        easing: `steps(${FRAMES})`,
        iterations: Infinity,
      });
      animate(frame, frames, { duration: total * 1000, delay: READY + runner.start * 1000 });
    });

    element.querySelectorAll("[data-dust]").forEach((puff, i) => {
      animate(
        puff,
        [
          { opacity: 0, transform: "translate(-50%, -60%) scale(0.25)" },
          { opacity: 0.75, transform: "translate(-65%, -75%) scale(0.7)", offset: 0.2 },
          { opacity: 0, transform: "translate(-105%, -115%) scale(1.5)" },
        ],
        { duration: 1_100 + (i % 3) * 200, delay: READY + (arrival(CHEETAH, DUST[i]) + 0.06) * 1000, easing: "ease-out" },
      );
    });

    // The grazing gazelles hear them first, and only go back to the grass once it is quiet.
    const length = READY + (CHEETAH.start + route(CHEETAH).total) * 1000;
    const poses = [...(element.closest(".scenery")?.querySelectorAll<HTMLElement>("[data-wary]") ?? [])];
    const gazelles = [...new Set(poses.map((pose) => pose.parentElement))];
    poses.forEach((pose) => {
      const i = gazelles.indexOf(pose.parentElement);
      const [calm, wary] = pose.dataset.wary === "raised" ? [0, 1] : [1, 0];
      const begin = READY - 500 + i * 260;
      const duration = length - begin + 1_500 + i * 700;
      animate(
        pose,
        [
          { opacity: calm },
          { opacity: wary, offset: 140 / duration },
          { opacity: wary, offset: 1 - 260 / duration },
          { opacity: calm },
        ],
        { duration, delay: begin, fill: "none" },
      );
    });

    const last = animations[animations.length - 1];
    last.onfinish = () => end.current();
    return () => animations.forEach((animation) => animation.cancel());
  }, []);

  return (
    <div ref={scene} className="chase-stage absolute left-0 aspect-video w-full">
      {DUST.map((x, i) => (
        <span
          key={x}
          data-dust
          className="hills-dust absolute aspect-[2] rounded-full opacity-0"
          style={{
            left: `${(x / WIDTH) * 100}%`,
            top: `${(groundAt(x) / HEIGHT) * 100}%`,
            width: `${((26 + (i % 4) * 6) / WIDTH) * 100}%`,
          }}
        />
      ))}
      {RUNNERS.map(({ art, runner }) => (
        <span
          key={art}
          data-runner
          className="absolute left-0 top-0 overflow-hidden"
          style={{
            width: `${((CELL.width * runner.size) / WIDTH) * 100}%`,
            height: `${((CELL.height * runner.size) / HEIGHT) * 100}%`,
            transform: "translateX(-100%)",
            transformOrigin: `${(CELL.x / CELL.width) * 100}% ${(CELL.y / CELL.height) * 100}%`,
          }}
        >
          <span className={`hills-${art} absolute left-0 top-0 h-full bg-[length:100%_100%]`} style={{ width: `${FRAMES * 100}%` }} />
        </span>
      ))}
    </div>
  );
}
