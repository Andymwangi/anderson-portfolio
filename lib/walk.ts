/** An animal that walks in from one side, stands for a while, and walks on. Distances are in pixels of the paintings. */
export type Walk = {
  frames: number;
  /** Ground covered in one stride, on the sheet the animal was cut from. scripts/walk.mjs prints it. */
  stride: number;
  /** Seconds a stride takes. */
  pace: number;
  /** Whole strides walked before and after it stands. */
  before: number;
  after: number;
  /** Seconds it stands. A whole number of strides, so it sets off on the same foot. */
  stand: number;
};

export const GIRAFFE: Walk = { frames: 20, stride: 79.4, pace: 2.1, before: 13, after: 12, stand: 37.8 };
export const ZEBRA: Walk = { frames: 16, stride: 69.7, pace: 1.35, before: 10, after: 32, stand: 40.5 };

/** The whole round, and how it splits up, for an animal drawn at `size`. Animals walk to the left. */
export function round({ stride, pace, before, after, stand }: Walk, size: number) {
  const seconds = (before + after) * pace + stand;
  return {
    seconds,
    arrives: (before * pace) / seconds,
    leaves: (before * pace + stand) / seconds,
    from: before * stride * size,
    to: -after * stride * size,
  };
}
