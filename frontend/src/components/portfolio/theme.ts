import { useSyncExternalStore } from "react";

/**
 * Light / dark scheme of the portfolio.
 *
 * The palettes themselves are pure CSS (see "Colour tokens" in index.css) and
 * key off `<meta name="color-scheme">`:
 *   - `light dark`  follow the system preference (default, nothing stored);
 *   - `light` / `dark`  scheme pinned by the visitor, kept in localStorage.
 *
 * This module only owns the override: it rewrites the <meta>, persists the
 * choice and tells React which scheme is currently rendered, for the few
 * things CSS cannot switch (the toggle's icon, the browser theme colour).
 * The pinned value is restored before first paint by the inline script that
 * vite.config.ts injects in the portfolio build.
 */
export type Scheme = "light" | "dark";

const KEY = "color-scheme";
/** Page background of each palette, mirrored in the browser UI on mobile. */
const THEME_COLOR: Record<Scheme, string> = { light: "#FAFAF9", dark: "#0A0A0B" };

// Absent when the pages are rendered at build time (entry-server.tsx).
const systemDark = typeof window === "undefined" ? null : window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

function readStored(): Scheme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null; // storage blocked: the override then lives in memory only
  }
}

let override: Scheme | null = readStored();
let wired = false;

const system = (): Scheme => (systemDark?.matches ? "dark" : "light");
const rendered = (): Scheme => override ?? system();

function apply() {
  const scheme = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (scheme) scheme.content = override ?? "light dark";
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) themeColor.content = THEME_COLOR[rendered()];
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  if (!wired) {
    wired = true;
    // The system preference can change at any time (many systems switch at
    // sunset), and the override can be changed from another tab.
    systemDark?.addEventListener("change", apply);
    window.addEventListener("storage", (e) => {
      if (e.key !== null && e.key !== KEY) return;
      override = readStored();
      apply();
    });
    apply();
  }
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

/** The scheme currently on screen. Re-renders when it changes. */
export function useColorScheme(): Scheme {
  // The prerendered HTML cannot know the scheme: it says "dark", and React
  // corrects it right after hydration.
  return useSyncExternalStore(subscribe, rendered, () => "dark");
}

/**
 * Switch to the opposite of what is on screen. If that brings the page back
 * in line with the system preference, the visitor is undoing an adjustment:
 * the stored value is removed and the page follows the system again, instead
 * of staying silently pinned against future system changes.
 */
export function toggleColorScheme() {
  const target: Scheme = rendered() === "dark" ? "light" : "dark";
  override = target === system() ? null : target;
  try {
    if (override) localStorage.setItem(KEY, override);
    else localStorage.removeItem(KEY);
  } catch {
    // Not persisted, but still applied for this visit.
  }
  apply();
}
