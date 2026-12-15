/**
 * Language of the portfolio, read from the address: `/…` is French, `/en…`
 * is English. The address alone decides (neither the browser's language nor
 * an earlier visit), so every URL has one language, for visitors and search
 * engines alike.
 *
 * Kept free of imports: the i18n setup reads it before anything else exists.
 */
export type Lang = "fr" | "en";

let serverPath = "/";

/** Address being rendered at build time, where there is no `window`. */
export function setServerPath(path: string) {
  serverPath = path;
}

export const currentPath = () => (typeof window === "undefined" ? serverPath : window.location.pathname);

/** The bare English segments are the former aliases, which the server
 *  redirects under /en (aeroprofile/api/portfolio_routes.py). */
export const langFromPath = (path = currentPath()): Lang =>
  /^\/(en|projects|journey|about)(\/|$)/.test(path) ? "en" : "fr";
