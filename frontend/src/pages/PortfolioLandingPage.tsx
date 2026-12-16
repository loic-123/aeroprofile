import { useTranslation } from "react-i18next";
import { Activity, ArrowRight, Github, Linkedin, Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import i18n from "../i18n";
import { PortfolioLanguageLink } from "../components/portfolio/PortfolioLanguageLink";
import { ThemeToggle } from "../components/portfolio/ThemeToggle";
import { PortfolioHero } from "../components/portfolio/PortfolioHero";
import { ProjectsShowcase } from "../components/portfolio/ProjectsShowcase";
import { OtherProjects } from "../components/portfolio/OtherProjects";
import { PortfolioJourney } from "../components/portfolio/PortfolioJourney";
import { AboutTeaser, PortfolioAbout } from "../components/portfolio/PortfolioAbout";
import { PortfolioContact } from "../components/portfolio/PortfolioContact";
import { currentPath, langFromPath, type Lang } from "../components/portfolio/pathLang";
import { FEATURED, featuredBySlug, projectPath, projectTitle, subPageOf } from "../components/portfolio/projects";
import { EXPERIENCES, experienceBySlug } from "../components/portfolio/experiences";
import { isPlainLeftClick, useLang, type L } from "../components/portfolio/lang";
import { BackLink, MoreLink, WRAP } from "../components/portfolio/layout";
import {
  HOME,
  SITE_URL,
  experiencePath,
  homePath,
  pageBySegment,
  pagePath,
  type DetailPage,
  type Route,
} from "../components/portfolio/routes";

function routeFromPath(pathname: string): Route {
  const path = pathname.replace(/\/$/, "").replace(/^\/en(?=\/|$)/, "");
  const m = path.match(/^\/(?:projets|projects)\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  if (m) {
    const project = featuredBySlug(m[1]);
    const sub = subPageOf(project, m[2]);
    if (project && !m[2]) return { view: "project", slug: m[1] };
    if (sub) return { view: "project", slug: m[1], sub: sub.slug };
  }
  const x = path.match(/^\/(?:parcours|journey)\/([a-z0-9-]+)$/);
  if (x && experienceBySlug(x[1])) return { view: "experience", slug: x[1] };
  if (path === "" || path === "/index.html") return HOME;
  const page = pageBySegment(path.slice(1));
  return page ? { view: page } : { view: "notfound" };
}

/** Address of a view in a language (the displayed one by default). A view
 *  without an address, "not found", leads to the landing. */
export function pathOf(route: Route, lang?: Lang): string {
  if (route.view === "home" || route.view === "notfound") return homePath(lang);
  if (route.view === "project") return projectPath(route.slug, route.sub, lang);
  if (route.view === "experience") return experiencePath(route.slug, lang);
  return pagePath(route.view, lang);
}

/** Title of the landing: the name, then what a recruiter searches for. */
const SITE_TITLE: L = {
  fr: "Loïc Bouxirot · Ingénieur IA, profil Forward Deployed Engineer",
  en: "Loïc Bouxirot · AI Engineer, Forward Deployed Engineer profile",
};

const PAGE_TITLE: Record<DetailPage | "notfound", L> = {
  projects: { fr: "Projets", en: "Projects" },
  journey: { fr: "Parcours", en: "Background" },
  about: { fr: "À propos", en: "About" },
  notfound: { fr: "Page introuvable", en: "Page not found" },
};

/** Name of the project or page on screen; null on the landing. */
export function pageName(route: Route, fr: boolean): string | null {
  const inLang = (l: L) => (fr ? l.fr : l.en);
  if (route.view === "home") return null;
  if (route.view === "project") {
    const project = featuredBySlug(route.slug);
    const subPage = subPageOf(project, route.sub);
    if (subPage) return inLang(subPage.title);
    return project ? projectTitle(project, fr) : null;
  }
  if (route.view === "experience") {
    const experience = experienceBySlug(route.slug);
    return experience ? inLang(experience.title) : null;
  }
  return inLang(PAGE_TITLE[route.view]);
}

export function pageTitle(route: Route, fr: boolean): string {
  const name = pageName(route, fr);
  return name ? `${name} · Loïc Bouxirot` : fr ? SITE_TITLE.fr : SITE_TITLE.en;
}

// React warns about layout effects when the page is rendered at build time,
// where they never run.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Root page served at loicbouxirot.com/ when `VITE_LANDING_MODE=1`.
 *
 * The landing keeps the essentials: who I am, the leading projects, a
 * summary of the journey, how to reach me. The long versions each have a
 * page: every project (/projets), the detailed journey (/parcours), the
 * about page (/a-propos), plus one page per featured project at
 * /projets/<slug>, and under it the sub-pages some projects have
 * (/projets/mcp/memoire), and one page per internship under the journey
 * (/parcours/<slug>). The English pages live under /en (/en/projects,
 * /en/journey, /en/about).
 * Every page is also rendered to HTML at build time (entry-server.tsx).
 * A tiny pathname-based router (no react-router dependency in this build)
 * drives navigation; the project list itself lives in
 * components/portfolio/projects.tsx.
 */
export function PortfolioLandingPage() {
  const { t } = useTranslation();
  const { fr, pick } = useLang();
  const year = new Date().getFullYear();
  const [route, setRoute] = useState<Route>(() => routeFromPath(currentPath()));
  // Section to scroll to once the landing has rendered (header links used
  // from a project page).
  const pendingAnchor = useRef<string | null>(null);
  const firstRender = useRef(true);
  // Below the md breakpoint the section links live in a panel under the bar.
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onPop = () => {
      // Back and forward can cross from one language to the other.
      const lang = langFromPath();
      if (i18n.language !== lang) i18n.changeLanguage(lang);
      setRoute(routeFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Deep link with a hash (loicbouxirot.com/#journey): the section does not
  // exist when the browser first looks for it, so scroll once it is mounted.
  // The "more projects" section of the former single page now lives on the
  // projects page: its old anchor is sent there.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (window.location.pathname === homePath() && id === "more") {
      window.history.replaceState({}, "", pagePath("projects"));
      setRoute({ view: "projects" });
    } else if (id) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  // Keep <html lang> in step with the displayed language: screen readers pick
  // their voice from it and `hyphens: auto` its hyphenation dictionary.
  useEffect(() => {
    document.documentElement.lang = fr ? "fr" : "en";
  }, [fr]);

  // Tab title, canonical address and language versions: the HTML holds those
  // of the page first opened, a client-side navigation brings the others.
  useEffect(() => {
    document.title = pageTitle(route, fr);
    const point = (selector: string, lang?: Lang) => {
      const link = document.head.querySelector<HTMLLinkElement>(selector);
      if (link) link.href = `${SITE_URL}${pathOf(route, lang)}`;
    };
    point('link[rel="canonical"]');
    point('link[hreflang="fr"]', "fr");
    point('link[hreflang="en"]', "en");
    point('link[hreflang="x-default"]', "fr");
  }, [route, fr]);

  // The server answers an unknown address with a 404 whose HTML already says
  // "noindex"; this covers one reached by a client-side navigation.
  useEffect(() => {
    if (route.view !== "notfound" || document.head.querySelector('meta[name="robots"]')) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [route]);

  // Any navigation closes the phone menu.
  useEffect(() => setMenuOpen(false), [route]);

  // After a client-side navigation: either scroll to the requested section
  // or move focus to the new view's heading, so keyboard and screen-reader
  // users land on the new content instead of on a link that no longer exists.
  useEffect(() => {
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
    const path = pathOf(next);
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setRoute(next);
  };
  const goHome = () => go(HOME);
  const other: Lang = fr ? "en" : "fr";
  /** Same page, other language: the view and the scroll position stay. */
  const switchLanguage = () => {
    window.history.pushState({}, "", pathOf(route, other));
    i18n.changeLanguage(other);
    if (route.view === "notfound") setRoute(HOME);
  };
  const openProject = (slug: string) => go({ view: "project", slug });
  const openExperience = (slug: string) => go({ view: "experience", slug });

  /** Click handler for the link to the contact section (header nav). */
  const toSection = (id: string) => (e: MouseEvent) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    const here = document.getElementById(id);
    if (route.view === "home") {
      here?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState({}, "", `${homePath()}#${id}`);
    } else if (here) {
      // The section also exists on this page (its own subject, or the
      // contact panel that closes every detail page): scroll and stay here.
      here.scrollIntoView({ behavior: "smooth" });
    } else {
      pendingAnchor.current = id;
      window.history.pushState({}, "", `${homePath()}#${id}`);
      setRoute(HOME);
    }
  };

  const current = route.view === "project" ? featuredBySlug(route.slug) : undefined;
  const next = current ? FEATURED[(FEATURED.indexOf(current) + 1) % FEATURED.length] : undefined;
  // A sub-page takes the place of its project's page; "back" leads to it.
  const subPage = route.view === "project" ? subPageOf(current, route.sub) : undefined;
  const Page = subPage?.Page ?? current?.Page;
  // An internship page, and the one that follows it (the previous one in
  // time, then back to the latest).
  const experience = route.view === "experience" ? experienceBySlug(route.slug) : undefined;
  const nextExperience = experience
    ? EXPERIENCES[(EXPERIENCES.indexOf(experience) + 1) % EXPERIENCES.length]
    : undefined;

  // A project page can wear the colours of its product (see "Project themes"
  // in index.css). Set on <html>, before paint, so the page background and
  // the header follow as well.
  const theme = current?.theme;
  useBrowserLayoutEffect(() => {
    const root = document.documentElement;
    if (theme) root.dataset.projectTheme = theme;
    else delete root.dataset.projectTheme;
    return () => {
      delete root.dataset.projectTheme;
    };
  }, [theme]);

  // The menu opens the detail pages. Contact has no page of its own: its
  // link scrolls to the panel that closes the landing and the detail pages.
  const toPage = (page: DetailPage) => (e: MouseEvent) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    go({ view: page });
  };
  // A project belongs to "projects", an internship to "journey".
  const activePage =
    route.view === "project" ? "projects" : route.view === "experience" ? "journey" : route.view;
  const menu = [
    ...(["projects", "journey", "about"] as const).map((page) => ({
      id: page as string,
      label: t(`portfolio.nav.${page}`),
      href: pagePath(page),
      onClick: toPage(page),
      active: activePage === page,
      // "page" is the page itself, "true" one that sits under it.
      current: activePage === page ? (route.view === page ? ("page" as const) : true) : undefined,
    })),
    {
      id: "contact",
      label: t("portfolio.nav.contact"),
      href: `${homePath()}#contact`,
      onClick: toSection("contact"),
      active: false,
      current: undefined,
    },
  ];
  const back = (
    <BackLink href={homePath()} onNavigate={goHome}>
      {t("portfolio.back")}
    </BackLink>
  );
  const iconLink = "p-2 rounded text-muted hover:text-text hover:bg-border/60 transition-colors";
  const menuLabel = pick(menuOpen ? { fr: "Fermer le menu", en: "Close the menu" } : { fr: "Ouvrir le menu", en: "Open the menu" });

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
            href={homePath()}
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              goHome();
            }}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-base text-text font-semibold tracking-tight hover:text-primary-hover transition-colors"
          >
            Loïc Bouxirot
          </a>
          <nav aria-label={t("portfolio.nav.label")} className="hidden md:block lg:ml-4">
            <ul className="flex items-center gap-1">
              {menu.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    onClick={s.onClick}
                    aria-current={s.current}
                    className={`px-2.5 py-1.5 rounded whitespace-nowrap text-sm hover:text-text hover:bg-border/60 transition-colors ${
                      s.active ? "bg-border/60 text-text" : "text-muted-strong"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex-1" />
          <PortfolioLanguageLink current={fr ? "fr" : "en"} href={pathOf(route, other)} onNavigate={switchLanguage} />
          <ThemeToggle />
          <a
            href="https://github.com/loic-123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={`${iconLink} hidden sm:block`}
          >
            <Github size={16} aria-hidden />
          </a>
          <a
            href="https://www.linkedin.com/in/loic-bouxirot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`${iconLink} hidden sm:block`}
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
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="phone-nav"
            aria-label={menuLabel}
            className={`${iconLink} md:hidden`}
          >
            {menuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
        {/* Phone menu: the same links as the bar, one per row, then
            the profiles the bar has no room for at this width. */}
        <nav
          id="phone-nav"
          aria-label={t("portfolio.nav.label")}
          hidden={!menuOpen}
          className="border-t border-border/60 md:hidden"
        >
          <ul className={`${WRAP} py-2`}>
            {menu.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  onClick={(e) => {
                    s.onClick(e);
                    setMenuOpen(false);
                  }}
                  aria-current={s.current}
                  className={`block rounded px-1 py-3 text-base hover:text-primary-hover ${
                    s.active ? "font-semibold text-primary" : "text-text"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li className="mt-1 flex items-center gap-1 border-t border-border/60 pt-2 sm:hidden">
              <a href="https://github.com/loic-123" target="_blank" rel="noopener noreferrer" className={`${iconLink} inline-flex items-center gap-2 text-sm`}>
                <Github size={16} aria-hidden />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/loic-bouxirot"
                target="_blank"
                rel="noopener noreferrer"
                className={`${iconLink} inline-flex items-center gap-2 text-sm`}
              >
                <Linkedin size={16} aria-hidden />
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {Page && current ? (
          <>
            <Page
              key={subPage ? `${current.slug}/${subPage.slug}` : current.slug}
              onBack={subPage ? () => openProject(current.slug) : () => go({ view: "projects" })}
            />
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
                    openProject(next.slug);
                  }}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-panel px-6 py-6 md:px-10 md:py-8 transition-colors hover:border-primary-border hover:bg-panel-2"
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-muted mb-2">
                      {pick({ fr: "Projet suivant", en: "Next project" })}
                    </span>
                    <span className="block font-display text-2xl md:text-3xl text-text tracking-tight">
                      {projectTitle(next, fr)}
                    </span>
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
        ) : experience ? (
          <>
            <experience.Page key={experience.slug} onBack={() => go({ view: "journey" })} />
            {nextExperience && (
              <nav
                aria-label={pick({ fr: "Stage suivant", en: "Next internship" })}
                className={`${WRAP} pb-20 md:pb-28`}
              >
                <a
                  href={experiencePath(nextExperience.slug)}
                  onClick={(e) => {
                    if (!isPlainLeftClick(e)) return;
                    e.preventDefault();
                    openExperience(nextExperience.slug);
                  }}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-panel px-6 py-6 md:px-10 md:py-8 transition-colors hover:border-primary-border hover:bg-panel-2"
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-muted mb-2">
                      {pick({ fr: "Stage suivant", en: "Next internship" })}
                    </span>
                    <span className="block font-display text-2xl md:text-3xl text-text tracking-tight">
                      {nextExperience.org}
                    </span>
                    <span className="block text-sm text-muted mt-1">{pick(nextExperience.eyebrow)}</span>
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
        ) : route.view === "projects" ? (
          <>
            <div className={`${WRAP} pt-10 md:pt-14`}>{back}</div>
            <ProjectsShowcase onOpen={openProject} />
            <OtherProjects />
            <PortfolioContact />
          </>
        ) : route.view === "journey" ? (
          <>
            <div className={`${WRAP} pt-10 md:pt-14`}>{back}</div>
            <PortfolioJourney onOpenExperience={openExperience} />
            <PortfolioContact />
          </>
        ) : route.view === "about" ? (
          <>
            <div className={`${WRAP} py-6`}>{back}</div>
            <PortfolioAbout />
            <PortfolioContact />
          </>
        ) : route.view === "notfound" ? (
          <div className={`${WRAP} py-24 md:py-32`}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">404</p>
            <h1
              tabIndex={-1}
              className="mb-6 font-display text-3xl leading-[1.08] tracking-tight text-text focus-visible:outline-none md:text-5xl"
            >
              {pick({ fr: "Cette page n'existe pas.", en: "This page does not exist." })}
            </h1>
            <p className="mb-8 max-w-[60ch] text-base leading-relaxed text-muted-strong md:text-[17px]">
              {pick({
                fr: "L'adresse a peut-être changé. Les projets, le parcours et le contact sont à l'accueil.",
                en: "The address may have changed. The projects, the background and the contact details are on the home page.",
              })}
            </p>
            <MoreLink href={homePath()} onNavigate={goHome}>
              {pick({ fr: "Retour à l'accueil", en: "Back to the home page" })}
            </MoreLink>
          </div>
        ) : (
          <>
            <PortfolioHero />
            <ProjectsShowcase onOpen={openProject} onSeeAll={() => go({ view: "projects" })} />
            <PortfolioJourney onMore={() => go({ view: "journey" })} onOpenExperience={openExperience} />
            <AboutTeaser onMore={() => go({ view: "about" })} />
            <PortfolioContact />
          </>
        )}
      </main>

      <footer className="border-t border-border/60 py-8 px-4 text-center text-xs text-muted space-y-1">
        {/* The year of the build, in the HTML, can be the past one. */}
        <div suppressHydrationWarning>
          © {year} Loïc Bouxirot · {t("portfolio.footer.tagline")}
        </div>
        <div>{t("portfolio.footer.selfhosted")}</div>
      </footer>
    </div>
  );
}
