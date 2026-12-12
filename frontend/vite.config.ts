import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import projectShare from "./src/components/portfolio/projectShare.json";
import experienceShare from "./src/components/portfolio/experienceShare.json";

// When building the landing (VITE_LANDING_MODE=1), rewrite the head metadata so
// the shared index.html advertises the PORTFOLIO (title, description, OG/Twitter
// cards, canonical URL, image) instead of the CdA app. The app build keeps the
// original CdA metadata untouched.
const LANDING = process.env.VITE_LANDING_MODE === "1";

const PORTFOLIO_TITLE = "Loïc Bouxirot · Portfolio";
const PORTFOLIO_DESC =
  "Ingénieur IA, profil Forward Deployed Engineer (HEC Paris, Imperial College London). Portfolio de mes projets : AeroJeune Academy (e-learning), DropWise (1er à l'AI-ckathon HEC Paris), Get to the Root (bootcamp HEC Paris × L'Oréal), un agent personnel et des connecteurs MCP auto-hébergés pour Claude, AeroProfile, HRV Analysis, Force Max, NUMMUS. Des solutions menées de bout en bout, du besoin du client à la production.";
// The portfolio's own domain. aeroprofile.cc, its former address, redirects
// here (aeroprofile/api/canonical_host.py); the CdA app stays on
// app.aeroprofile.cc, which is what the untouched index.html advertises.
const PORTFOLIO_URL = "https://loicbouxirot.com";
// Share card shown by LinkedIn, Slack, WhatsApp and others: name, headline and
// portrait on the site's dark palette, at the standard 1200 x 630 and under
// 200 kB so every crawler accepts it. Rendered from scripts/og-card/card.html
// (steps in that file) and saved as a plain baseline JPEG; give it a new file
// name when it changes, since the platforms cache the image by URL.
const PORTFOLIO_IMAGE = `${PORTFOLIO_URL}/og-portfolio-card.jpg`;
const PORTFOLIO_IMAGE_ALT =
  "Loïc Bouxirot, ingénieur IA, profil Forward Deployed Engineer : du besoin client à l'IA en production";

// Browsers keep a tab icon for a long time: the icon links carry this number,
// to raise when the portfolio's icon files change.
const PORTFOLIO_ICON_VERSION = 2;

// Kept tiny on purpose: it only exists to prevent a flash of the wrong
// palette. Anything other than a pinned "light" or "dark" means "follow the
// system".
const COLOR_SCHEME_BOOT =
  `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch(e){}`;

// Pages under a project's page (see `subpages` in
// src/components/portfolio/projects.tsx): French segment first, then its
// English alias.
const SUB_PAGES: { project: keyof typeof projectShare; segments: string[]; title: string; line: string; description: string }[] = [
  {
    project: "mcp",
    segments: ["memoire", "memory"],
    title: "Mémoire unifiée",
    line: "La même mémoire pour claude.ai, l'application mobile et Claude Code.",
    description:
      "Une mémoire durable, auto-hébergée, que claude.ai, l'application mobile et Claude Code lisent et alimentent : brief en début de conversation, notes de travail, oubli restaurable, garde-fous sur ce qui s'y écrit.",
  },
];

interface ShareMeta {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
}

const attr = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Rewrites what a link preview reads: title, description, address and image. */
function withShareMeta(html: string, meta: ShareMeta): string {
  const title = attr(meta.title);
  const description = attr(meta.description);
  const alt = attr(meta.imageAlt);
  return html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*\/>/, () => `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*\/>/, () => `<meta property="og:title" content="${title}" />`)
    .replace(
      /<meta property="og:description"[^>]*\/>/,
      () => `<meta property="og:description" content="${description}" />`,
    )
    .replace(/<meta property="og:url"[^>]*\/>/, () => `<meta property="og:url" content="${meta.url}" />`)
    .replace(/<link rel="canonical"[^>]*\/>/, () => `<link rel="canonical" href="${meta.url}" />`)
    .replace(/<meta property="og:image"[^>]*\/>/, () => `<meta property="og:image" content="${meta.image}" />`)
    .replace(/<meta property="og:image:alt"[^>]*\/>/, () => `<meta property="og:image:alt" content="${alt}" />`)
    .replace(/<meta name="twitter:title"[^>]*\/>/, () => `<meta name="twitter:title" content="${title}" />`)
    .replace(
      /<meta name="twitter:description"[^>]*\/>/,
      () => `<meta name="twitter:description" content="${description}" />`,
    )
    .replace(/<meta name="twitter:image"[^>]*\/>/, () => `<meta name="twitter:image" content="${meta.image}" />`)
    .replace(/<meta name="twitter:image:alt"[^>]*\/>/, () => `<meta name="twitter:image:alt" content="${alt}" />`);
}

function landingMetaPlugin() {
  let outDir = "dist";
  return {
    name: "landing-meta",
    configResolved(config: { root: string; build: { outDir: string } }) {
      outDir = resolve(config.root, config.build.outDir);
    },
    // A shared link is read by a crawler that does not run the page's code, so
    // every project needs its own document: the same page as index.html, with
    // the project's title, description, address and share card. Written to
    // projets/<slug>/index.html (and the English alias), which the server
    // serves for /projets/<slug> (aeroprofile/api/spa.py). Texts and cards
    // come from src/components/portfolio/projectShare.json.
    closeBundle() {
      if (!LANDING) return;
      const index = readFileSync(resolve(outDir, "index.html"), "utf8");
      for (const [slug, share] of Object.entries(projectShare)) {
        const html = withShareMeta(index, {
          title: `${share.title} · Loïc Bouxirot`,
          description: share.description,
          url: `${PORTFOLIO_URL}/projets/${slug}`,
          image: `${PORTFOLIO_URL}${share.image}`,
          imageAlt: `${share.title} : ${share.line}`,
        });
        for (const section of ["projets", "projects"]) {
          const dir = resolve(outDir, section, slug);
          mkdirSync(dir, { recursive: true });
          writeFileSync(resolve(dir, "index.html"), html);
        }
      }
      // Sub-pages: their own title and text, the share card of their project.
      for (const sub of SUB_PAGES) {
        const html = withShareMeta(index, {
          title: `${sub.title} · Loïc Bouxirot`,
          description: sub.description,
          url: `${PORTFOLIO_URL}/projets/${sub.project}/${sub.segments[0]}`,
          image: `${PORTFOLIO_URL}${projectShare[sub.project].image}`,
          imageAlt: `${sub.title} : ${sub.line}`,
        });
        for (const section of ["projets", "projects"]) {
          for (const segment of sub.segments) {
            const dir = resolve(outDir, section, sub.project, segment);
            mkdirSync(dir, { recursive: true });
            writeFileSync(resolve(dir, "index.html"), html);
          }
        }
      }
      // Internship pages (/parcours/<slug>, English alias /journey/<slug>):
      // their own title and text, the share card of the portfolio.
      for (const [slug, share] of Object.entries(experienceShare)) {
        const html = withShareMeta(index, {
          title: `${share.title} · Loïc Bouxirot`,
          description: share.description,
          url: `${PORTFOLIO_URL}/parcours/${slug}`,
          image: PORTFOLIO_IMAGE,
          imageAlt: PORTFOLIO_IMAGE_ALT,
        });
        for (const section of ["parcours", "journey"]) {
          const dir = resolve(outDir, section, slug);
          mkdirSync(dir, { recursive: true });
          writeFileSync(resolve(dir, "index.html"), html);
        }
      }
    },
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
            `<meta property="og:image:alt" content="${PORTFOLIO_IMAGE_ALT}" />`,
          )
          // Real dimensions of the share card.
          .replace(
            /<meta property="og:image:width"[^>]*\/>/,
            `<meta property="og:image:width" content="1200" />`,
          )
          .replace(
            /<meta property="og:image:height"[^>]*\/>/,
            `<meta property="og:image:height" content="630" />`,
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
            `<meta name="twitter:image:alt" content="${PORTFOLIO_IMAGE_ALT}" />`,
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
          // Tab and home-screen icons: the portfolio has its own mark ("lb."
          // with a green full stop) and manifest; the wind logo belongs to
          // the CdA app.
          .replace('href="/favicon.svg"', `href="/portfolio-favicon.svg?v=${PORTFOLIO_ICON_VERSION}"`)
          .replace('href="/favicon.ico"', `href="/portfolio-favicon.ico?v=${PORTFOLIO_ICON_VERSION}"`)
          .replace('href="/apple-touch-icon.png"', `href="/portfolio-apple-touch-icon.png?v=${PORTFOLIO_ICON_VERSION}"`)
          .replace('href="/android-chrome-512x512.png"', `href="/portfolio-icon-512.png?v=${PORTFOLIO_ICON_VERSION}"`)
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
