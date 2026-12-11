/**
 * Views of the portfolio build. The landing keeps the essentials; each of
 * the three "detail" pages holds the long version of one of its sections.
 */
export type DetailPage = "projects" | "journey" | "about";

export type Route =
  | { view: "home" }
  | { view: "project"; slug: string }
  | { view: DetailPage }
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
