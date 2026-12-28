import { expect, it } from "vitest";
import { projects } from "./projects";

const scenes = projects.flatMap(({ name, scenes }) => scenes.map((scene, i) => ({ name: `${name} set ${i + 1}`, devices: scene?.devices ?? [] })));

it.each(scenes)("$name has at least one screen, each named and described", ({ devices }) => {
  expect(devices.length).toBeGreaterThan(0);
  expect(new Set(devices.map(({ caption }) => caption)).size).toBe(devices.length);
  for (const { alt } of devices) expect(alt.length).toBeGreaterThan(20);
});
