/** Part of a painting that moves over it, in percent of its size. The soft edge hides where it begins. */
export type Patch = { left: number; top: number; width: number; height: number; move: string; seconds: number; delay: number };

export function Patches({ paint, patches }: { paint: string; patches: Patch[] }) {
  return patches.map(({ left, top, width, height, move, seconds, delay }) => (
    <span
      key={`${left} ${top}`}
      className={`hills-move paint-patch absolute ${paint} ${move}`}
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
        backgroundSize: `${10000 / width}% ${10000 / height}%`,
        backgroundPosition: `${(left / (100 - width)) * 100}% ${(top / (100 - height)) * 100}%`,
        animationDuration: `${seconds}s`,
        animationDelay: `${delay}s`,
      }}
    />
  ));
}
