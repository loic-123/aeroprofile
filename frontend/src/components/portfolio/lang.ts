import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";

/** A bilingual string. Portfolio copy is kept inline (not i18n-keyed) so the
 *  prose stays readable next to the component that renders it. */
export interface L {
  fr: string;
  en: string;
}

export function useLang() {
  const { i18n } = useTranslation();
  const fr = (i18n.language ?? "fr").startsWith("fr");
  return { fr, pick: (l: L) => (fr ? l.fr : l.en) };
}

/**
 * True when a click on an in-app link should be handled by the client-side
 * router. Modified clicks (new tab, new window, download) and non-primary
 * buttons are left to the browser so links keep behaving like links.
 */
export function isPlainLeftClick(e: MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
}
