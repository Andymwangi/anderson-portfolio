import { describe, expect, it } from "vitest";
import { sections, sectionsFrom } from "./site";

describe("sectionsFrom", () => {
  it("keeps the usual order for the first section", () => {
    expect(sectionsFrom("work")).toEqual(sections.map(({ id }) => id));
  });

  it("puts the chosen section first and the ones before it at the end", () => {
    expect(sectionsFrom("education")).toEqual([
      "education",
      "about",
      "contact",
      "work",
      "experience",
      "services",
      "stack",
    ]);
  });

  it("never drops a section", () => {
    for (const { id } of sections) expect(new Set(sectionsFrom(id)).size).toBe(sections.length);
  });
});
