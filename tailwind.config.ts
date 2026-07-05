import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "var(--bg)", 2: "var(--bg-2)", 3: "var(--bg-3)" },
        surface: { DEFAULT: "var(--surface)", 2: "var(--surface-2)" },
        ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)" },
        muted: "var(--muted)",
        gold: { DEFAULT: "var(--gold)", 2: "var(--gold-2)", soft: "var(--gold-soft)" },
        cream: "var(--cream)",
        line: "var(--line)",
        "line-light": "var(--line-light)",
        success: "var(--success)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xs: "var(--r-xs)",
        sm: "var(--r-sm)",
        md: "var(--r-md)",
        lg: "var(--r-lg)",
        xl: "var(--r-xl)",
        pill: "var(--r-pill)",
      },
      letterSpacing: {
        tightest: "-0.03em",
        "very-wide": "0.18em",
        "ultra-wide": "0.32em",
      },
    },
  },
  plugins: [],
};

export default config;
