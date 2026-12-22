import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-familjen)", "system-ui", "sans-serif"] },
      colors: {
        page: "var(--page)",
        sheet: "var(--sheet)",
        raise: "var(--raise)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        field: "var(--field)",
        accent: "var(--accent)",
        fill: "var(--fill)",
        "on-fill": "var(--on-fill)",
        blue: "var(--blue)",
      },
    },
  },
} satisfies Config;
