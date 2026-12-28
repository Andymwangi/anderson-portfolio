import { describe, expect, it } from "vitest";
import { arrival, CHEETAH, GAZELLE, route, strideSeconds } from "@/lib/chase";

describe("the chase", () => {
  it("keeps the gazelle ahead, and further ahead by the end", () => {
    const gap = (x: number) => arrival(CHEETAH, x) - arrival(GAZELLE, x);
    expect(gap(0)).toBeGreaterThan(0.3);
    for (let x = 0; x < 1900; x += 100) expect(gap(x + 100)).toBeGreaterThan(gap(x));
  });

  it("is over in under ten seconds", () => {
    expect(CHEETAH.start + route(CHEETAH).total).toBeLessThan(10);
  });

  it.each([GAZELLE, CHEETAH])("runs forwards from off one side to off the other", (runner) => {
    const { frames } = route(runner);
    const offsets = frames.map(({ offset }) => offset);
    expect(offsets[0]).toBe(0);
    expect(offsets.at(-1)).toBeCloseTo(1);
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
  });

  it.each([GAZELLE, CHEETAH])("covers exactly one stride of ground in each stride of legs", (runner) => {
    expect(strideSeconds(runner) * runner.speed).toBeCloseTo(runner.stride * runner.size);
  });
});
