import { FIELDS, heightAt, WIDTH } from "@/lib/ridges";

/** One frame of the strips in public/chase, and the spot on the ground under the animal. */
export const CELL = { width: 220, height: 130, x: 116, y: 118 };
export const FRAMES = 16;

export type Runner = { size: number; speed: number; stride: number; start: number };

/** Speeds are in scene units a second. The gazelle is a little faster, so it pulls away. */
export const GAZELLE: Runner = { size: 0.42, speed: 292, stride: 257, start: 0 };
export const CHEETAH: Runner = { size: 0.42, speed: 274, stride: 276, start: 0.4 };

const FROM = -70;
const TO = WIDTH + 70;
const STEP = 20;
/** This stretch is always behind the page, so they hurry through it and the gap stays short. */
const HIDDEN = { from: 760, to: 1160, hurry: 2.5 };
/** How far down the hill they run, just in front of the trees. */
const DOWN = 15;

const paceAt = (x: number, speed: number) => (x >= HIDDEN.from && x < HIDDEN.to ? speed * HIDDEN.hurry : speed);
export const groundAt = (x: number) => heightAt(FIELDS, x) + DOWN;

/** Seconds from the start of the chase until a runner reaches x. */
export function arrival({ speed, start }: Runner, x: number) {
  let seconds = start;
  for (let at = FROM; at < x; at += STEP) seconds += Math.min(STEP, x - at) / paceAt(at, speed);
  return seconds;
}

/** One stride, timed so that the planted feet stay put on the ground. */
export const strideSeconds = ({ size, speed, stride }: Runner) => (stride * size) / speed;

/** The run along the ridge, leaning with the slope. Distances are shares of the frame, so it fits any screen. */
export function route(runner: Runner) {
  const total = arrival(runner, TO) - runner.start;
  const frames = [];
  for (let x = FROM; x <= TO; x += STEP) {
    const slope = (Math.atan2(groundAt(x + 24) - groundAt(x - 24), 48) * 180) / Math.PI;
    const left = ((x - CELL.x * runner.size) / (CELL.width * runner.size)) * 100;
    const top = ((groundAt(x) - CELL.y * runner.size) / (CELL.height * runner.size)) * 100;
    frames.push({
      offset: Math.min(1, (arrival(runner, x) - runner.start) / total),
      transform: `translate(${left.toFixed(2)}%, ${top.toFixed(2)}%) rotate(${slope.toFixed(2)}deg)`,
    });
  }
  return { frames, total };
}
