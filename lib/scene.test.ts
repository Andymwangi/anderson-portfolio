import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { chooseScene, currentScene, hasChosen, sceneScript } from "./scene";

const MINUTE = 60_000;
let stored: Record<string, string>;

/** Loads a page: a fresh document, then the script. */
function open() {
  vi.stubGlobal("document", { documentElement: { dataset: {} } });
  new Function(sceneScript)();
  return currentScene();
}

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-29T09:00:00Z") });
  stored = {};
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored[key] ?? null,
    setItem: (key: string, value: string) => void (stored[key] = value),
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("scene", () => {
  it("shows the savannah first and keeps it through the visit", () => {
    expect(open()).toBe("savanna");
    vi.advanceTimersByTime(20 * MINUTE);
    expect(open()).toBe("savanna");
    vi.advanceTimersByTime(20 * MINUTE);
    expect(open()).toBe("savanna");
  });

  it("swaps on each new visit", () => {
    open();
    vi.advanceTimersByTime(31 * MINUTE);
    expect(open()).toBe("ocean");
    vi.advanceTimersByTime(31 * MINUTE);
    expect(open()).toBe("savanna");
  });

  it("keeps a chosen scene for the visit, and opens the next visit on it", () => {
    const chosen = () => JSON.parse(stored.scene).chosen;
    open();
    expect(chosen()).toBe(false);
    chooseScene("ocean");
    expect(hasChosen()).toBe(true);
    vi.advanceTimersByTime(20 * MINUTE);
    expect([open(), chosen()]).toEqual(["ocean", true]);
    vi.advanceTimersByTime(24 * 60 * MINUTE);
    expect([open(), chosen()]).toEqual(["ocean", false]);
    vi.advanceTimersByTime(24 * 60 * MINUTE);
    expect(open()).toBe("savanna");
  });

  it.each(["not json", "null", '{"scene":"moon","at":0}', "[]"])("falls back to the savannah for %s", (value) => {
    stored.scene = value;
    expect(open()).toBe("savanna");
  });

  it("works when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
    expect(open()).toBe("savanna");
    chooseScene("ocean");
    expect(currentScene()).toBe("ocean");
  });
});
