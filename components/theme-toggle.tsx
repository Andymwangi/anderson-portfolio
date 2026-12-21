"use client";

import { useTheme } from "next-themes";
import { Icon } from "@/components/icons";

/** Both icons are rendered and CSS picks one, so the server and client markup always match. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
      className="flex h-11 w-11 items-center justify-center"
    >
      <Icon name="moon" size={22} className="dark:hidden" />
      <Icon name="sun" size={22} className="hidden dark:block" />
    </button>
  );
}
