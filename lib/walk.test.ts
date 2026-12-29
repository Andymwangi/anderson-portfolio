import { describe, expect, it } from "vitest";
import { GIRAFFE, round, ZEBRA } from "@/lib/walk";

describe.each([["giraffe", GIRAFFE, 0.45], ["zebra", ZEBRA, 0.32]])("the %s walk", (_, walk, size) => {
  const { seconds, arrives, leaves, from, to } = round(walk, size);

  it("covers exactly one stride of ground in each stride of legs, both ways", () => {
    const step = walk.stride * size;
    expect(from / ((arrives * seconds) / walk.pace)).toBeCloseTo(step);
    expect(-to / (((1 - leaves) * seconds) / walk.pace)).toBeCloseTo(step);
  });

  it("stands for the time it should", () => {
    expect((leaves - arrives) * seconds).toBeCloseTo(walk.stand);
    expect(walk.stand / walk.pace).toBeCloseTo(Math.round(walk.stand / walk.pace));
  });
});
