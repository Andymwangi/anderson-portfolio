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
      className="btn btn-round"
    >
      <Icon name="moon" size={18} className="dark:hidden" />
      <Icon name="sun-2" size={18} className="hidden dark:block" />
    </button>
  );
}
