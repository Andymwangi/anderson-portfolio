"use client";

import { Icon } from "@/components/icons";
import { chooseScene, currentScene, loadPainting } from "@/lib/scene";
import { sweepFrom } from "@/lib/sweep";

/** Both labels are rendered and CSS shows one, so the server and client markup always match. */
export function SceneSwitch() {
  async function change(button: HTMLButtonElement) {
    const next = currentScene() === "ocean" ? "savanna" : "ocean";
    if (next === "ocean") await loadPainting(document.documentElement.classList.contains("dark") ? "night" : "day");
    await sweepFrom(button, () => chooseScene(next));
  }

  return (
    <button
      type="button"
      onClick={(event) => change(event.currentTarget)}
      title="Change the background"
      className="btn fixed bottom-5 right-5 z-30 !hidden min-[1080px]:!inline-flex print:!hidden"
    >
      <span className="scene-savanna flex items-center gap-2">
        <Icon name="water" />
        <span className="max-[1219px]:sr-only">See the ocean</span>
      </span>
      <span className="scene-ocean flex items-center gap-2">
        <Icon name="leaf" />
        <span className="max-[1219px]:sr-only">See the savannah</span>
      </span>
    </button>
  );
}
