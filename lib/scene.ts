export type Scene = "savanna" | "ocean";

const KEY = "scene";
/** Pages opened within this long of each other count as one visit. */
const VISIT = 30 * 60_000;

/**
 * Runs before the page is painted, so the right scene is there from the start. The first visit opens on the savannah
 * and every new visit on the other scene. A chosen scene stays for the visit, and the next visit opens on it.
 */
export const sceneScript = `(function(){var d=document.documentElement,n=Date.now(),s="savanna",c=false;try{var v=JSON.parse(localStorage.getItem("${KEY}"));if(v&&(v.scene==="savanna"||v.scene==="ocean")){var h=n-v.at<${VISIT};c=v.chosen===true&&h;s=v.chosen===true||h?v.scene:v.scene==="ocean"?"savanna":"ocean"}}catch(e){}d.dataset.scene=s;try{localStorage.setItem("${KEY}",JSON.stringify({scene:s,at:n,chosen:c}))}catch(e){}})()`;

export const currentScene = (): Scene => (document.documentElement.dataset.scene === "ocean" ? "ocean" : "savanna");

function show(scene: Scene, chosen: boolean) {
  document.documentElement.dataset.scene = scene;
  try {
    localStorage.setItem(KEY, JSON.stringify({ scene, at: Date.now(), chosen }));
  } catch {
    // Storage is blocked. The scene still changes for this page.
  }
}

/** Kept in memory as well, so a choice holds for the page when storage is blocked. */
let picked = false;

export function chooseScene(scene: Scene) {
  picked = true;
  show(scene, true);
}

export function hasChosen() {
  if (picked) return true;
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "null")?.chosen === true;
  } catch {
    return false;
  }
}

const FADE = 6_000;

/**
 * Fades slowly to the other scene. Both are drawn meanwhile, with the ocean on top, so only the ocean has to fade.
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
    show(next, false);
  } catch {
    // Cancelled part way through.
  } finally {
    delete root.dataset.blend;
    fades.forEach((fade) => fade.cancel());
  }
}

/** Waits for the two paintings before they are shown, but never for long. Small screens only have the cover. */
export async function loadPainting(scene: Scene, time: "day" | "night") {
  if (!window.matchMedia("(min-width: 1080px)").matches) return;
  const ready = ["left", "right"].map((side) => {
    const painting = new Image();
    painting.src = `/${scene}/${side}-${time}.webp`;
    return painting.decode().catch(() => {});
  });
  await Promise.race([Promise.all(ready), new Promise((resolve) => setTimeout(resolve, 2_500))]);
}
