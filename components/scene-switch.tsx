"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/icons";
import { useSignal } from "@/components/signal";
import { blendScenes, chooseScene, currentScene, hasChosen, loadPainting } from "@/lib/scene";
import { sweepFrom } from "@/lib/sweep";

/** The ocean gives way early, so most visitors see the change. After that each scene stays longer. */
const FIRST = 20_000;
const STAY = 60_000;
const RETRY = 5_000;

/** Counted across pages, so moving around the site does not start it again. */
let due = 0;

const quiet = () =>
  document.visibilityState === "visible" &&
  !document.querySelector("dialog[open], [data-runner]") &&
  !document.activeElement?.matches("input, textarea, select") &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Blends the scenes into each other over and over, until the visitor picks one. Both labels are rendered and CSS shows one, so the server and client markup always match. */
export function SceneSwitch() {
  const { on } = useSignal();
  const blend = useRef<AbortController>(null);

  useEffect(() => {
    if (!on) return;
    const control = new AbortController();
    blend.current = control;
    due ||= Date.now() + FIRST;
    let timer: number;
    const wait = () => {
      timer = window.setTimeout(async () => {
        if (control.signal.aborted || hasChosen()) return;
        if (quiet()) {
          await blendScenes(control.signal);
          due = Date.now() + STAY;
        } else {
          due = Date.now() + RETRY;
        }
        if (!control.signal.aborted) wait();
      }, Math.max(RETRY, due - Date.now()));
    };
    wait();
    return () => {
      window.clearTimeout(timer);
      control.abort();
    };
  }, [on]);

  async function change(button: HTMLButtonElement) {
    blend.current?.abort();
    const next = currentScene() === "ocean" ? "savanna" : "ocean";
    await loadPainting(next, document.documentElement.classList.contains("dark") ? "night" : "day");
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
