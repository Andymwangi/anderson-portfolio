"use client";

import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { Icon } from "@/components/icons";
import { currentScene, loadPainting } from "@/lib/scene";
import { sweepFrom } from "@/lib/sweep";

/** Both icons are rendered and CSS picks one, so the server and client markup always match. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  async function change(button: HTMLButtonElement) {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    if (currentScene() === "ocean") await loadPainting(next === "dark" ? "night" : "day");
    await sweepFrom(button, () => flushSync(() => setTheme(next)));
  }

  return (
    <button
      type="button"
      onClick={(event) => change(event.currentTarget)}
      aria-label="Switch between light and dark"
      className="btn btn-round"
    >
      <Icon name="moon" size={18} className="dark:hidden" />
      <Icon name="sun-2" size={18} className="hidden dark:block" />
    </button>
  );
}
