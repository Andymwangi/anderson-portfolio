import { expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

it("allows again once the window ends", () => {
  const allow = createRateLimiter({ limit: 1, windowMs: 100 });
  expect(allow("a", 0)).toBe(true);
  expect(allow("a", 99)).toBe(false);
  expect(allow("a", 100)).toBe(true);
});

it("keeps memory bounded by dropping the oldest key", () => {
  const allow = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
  for (const key of ["a", "b", "c"]) allow(key, 0);
  expect(allow("a", 1)).toBe(true);
  expect(allow("c", 1)).toBe(false);
});
