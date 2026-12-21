import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      colors: {
        page: token("page"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        field: token("field"),
        "field-line": token("field-line"),
        accent: token("accent"),
        "on-field": token("on-field"),
        "on-field-muted": token("on-field-muted"),
        "bead-off": token("bead-off"),
        "bead-green": token("bead-green"),
      },
    },
  },
};

export default config;
