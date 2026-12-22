import { expect, it } from "vitest";
import { getProject, nextProject, projects } from "./projects";

it("gives every project its own address", () => {
  const slugs = projects.map(({ slug }) => slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
});

it.each(projects)("$name has a client or owner, and described screenshots", (project) => {
  expect(Boolean(project.client)).not.toBe(Boolean(project.owner));
  for (const shot of project.shots) expect(shot.alt.length).toBeGreaterThan(20);
});

it("goes round every project and back to the first", () => {
  let slug = projects[0].slug;
  const seen = new Set<string>();
  while (!seen.has(slug)) {
    seen.add(slug);
    slug = nextProject(slug).slug;
  }
  expect(seen.size).toBe(projects.length);
  expect(slug).toBe(projects[0].slug);
});

it("finds nothing for an unknown address", () => expect(getProject("nope")).toBeUndefined());
