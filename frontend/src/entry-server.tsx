import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import i18n from "./i18n";
import { EXPERIENCES } from "./components/portfolio/experiences";
import { pageMeta } from "./components/portfolio/pageMeta";
import { setServerPath, type Lang } from "./components/portfolio/pathLang";
import { FEATURED } from "./components/portfolio/projects";
import { SITE_URL, type Route } from "./components/portfolio/routes";
import { structuredData } from "./components/portfolio/structuredData";
import { PortfolioLandingPage, pageName, pageTitle, pathOf } from "./pages/PortfolioLandingPage";

/**
 * Renders every page of the portfolio to HTML at build time. vite.config.ts
 * runs this after the portfolio build and writes one document per address, so
 * that a reader that runs no JavaScript gets the same text as a visitor; the
 * browser then hydrates it (main.tsx).
 */
export interface RenderedPage {
  /** File to write, relative to the build directory. */
  file: string;
  lang: Lang;
  url: string;
  /** The same page in each language; null for the "not found" documents. */
  alternates: Record<Lang, string> | null;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Colours of the product, worn by its page (`data-project-theme`). */
  theme?: string;
  jsonLd: object | null;
  html: string;
}

const ROUTES: Route[] = [
  { view: "home" },
  { view: "projects" },
  ...FEATURED.flatMap((p): Route[] => [
    { view: "project", slug: p.slug },
    ...(p.subpages ?? []).map((s): Route => ({ view: "project", slug: p.slug, sub: s.slug })),
  ]),
  { view: "journey" },
  ...EXPERIENCES.map((e): Route => ({ view: "experience", slug: e.slug })),
  { view: "about" },
  { view: "notfound" },
];

export async function renderPages(): Promise<RenderedPage[]> {
  const pages: RenderedPage[] = [];
  for (const lang of ["fr", "en"] as const) {
    await i18n.changeLanguage(lang);
    const fr = lang === "fr";
    for (const route of ROUTES) {
      const missing = route.view === "notfound";
      const path = missing ? (fr ? "/404" : "/en/404") : pathOf(route, lang);
      setServerPath(path);
      const url = `${SITE_URL}${path}`;
      const name = pageName(route, fr) ?? "Loïc Bouxirot";
      const meta = pageMeta(route, fr, name);
      pages.push({
        file: missing ? `${path.slice(1)}.html` : `${path.slice(1)}/index.html`.replace(/^\//, ""),
        lang,
        url,
        alternates: missing
          ? null
          : { fr: `${SITE_URL}${pathOf(route, "fr")}`, en: `${SITE_URL}${pathOf(route, "en")}` },
        title: pageTitle(route, fr),
        ...meta,
        theme: route.view === "project" ? FEATURED.find((p) => p.slug === route.slug)?.theme : undefined,
        jsonLd: structuredData({ route, lang, url, name, description: meta.description, image: meta.image }),
        html: renderToString(
          <StrictMode>
            <PortfolioLandingPage />
          </StrictMode>,
        ),
      });
    }
  }
  return pages;
}
