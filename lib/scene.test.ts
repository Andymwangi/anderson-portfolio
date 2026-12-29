import { afterEach, beforeEach, expect, it, vi } from "vitest";

/** Loads a page: a fresh document and a fresh copy of the module. */
async function open() {
  vi.resetModules();
  vi.stubGlobal("document", { documentElement: { dataset: {} } });
  return import("./scene");
}

let scene: Awaited<ReturnType<typeof open>>;
beforeEach(async () => {
  scene = await open();
});
afterEach(() => vi.unstubAllGlobals());

it("opens on the ocean", () => {
  expect(scene.currentScene()).toBe("ocean");
  expect(scene.hasChosen()).toBe(false);
});

it("holds a picked scene while the page is open", () => {
  scene.chooseScene("savanna");
  expect([scene.currentScene(), scene.hasChosen()]).toEqual(["savanna", true]);
  scene.chooseScene("ocean");
  expect([scene.currentScene(), scene.hasChosen()]).toEqual(["ocean", true]);
});

it("forgets the choice on the next page load", async () => {
  scene.chooseScene("savanna");
  scene = await open();
  expect([scene.currentScene(), scene.hasChosen()]).toEqual(["ocean", false]);
});
