import { useTranslation } from "react-i18next";
import { Activity, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageToggle } from "../components/LanguageToggle";
import { PortfolioHero } from "../components/portfolio/PortfolioHero";
import { ProjectsShowcase } from "../components/portfolio/ProjectsShowcase";
import { PortfolioAbout } from "../components/portfolio/PortfolioAbout";
import { PortfolioContact } from "../components/portfolio/PortfolioContact";
import { ProjectAeroprofilePage } from "./ProjectAeroprofilePage";
import { ProjectHrvPage } from "./ProjectHrvPage";
import { ProjectLokiiPage } from "./ProjectLokiiPage";
import { ProjectDashboardPage } from "./ProjectDashboardPage";

type Route = "home" | "project-aeroprofile" | "project-hrv" | "project-lokii" | "project-dashboard";

function routeFromPath(pathname: string): Route {
  const p = pathname.replace(/\/$/, "");
  if (p === "/projets/aeroprofile" || p === "/projects/aeroprofile") return "project-aeroprofile";
  if (p === "/projets/hrv" || p === "/projects/hrv") return "project-hrv";
  if (p === "/projets/lokii" || p === "/projects/lokii") return "project-lokii";
  if (p === "/projets/dashboard" || p === "/projects/dashboard") return "project-dashboard";
  return "home";
}

const PATH_FOR: Record<Route, string> = {
  home: "/",
  "project-aeroprofile": "/projets/aeroprofile",
  "project-hrv": "/projets/hrv",
  "project-lokii": "/projets/lokii",
  "project-dashboard": "/projets/dashboard",
};

/**
 * Root page served at aeroprofile.cc/ when `VITE_LANDING_MODE=1`.
 *
 * Presents Loïc as the person behind the two products (AeroProfile CdA on
 * app.aeroprofile.cc, HRV Analysis on hrv.aeroprofile.cc) and hosts dedicated
 * project pages at /projets/aeroprofile and /projets/hrv. A tiny pathname-based
 * router (no react-router dependency in this build) drives navigation.
 */
export function PortfolioLandingPage() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = (next: Route) => {
    setRoute(next);
    if (window.location.pathname !== PATH_FOR[next]) {
      window.history.pushState({}, "", PATH_FOR[next]);
    }
    window.scrollTo({ top: 0 });
  };

  const goHome = () => go("home");

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-bg/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <button
            type="button"
            onClick={goHome}
            className="inline-flex items-center gap-2 text-text font-semibold tracking-tight hover:text-primary transition-colors"
          >
            <span className="text-base">Loïc Bouxirot</span>
          </button>
          <div className="flex-1" />
          <LanguageToggle />
          <a
            href="https://github.com/loic-123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded text-muted hover:text-text hover:bg-panel transition-colors"
          >
            <Github size={16} aria-hidden />
          </a>
          <a
            href="https://www.linkedin.com/in/loic-bouxirot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded text-muted hover:text-text hover:bg-panel transition-colors"
          >
            <Linkedin size={16} aria-hidden />
          </a>
          <a
            href="https://www.strava.com/athletes/lbouxirot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Strava"
            className="p-2 rounded text-muted hover:text-text hover:bg-panel transition-colors"
          >
            <Activity size={16} aria-hidden />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {route === "project-aeroprofile" && <ProjectAeroprofilePage onBack={goHome} />}
        {route === "project-hrv" && <ProjectHrvPage onBack={goHome} />}
        {route === "project-lokii" && <ProjectLokiiPage onBack={goHome} />}
        {route === "project-dashboard" && <ProjectDashboardPage onBack={goHome} />}
        {route === "home" && (
          <>
            <PortfolioHero />
            <ProjectsShowcase
              onOpenAeroprofile={() => go("project-aeroprofile")}
              onOpenHrv={() => go("project-hrv")}
              onOpenLokii={() => go("project-lokii")}
              onOpenDashboard={() => go("project-dashboard")}
            />
            <PortfolioAbout />
            <PortfolioContact />
          </>
        )}
      </main>

      <footer className="border-t border-border/60 py-6 text-center text-xs text-muted space-y-1">
        <div>
          © {year} Loïc Bouxirot · {t("portfolio.footer.tagline")}
        </div>
        <div className="text-muted/70">{t("portfolio.footer.selfhosted")}</div>
      </footer>
    </div>
  );
}
