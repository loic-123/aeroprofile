import { useTranslation } from "react-i18next";
import { Activity, ArrowRight, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LanguageToggle } from "../components/LanguageToggle";
import { ThemeToggle } from "../components/portfolio/ThemeToggle";
import { PortfolioHero } from "../components/portfolio/PortfolioHero";
import { ProjectsShowcase } from "../components/portfolio/ProjectsShowcase";
import { OtherProjects } from "../components/portfolio/OtherProjects";
import { PortfolioJourney } from "../components/portfolio/PortfolioJourney";
import { PortfolioAbout } from "../components/portfolio/PortfolioAbout";
import { PortfolioContact } from "../components/portfolio/PortfolioContact";
import { FEATURED, featuredBySlug, projectPath } from "../components/portfolio/projects";
import { isPlainLeftClick, useLang } from "../components/portfolio/lang";
import { WRAP } from "../components/portfolio/layout";

/** A project slug, or null for the landing itself. */
type Route = string | null;

function routeFromPath(pathname: string): Route {
  const m = pathname.replace(/\/$/, "").match(/^\/(?:projets|projects)\/([a-z0-9-]+)$/);
  return m && featuredBySlug(m[1]) ? m[1] : null;
}

const SITE_TITLE = "Loïc Bouxirot · Portfolio";

/**
 * Root page served at aeroprofile.cc/ when `VITE_LANDING_MODE=1`.
 *
 * Presents Loïc and his projects, and hosts one dedicated page per featured
 * project at /projets/<slug> (also /projects/<slug>). A tiny pathname-based
 * router (no react-router dependency in this build) drives navigation; the
 * project list itself lives in components/portfolio/projects.tsx.
 */
export function PortfolioLandingPage() {
  const { t } = useTranslation();
  const { fr, pick } = useLang();
  const year = new Date().getFullYear();
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));
  // Section to scroll to once the landing has rendered (header links used
  // from a project page).
  const pendingAnchor = useRef<string | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Deep link with a hash (aeroprofile.cc/#journey): the section does not
  // exist when the browser first looks for it, so scroll once it is mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  // Keep <html lang> in step with the displayed language: screen readers pick
  // their voice from it and `hyphens: auto` its hyphenation dictionary.
  useEffect(() => {
    document.documentElement.lang = fr ? "fr" : "en";
  }, [fr]);

  // After a client-side navigation: update the tab title, then either scroll
  // to the requested section or move focus to the new view's heading, so
  // keyboard and screen-reader users land on the new content instead of on a
  // link that no longer exists.
  useEffect(() => {
    const project = featuredBySlug(route);
    document.title = project ? `${project.title} · Loïc Bouxirot` : SITE_TITLE;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    if (anchor) {
      document.getElementById(anchor)?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0 });
      document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
    }
  }, [route]);

  const go = (next: Route) => {
    const path = next ? projectPath(next) : "/";
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setRoute(next);
  };

  /** Click handler for the in-page section links (header nav, footer). */
  const toSection = (id: string) => (e: MouseEvent) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    if (route === null) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState({}, "", `/#${id}`);
    } else {
      pendingAnchor.current = id;
      window.history.pushState({}, "", `/#${id}`);
      setRoute(null);
    }
  };

  const current = featuredBySlug(route);
  const next = current ? FEATURED[(FEATURED.indexOf(current) + 1) % FEATURED.length] : undefined;
  const Page = current?.Page;

  const sections = [
    { id: "projects", label: t("portfolio.nav.projects") },
    { id: "journey", label: t("portfolio.nav.journey") },
    { id: "about", label: t("portfolio.nav.about") },
    { id: "contact", label: t("portfolio.nav.contact") },
  ];
  const iconLink = "p-2 rounded text-muted hover:text-text hover:bg-border/60 transition-colors";

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-fg"
      >
        {t("portfolio.nav.skip")}
      </a>
      {/* A step lighter than the page (its own --c-header token), with a full-strength rule and a soft shadow,
          so the bar reads as a surface above the content. Hover fills use the border
          tone, including on the two toggle buttons, so they stay visible on it. */}
      <header className="sticky top-0 z-30 border-b border-border bg-header/90 shadow-e2 backdrop-blur-md [&_button:hover]:bg-border/60">
        <div className={`${WRAP} h-14 flex items-center gap-2 sm:gap-4`}>
          <a
            href="/"
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              go(null);
            }}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-base text-text font-semibold tracking-tight hover:text-primary-hover transition-colors"
          >
            Loïc Bouxirot
          </a>
          <nav aria-label={t("portfolio.nav.label")} className="hidden md:block lg:ml-4">
            <ul className="flex items-center gap-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`/#${s.id}`}
                    onClick={toSection(s.id)}
                    className="px-2.5 py-1.5 rounded whitespace-nowrap text-sm text-muted-strong hover:text-text hover:bg-border/60 transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex-1" />
          <LanguageToggle />
          <ThemeToggle />
          <a href="https://github.com/loic-123" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <Github size={16} aria-hidden />
          </a>
          <a
            href="https://www.linkedin.com/in/loic-bouxirot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconLink}
          >
            <Linkedin size={16} aria-hidden />
          </a>
          <a
            href="https://www.strava.com/athletes/lbouxirot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Strava"
            className={`${iconLink} hidden sm:block md:hidden lg:block`}
          >
            <Activity size={16} aria-hidden />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {Page && current ? (
          <>
            <Page key={current.slug} onBack={() => go(null)} />
            {next && (
              <nav
                aria-label={pick({ fr: "Projet suivant", en: "Next project" })}
                className={`${WRAP} pb-20 md:pb-28`}
              >
                <a
                  href={projectPath(next.slug)}
                  onClick={(e) => {
                    if (!isPlainLeftClick(e)) return;
                    e.preventDefault();
                    go(next.slug);
                  }}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-panel px-6 py-6 md:px-10 md:py-8 transition-colors hover:border-primary-border hover:bg-panel-2"
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-muted mb-2">
                      {pick({ fr: "Projet suivant", en: "Next project" })}
                    </span>
                    <span className="block font-display text-2xl md:text-3xl text-text tracking-tight">{next.title}</span>
                    <span className="block text-sm text-muted mt-1">{pick(next.eyebrow)}</span>
                  </span>
                  <ArrowRight
                    size={24}
                    className="shrink-0 text-muted transition-all duration-base group-hover:text-primary group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </nav>
            )}
          </>
        ) : (
          <>
            <PortfolioHero />
            <ProjectsShowcase onOpen={go} />
            <OtherProjects />
            <PortfolioJourney />
            <PortfolioAbout />
            <PortfolioContact />
          </>
        )}
      </main>

      <footer className="border-t border-border/60 py-8 px-4 text-center text-xs text-muted space-y-1">
        <div>
          © {year} Loïc Bouxirot · {t("portfolio.footer.tagline")}
        </div>
        <div>{t("portfolio.footer.selfhosted")}</div>
      </footer>
    </div>
  );
}
