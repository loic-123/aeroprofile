/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ───────────────────────────────────────────────────────────────
        // Direction B — Linear × Vercel × Intervals.icu
        //
        // The palette signals "tool built by someone who ships software
        // for a living". Iris primary + lime accent on a warm-neutral
        // near-black. Token NAMES are preserved so every existing
        // className resolves automatically — only hex changes.
        // ───────────────────────────────────────────────────────────────

        // Every themed token resolves to a CSS variable holding space-
        // separated RGB channels (see the "Colour tokens" block in
        // src/index.css), so opacity modifiers such as bg-bg/85 keep
        // working and the portfolio can switch between its dark and light
        // palettes without touching a single className. The CdA app only
        // ever sees the dark values.

        // Surfaces
        bg: "rgb(var(--c-bg) / <alpha-value>)",              // page background
        "bg-elev": "rgb(var(--c-bg-elev) / <alpha-value>)",  // inset surface: visual bands, tag chips
        panel: "rgb(var(--c-panel) / <alpha-value>)",        // card surface
        "panel-2": "rgb(var(--c-panel-2) / <alpha-value>)",  // elevated / hovered card
        header: "rgb(var(--c-header) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",      // hairline border
        "border-strong": "rgb(var(--c-border-strong) / <alpha-value>)",

        // Foreground
        text: "rgb(var(--c-text) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        "muted-strong": "rgb(var(--c-muted-strong) / <alpha-value>)",

        // Brand — iris (Linear-inspired purple) is the primary brand
        // colour. It's unusual for a cycling tool (teal is the default
        // in the category) and instantly signals "tool for engineers".
        teal: "rgb(var(--c-primary) / <alpha-value>)",           // legacy alias, resolves to iris
        "teal-hover": "rgb(var(--c-primary-hover) / <alpha-value>)",
        coral: "rgb(var(--c-accent) / <alpha-value>)",           // legacy alias, resolves to lime (secondary)
        "coral-hover": "rgb(var(--c-accent-hover) / <alpha-value>)",

        primary: {
          DEFAULT: "rgb(var(--c-primary) / <alpha-value>)",     // iris — primary brand
          fg: "rgb(var(--c-primary-fg) / <alpha-value>)", // white, unless a project theme says otherwise
          hover: "rgb(var(--c-primary-hover) / <alpha-value>)",
          subtle: "rgb(var(--c-primary) / 0.14)",
          border: "rgb(var(--c-primary) / 0.45)",
        },
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",      // lime — secondary, "OK / positive gain"
          fg: "rgb(var(--c-accent-fg) / <alpha-value>)",
          hover: "rgb(var(--c-accent-hover) / <alpha-value>)",
          subtle: "rgb(var(--c-accent) / 0.12)",
          border: "rgb(var(--c-accent) / 0.4)",
        },

        // Semantic (untouched — universally readable colours)
        info: {
          DEFAULT: "#60A5FA",
          fg: "#0A0A0B",
          hover: "#93C5FD",
          subtle: "rgb(96 165 250 / 0.12)",
          border: "rgb(96 165 250 / 0.4)",
        },
        success: {
          DEFAULT: "#22C55E",
          fg: "#062e17",
          hover: "#3bd876",
          subtle: "rgb(34 197 94 / 0.12)",
          border: "rgb(34 197 94 / 0.4)",
        },
        warn: {
          DEFAULT: "#F59E0B",
          fg: "#1a1205",
          hover: "#FCD34D",
          subtle: "rgb(245 158 11 / 0.12)",
          border: "rgb(245 158 11 / 0.4)",
        },
        danger: {
          DEFAULT: "#F87171",
          fg: "#FFFFFF",
          hover: "#FCA5A5",
          subtle: "rgb(248 113 113 / 0.12)",
          border: "rgb(248 113 113 / 0.4)",
        },
      },
      fontFamily: {
        // Inter for body, optical-sized display for hero. Geist Mono
        // would be more on-brand for "Linear tool" but requires a self-
        // hosted font; JetBrains Mono is the closest freely-available
        // match and is already in the project.
        sans: ['"Inter"', "ui-sans-serif", "system-ui"],
        display: ['"Inter"', "ui-sans-serif", "system-ui"], // same stack, used with tracking-tight
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        quote: ['"Newsreader Quote"', "Georgia", "serif"], // the hero quote only
      },
      boxShadow: {
        // Elevation scale. The values live in src/index.css next to the
        // colour tokens: deep shadows with an inner highlight on the dark
        // palette, soft neutral ones on the light palette.
        e1: "var(--shadow-e1)",
        e2: "var(--shadow-e2)",
        e3: "var(--shadow-e3)",
        e4: "var(--shadow-e4)",
        // Brand glows (used sparingly on CTAs + focus).
        "glow-primary": "0 0 24px rgb(124 111 222 / 0.35)",
        "glow-accent": "0 0 24px rgb(163 230 53 / 0.25)",
        "glow-danger": "0 0 20px rgb(248 113 113 / 0.25)",
      },
      transitionDuration: {
        // Linear's signature: interactions feel under-damped.
        fast: "100ms",
        base: "150ms",
        slow: "240ms",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 150ms ease-out",
        "slide-up": "slide-up 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
