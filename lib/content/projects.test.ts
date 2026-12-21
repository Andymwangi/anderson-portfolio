import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { alsoBuilt, getNextProject, getProject, projects } from "./projects";

describe("projects", () => {
  it("has a unique, url-safe slug for every project", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("shows impact for every live project and none in development", () => {
    for (const p of projects) expect(Boolean(p.impact?.length), p.slug).toBe(p.status === "Live");
  });

  it("points at screenshots that exist", () => {
    for (const p of projects)
      for (const shot of [p.screenshot, ...(p.moreScreenshots ?? [])])
        expect(existsSync(path.join("public", shot.src)), shot.src).toBe(true);
  });

  it("does not list a main project again under also built", () => {
    const names = projects.map((p) => p.name);
    expect(alsoBuilt.filter((name) => names.includes(name))).toEqual([]);
  });

  it("visits every project once by following next, then returns to the first", () => {
    const seen = [projects[0].slug];
    for (let i = 1; i < projects.length; i++) seen.push(getNextProject(seen[i - 1]).slug);
    expect(new Set(seen).size).toBe(projects.length);
    expect(getNextProject(seen[seen.length - 1]).slug).toBe(projects[0].slug);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProject("nope")).toBeUndefined();
  });
});
