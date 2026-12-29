export type Scene = "savanna" | "ocean";

const KEY = "scene";
/** Pages opened within this long of each other count as one visit. */
const VISIT = 30 * 60_000;

/**
 * Runs before the page is painted, so the right scene is there from the start. A chosen scene stays. Otherwise the
 * first visit shows the savannah and every new visit swaps to the other scene.
 */
export const sceneScript = `(function(){var d=document.documentElement,n=Date.now(),s="savanna",c=false;try{var v=JSON.parse(localStorage.getItem("${KEY}"));if(v&&(v.scene==="savanna"||v.scene==="ocean")){c=v.chosen===true;s=c||n-v.at<${VISIT}?v.scene:v.scene==="ocean"?"savanna":"ocean"}}catch(e){}d.dataset.scene=s;try{localStorage.setItem("${KEY}",JSON.stringify({scene:s,at:n,chosen:c}))}catch(e){}})()`;

export const currentScene = (): Scene => (document.documentElement.dataset.scene === "ocean" ? "ocean" : "savanna");

export function chooseScene(scene: Scene) {
  document.documentElement.dataset.scene = scene;
  try {
    localStorage.setItem(KEY, JSON.stringify({ scene, at: Date.now(), chosen: true }));
  } catch {
    // Storage is blocked. The scene still changes for this page.
  }
}

/** Waits for the two paintings before they are shown, but never for long. */
export async function loadPainting(scene: Scene, time: "day" | "night") {
  const ready = ["left", "right"].map((side) => {
    const painting = new Image();
    painting.src = `/${scene}/${side}-${time}.webp`;
    return painting.decode().catch(() => {});
  });
  await Promise.race([Promise.all(ready), new Promise((resolve) => setTimeout(resolve, 2_500))]);
}
