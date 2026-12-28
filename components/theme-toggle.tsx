"use client";

import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/icons";

/** Both icons are rendered and CSS picks one, so the server and client markup always match. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  /** Opens the new theme as a circle that grows out of the button. */
  async function sweep({ currentTarget }: MouseEvent<HTMLButtonElement>) {
    const change = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return change();

    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    try {
      await document.startViewTransition(() => flushSync(change)).ready;
    } catch {
      // The browser skipped the effect, for example after a second quick press. The theme still changes.
      return;
    }
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
      { duration: 750, easing: "cubic-bezier(0.45, 0, 0.25, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  }

  return (
    <button
      type="button"
      onClick={sweep}
      aria-label="Switch between light and dark"
      className="btn btn-round"
    >
      <Icon name="moon" size={18} className="dark:hidden" />
      <Icon name="sun-2" size={18} className="hidden dark:block" />
    </button>
  );
}
