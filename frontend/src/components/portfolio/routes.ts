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

/** Canonical (French) path of each detail page. */
export const PAGE_PATH: Record<DetailPage, string> = {
  projects: "/projets",
  journey: "/parcours",
  about: "/a-propos",
};

/** Every path a detail page answers to, English aliases included. */
export const PAGE_BY_PATH: Record<string, DetailPage> = {
  "/projets": "projects",
  "/projects": "projects",
  "/parcours": "journey",
  "/journey": "journey",
  "/a-propos": "about",
  "/about": "about",
};

/** Canonical path of a project page, or of one of its sub-pages. */
export const projectPath = (slug: string, sub?: string) => `/projets/${slug}${sub ? `/${sub}` : ""}`;

/** Canonical path of an internship page: /parcours/<slug>. */
export const experiencePath = (slug: string) => `${PAGE_PATH.journey}/${slug}`;

/**
 * Client-side navigation from anywhere in the page tree: the router of
 * PortfolioLandingPage reads the address again on `popstate`.
 */
export function navigate(path: string) {
  if (window.location.pathname !== path) window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
