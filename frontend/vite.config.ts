import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// When building the landing (VITE_LANDING_MODE=1), rewrite the head metadata so
// the shared index.html advertises the PORTFOLIO (title, description, OG/Twitter
// cards, canonical URL, image) instead of the CdA app. The app build keeps the
// original CdA metadata untouched.
const LANDING = process.env.VITE_LANDING_MODE === "1";

const PORTFOLIO_TITLE = "Loïc Bouxirot · Portfolio";
const PORTFOLIO_DESC =
  "Ingénieur IA, profil Forward Deployed Engineer (HEC Paris, Imperial College London). Portfolio de mes projets : AeroJeune Academy (e-learning), DropWise (1er à l'AI-ckathon HEC Paris), des connecteurs MCP auto-hébergés pour Claude, AeroProfile, HRV Analysis, Force Max, NUMMUS. Des solutions menées de bout en bout, du besoin du client à la production.";
// The portfolio's own domain. aeroprofile.cc, its former address, redirects
// here (aeroprofile/api/canonical_host.py); the CdA app stays on
// app.aeroprofile.cc, which is what the untouched index.html advertises.
const PORTFOLIO_URL = "https://loicbouxirot.com";
// Landscape action shot (GFNY Grand Ballon) — a proper 1.9:1-ish OG banner.
const PORTFOLIO_IMAGE = `${PORTFOLIO_URL}/og-portfolio.jpg`;

// Kept tiny on purpose: it only exists to prevent a flash of the wrong
// palette. Anything other than a pinned "light" or "dark" means "follow the
// system".
const COLOR_SCHEME_BOOT =
  `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch(e){}`;

function landingMetaPlugin() {
  return {
    name: "landing-meta",
    transformIndexHtml(html: string) {
      if (!LANDING) return html;
      return (
        html
          // <title>
          .replace(/<title>[^<]*<\/title>/, `<title>${PORTFOLIO_TITLE}</title>`)
          // meta description
          .replace(
            /<meta name="description"[^>]*\/>/,
            `<meta name="description" content="${PORTFOLIO_DESC}" />`,
          )
          // Open Graph title / description / url / site_name / image
          .replace(
            /<meta property="og:title"[^>]*\/>/,
            `<meta property="og:title" content="${PORTFOLIO_TITLE}" />`,
          )
          .replace(
            /<meta property="og:description"[^>]*\/>/,
            `<meta property="og:description" content="${PORTFOLIO_DESC}" />`,
          )
          .replace(
            /<meta property="og:url"[^>]*\/>/,
            `<meta property="og:url" content="${PORTFOLIO_URL}" />`,
          )
          .replace(
            /<link rel="canonical"[^>]*\/>/,
            `<link rel="canonical" href="${PORTFOLIO_URL}" />`,
          )
          .replace(
            /<meta property="og:site_name"[^>]*\/>/,
            `<meta property="og:site_name" content="Loïc Bouxirot" />`,
          )
          .replace(
            /<meta property="og:image"[^>]*\/>/,
            `<meta property="og:image" content="${PORTFOLIO_IMAGE}" />`,
          )
          .replace(
            /<meta property="og:image:alt"[^>]*\/>/,
            `<meta property="og:image:alt" content="Loïc Bouxirot en course sur la GFNY Grand Ballon" />`,
          )
          // Real dimensions of og-portfolio.jpg (landscape action shot).
          .replace(
            /<meta property="og:image:width"[^>]*\/>/,
            `<meta property="og:image:width" content="3069" />`,
          )
          .replace(
            /<meta property="og:image:height"[^>]*\/>/,
            `<meta property="og:image:height" content="2049" />`,
          )
          // Landscape image → large summary card.
          .replace(
            /<meta name="twitter:card"[^>]*\/>/,
            `<meta name="twitter:card" content="summary_large_image" />`,
          )
          .replace(
            /<meta name="twitter:title"[^>]*\/>/,
            `<meta name="twitter:title" content="${PORTFOLIO_TITLE}" />`,
          )
          .replace(
            /<meta name="twitter:description"[^>]*\/>/,
            `<meta name="twitter:description" content="${PORTFOLIO_DESC}" />`,
          )
          .replace(
            /<meta name="twitter:image"[^>]*\/>/,
            `<meta name="twitter:image" content="${PORTFOLIO_IMAGE}" />`,
          )
          .replace(
            /<meta name="twitter:image:alt"[^>]*\/>/,
            `<meta name="twitter:image:alt" content="Loïc Bouxirot en course sur la GFNY Grand Ballon" />`,
          )
          // The portfolio has no map: drop the render-blocking MapLibre
          // stylesheet that only the CdA app needs.
          .replace(/\s*<link\s+href="https:\/\/unpkg\.com\/maplibre-gl[^>]*\/>/, "")
          .replace(
            /<meta name="keywords"[^>]*\/>/,
            `<meta name="keywords" content="Loïc Bouxirot, portfolio, ingénieur IA, AI engineer, forward deployed engineer, FDE, HEC Paris, Imperial College London, AeroJeune Academy, DropWise, AeroProfile" />`,
          )
          .replace(
            /<meta name="apple-mobile-web-app-title"[^>]*\/>/,
            `<meta name="apple-mobile-web-app-title" content="Loïc Bouxirot" />`,
          )
          // Tab and home-screen icons: the portfolio has its own "LB"
          // monogram and manifest; the wind logo belongs to the CdA app.
          .replace('href="/favicon.svg"', 'href="/portfolio-favicon.svg"')
          .replace('href="/favicon.ico"', 'href="/portfolio-favicon.ico"')
          .replace('href="/apple-touch-icon.png"', 'href="/portfolio-apple-touch-icon.png"')
          .replace('href="/android-chrome-512x512.png"', 'href="/portfolio-icon-512.png"')
          .replace('href="/manifest.webmanifest"', 'href="/portfolio.webmanifest"')
          // The portfolio ships a light and a dark palette (the CdA app is
          // dark only). `light dark` follows the system preference; the
          // inline script restores the scheme the visitor pinned with the
          // theme toggle before first paint, so the page never flashes the
          // wrong palette. See src/components/portfolio/theme.ts.
          .replace(
            /<meta name="color-scheme"[^>]*\/>/,
            `<meta name="color-scheme" content="light dark" />
    <script>${COLOR_SCHEME_BOOT}</script>`,
          )
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), landingMetaPlugin()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});
