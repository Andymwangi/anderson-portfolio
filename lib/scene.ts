export type Scene = "savanna" | "ocean";

/** Every page load opens on the ocean. Nothing is stored, so an earlier choice never stops the scenes from changing. */
export const currentScene = (): Scene => (document.documentElement.dataset.scene === "savanna" ? "savanna" : "ocean");

function show(scene: Scene) {
  document.documentElement.dataset.scene = scene;
}

/** A picked scene stays until the page is loaded again. */
let picked = false;

export function chooseScene(scene: Scene) {
  picked = true;
  show(scene);
}

export const hasChosen = () => picked;

const FADE = 4_000;

/**
 * Fades to the other scene. Both are drawn meanwhile, with the ocean on top, so only the ocean has to fade.
 * The page itself is never touched, and `signal` drops the fade and leaves the scene as it was.
 */
export async function blendScenes(signal: AbortSignal) {
  const root = document.documentElement;
  const next: Scene = currentScene() === "ocean" ? "savanna" : "ocean";
  const [from, to] = next === "ocean" ? [0, 1] : [1, 0];
  const fades = [...document.querySelectorAll(".scene-blend.scene-ocean")].map((layer) =>
    layer.animate({ opacity: [from, to] }, { duration: FADE, easing: "ease-in-out", fill: "both" }),
  );
  fades.forEach((fade) => fade.pause());
  root.dataset.blend = "";
  try {
    await loadPainting(next, root.classList.contains("dark") ? "night" : "day");
    if (signal.aborted) return;
    fades.forEach((fade) => fade.play());
    const stop = () => fades.forEach((fade) => fade.cancel());
    signal.addEventListener("abort", stop, { once: true });
    await Promise.all(fades.map((fade) => fade.finished));
    show(next);
  } catch {
    // Cancelled part way through.
  } finally {
    delete root.dataset.blend;
    fades.forEach((fade) => fade.cancel());
  }
}

/** Waits for the cover and the two paintings before they are shown, but never for long. Small screens only have the cover. */
export async function loadPainting(scene: Scene, time: "day" | "night") {
  const pictures = [...document.querySelectorAll<HTMLImageElement>(`[data-cover="${scene}-${time}"]`)];
  // A hidden lazy picture is not fetched until it is asked for.
  pictures.forEach((cover) => (cover.loading = "eager"));
  if (window.matchMedia("(min-width: 1080px)").matches) {
    for (const side of ["left", "right"]) {
      const painting = new Image();
      painting.src = `/${scene}/${side}-${time}.webp`;
      pictures.push(painting);
    }
  }
  const ready = pictures.map((picture) => picture.decode().catch(() => {}));
  await Promise.race([Promise.all(ready), new Promise((resolve) => setTimeout(resolve, 2_500))]);
}
