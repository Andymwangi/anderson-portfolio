import { expect, it } from "vitest";
import { toWeeks } from "./activity";

const day = (date: string) => ({ date, count: 1, level: 1 });

it("pads the first week so days line up from Sunday", () => {
  const weeks = toWeeks([day("2026-12-22"), day("2026-12-23")]);
  expect(weeks).toEqual([[null, null, day("2026-12-22"), day("2026-12-23")]]);
});

it("starts a new week on Sunday", () => {
  expect(toWeeks([day("2026-12-26"), day("2026-12-27")]).map((week) => week.length)).toEqual([7, 1]);
});

it("handles no days", () => expect(toWeeks([])).toEqual([]));
