import { lazy, Suspense, useEffect } from "react";
import { PortfolioLandingPage } from "./pages/PortfolioLandingPage";

/**
 * When the frontend is built with VITE_LANDING_MODE=1 (used by the
 * aeroprofile-landing container serving aeroprofile.cc), the CdA app
 * shell is bypassed entirely and the portfolio page is rendered. The
 * legacy CdA app is served untouched from app.aeroprofile.cc by a
 * separate container built without this flag.
 */
const IS_LANDING = import.meta.env.VITE_LANDING_MODE === "1";

// Legacy CdA-app routes that used to live under aeroprofile.cc/ but
// have moved to app.aeroprofile.cc/ when landing mode is active. If a
// visitor hits one of these directly on the landing host, redirect
// hard to the app subdomain so no bookmark or external link breaks.
const LEGACY_APP_ROUTES = /^\/(methods|history|intervals|blog)(\/.*)?$/;

// The CdA app (charts, maps, KaTeX, the solver UI) is by far the heaviest
// part of the bundle and the portfolio needs none of it, so it lives in its
// own chunk. The portfolio build never requests that chunk; the app build
// starts fetching it as soon as this module runs, before React renders.
const appCdA = IS_LANDING ? null : import("./AppCdA");
const AppCdA = lazy(() => appCdA ?? import("./AppCdA"));

export default function App() {
  if (IS_LANDING) {
    return <LandingShell />;
  }
  return (
    <Suspense fallback={null}>
      <AppCdA />
    </Suspense>
  );
}

/**
 * Landing shell served on aeroprofile.cc. Handles the legacy-route
 * redirect (visitors hitting /methods, /history, etc. get bounced to
 * app.aeroprofile.cc) before rendering the portfolio.
 */
function LandingShell() {
  useEffect(() => {
    const path = window.location.pathname;
    if (LEGACY_APP_ROUTES.test(path)) {
      window.location.replace(`https://app.aeroprofile.cc${path}${window.location.search}`);
    }
  }, []);
  return <PortfolioLandingPage />;
}
