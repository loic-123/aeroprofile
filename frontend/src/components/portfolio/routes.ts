import i18n from "../../i18n";
import type { Lang } from "./pathLang";

/**
 * Views of the portfolio build. The landing keeps the essentials; each of
 * the three "detail" pages holds the long version of one of its sections.
 */
export type DetailPage = "projects" | "journey" | "about";

export type Route =
  | { view: "home" }
  /** A project page, or one of its sub-pages (`sub`, its French segment). */
  | { view: "project"; slug: string; sub?: string }
  | { view: DetailPage }
  /** The page of one internship, under the journey page. */
  | { view: "experience"; slug: string }
  /** An address that matches no page. */
  | { view: "notfound" };

export const HOME: Route = { view: "home" };

/** The portfolio's own domain. aeroprofile.cc, its former address, redirects
 *  here (aeroprofile/api/canonical_host.py). */
export const SITE_URL = "https://loicbouxirot.com";

/** First segment of each detail page, per language. */
const SEGMENT: Record<DetailPage, Record<Lang, string>> = {
  projects: { fr: "projets", en: "projects" },
  journey: { fr: "parcours", en: "journey" },
  about: { fr: "a-propos", en: "about" },
};

/** English segment of the sub-pages, keyed by their French one (their `slug`). */
const SUB_SEGMENT_EN: Record<string, string> = { memoire: "memory" };

/** Segment of a sub-page in a language. */
export const subSegment = (sub: string, lang: Lang) => (lang === "en" ? (SUB_SEGMENT_EN[sub] ?? sub) : sub);

/** The language on screen. */
export const currentLang = (): Lang => (i18n.language?.startsWith("en") ? "en" : "fr");

// Every path below is in the displayed language unless told otherwise, so a
// link always stays in the language of the page that holds it.

export const homePath = (lang: Lang = currentLang()) => (lang === "en" ? "/en" : "/");

export const pagePath = (page: DetailPage, lang: Lang = currentLang()) =>
  `${lang === "en" ? "/en" : ""}/${SEGMENT[page][lang]}`;

/** Path of a project page, or of one of its sub-pages (`sub`, its French segment). */
export const projectPath = (slug: string, sub?: string, lang: Lang = currentLang()) =>
  `${pagePath("projects", lang)}/${slug}${sub ? `/${subSegment(sub, lang)}` : ""}`;

/** Path of an internship page: /parcours/<slug>, /en/journey/<slug>. */
export const experiencePath = (slug: string, lang: Lang = currentLang()) => `${pagePath("journey", lang)}/${slug}`;

/** The detail page a first segment leads to, in either language. */
export const pageBySegment = (segment: string): DetailPage | undefined =>
  (Object.keys(SEGMENT) as DetailPage[]).find((p) => SEGMENT[p].fr === segment || SEGMENT[p].en === segment);

/**
 * Client-side navigation from anywhere in the page tree: the router of
 * PortfolioLandingPage reads the address again on `popstate`.
 */
export function navigate(path: string) {
  if (window.location.pathname !== path) window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
