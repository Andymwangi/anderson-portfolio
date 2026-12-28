import { expect, it } from "vitest";
import { projects } from "./projects";

const scenes = projects.flatMap(({ name, scene }) => (scene ? [{ name, devices: scene.devices }] : []));

it.each(scenes)("$name has enough screens for the front and both sides, each named and described", ({ devices }) => {
  expect(devices.length).toBeGreaterThanOrEqual(3);
  expect(new Set(devices.map(({ caption }) => caption)).size).toBe(devices.length);
  for (const { alt } of devices) expect(alt.length).toBeGreaterThan(20);
});
