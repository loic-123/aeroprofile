import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import type { RenderedPage } from "./src/entry-server";

// When building the landing (VITE_LANDING_MODE=1), rewrite the head metadata so
// the shared index.html advertises the PORTFOLIO (title, description, OG/Twitter
// cards, canonical URL, image) instead of the CdA app. The app build keeps the
// original CdA metadata untouched.
const LANDING = process.env.VITE_LANDING_MODE === "1";

const PORTFOLIO_TITLE = "Loïc Bouxirot · Ingénieur IA, profil Forward Deployed Engineer";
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

// Proves to Google Search Console that the site is his. Public by nature; to
// keep as long as the property is used, Google checks it again now and then.
const GOOGLE_SITE_VERIFICATION = "bUgHv6d4A8pCUR1CHwOPORKYiIZZenee7AelDmdeVY8";

// Browsers keep a tab icon for a long time: the icon links carry this number,
// to raise when the portfolio's icon files change.
const PORTFOLIO_ICON_VERSION = 2;

// Kept tiny on purpose: it only exists to prevent a flash of the wrong
// palette. Anything other than a pinned "light" or "dark" means "follow the
// system".
const COLOR_SCHEME_BOOT =
  `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch(e){}`;

const attr = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** The document of one page: the built index.html with the page's own head
 *  (title, description, addresses, share card, JSON-LD) and its content. */
function pageDocument(index: string, page: RenderedPage): string {
  const title = attr(page.title);
  const description = attr(page.description);
  const alt = attr(page.imageAlt);
  const image = `${PORTFOLIO_URL}${page.image}`;
  const [locale, otherLocale] = page.lang === "fr" ? ["fr_FR", "en_US"] : ["en_US", "fr_FR"];
  const addresses = page.alternates
    ? [
        `<link rel="canonical" href="${page.url}" />`,
        `<link rel="alternate" hreflang="fr" href="${page.alternates.fr}" />`,
        `<link rel="alternate" hreflang="en" href="${page.alternates.en}" />`,
        `<link rel="alternate" hreflang="x-default" href="${page.alternates.fr}" />`,
      ].join("\n    ")
    : `<meta name="robots" content="noindex" />`;
  // "<" is escaped so that no text can close the script element.
  const jsonLd = page.jsonLd
    ? `    <script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>\n`
    : "";
  const theme = page.theme ? ` data-project-theme="${page.theme}"` : "";

  const replacements: [RegExp, string][] = [
    [/<html lang="fr"/, `<html lang="${page.lang}"${theme}`],
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/<meta name="description"[^>]*\/>/, `<meta name="description" content="${description}" />`],
    [/<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${title}" />`],
    [/<meta property="og:description"[^>]*\/>/, `<meta property="og:description" content="${description}" />`],
    [/<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${page.url}" />`],
    [/<meta property="og:locale"[^>]*\/>/, `<meta property="og:locale" content="${locale}" />`],
    [/<meta property="og:locale:alternate"[^>]*\/>/, `<meta property="og:locale:alternate" content="${otherLocale}" />`],
    [/<link rel="canonical"[^>]*\/>/, addresses],
    [/<meta property="og:image"[^>]*\/>/, `<meta property="og:image" content="${image}" />`],
    [/<meta property="og:image:alt"[^>]*\/>/, `<meta property="og:image:alt" content="${alt}" />`],
    [/<meta name="twitter:title"[^>]*\/>/, `<meta name="twitter:title" content="${title}" />`],
    [/<meta name="twitter:description"[^>]*\/>/, `<meta name="twitter:description" content="${description}" />`],
    [/<meta name="twitter:image"[^>]*\/>/, `<meta name="twitter:image" content="${image}" />`],
    [/<meta name="twitter:image:alt"[^>]*\/>/, `<meta name="twitter:image:alt" content="${alt}" />`],
    [/ *<\/head>/, `${jsonLd}  </head>`],
    [/<div id="root"><\/div>/, `<div id="root">${page.html}</div>`],
  ];
  return replacements.reduce((html, [pattern, value]) => {
    if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`);
    return html.replace(pattern, () => value);
  }, index);
}

/** Every indexable page with its language versions. No <lastmod>: the build
 *  does not know when a page's text last changed, and a wrong date is worse
 *  than none. */
function sitemap(pages: RenderedPage[]): string {
  const urls = pages.flatMap(({ url, alternates }) => {
    if (!alternates) return [];
    const links = [["fr", alternates.fr], ["en", alternates.en], ["x-default", alternates.fr]].map(
      ([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`,
    );
    return [`  <url>\n    <loc>${url}</loc>\n${links.join("\n")}\n  </url>`];
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>\n",
  ].join("\n");
}

function landingMetaPlugin() {
  let outDir = "dist";
  return {
    name: "landing-meta",
    configResolved(config: { root: string; build: { outDir: string } }) {
      outDir = resolve(config.root, config.build.outDir);
    },
    // Search engines, AI assistants and link previews mostly read the HTML
    // without running the page's code. So once the portfolio is built, its
    // pages are rendered to HTML (src/entry-server.tsx, compiled here for
    // Node) and written one document per address, which the server picks by
    // path (aeroprofile/api/spa.py). 404.html tells it that this build knows
    // all its addresses, and that any other one is an error.
    async closeBundle() {
      if (!LANDING) return;
      const serverDir = resolve("node_modules/.portfolio-ssr");
      await build({
        configFile: false,
        logLevel: "warn",
        plugins: [react()],
        publicDir: false,
        ssr: { noExternal: true },
        build: {
          ssr: "src/entry-server.tsx",
          outDir: serverDir,
          emptyOutDir: true,
          rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
        },
      });
      const entry = pathToFileURL(resolve(serverDir, "entry-server.mjs")).href;
      const { renderPages } = (await import(entry)) as typeof import("./src/entry-server");
      const pages = await renderPages();
      const index = readFileSync(resolve(outDir, "index.html"), "utf8");
      for (const page of pages) {
        const file = resolve(outDir, page.file);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, pageDocument(index, page));
      }
      writeFileSync(resolve(outDir, "sitemap.xml"), sitemap(pages));
      writeFileSync(resolve(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${PORTFOLIO_URL}/sitemap.xml\n`);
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
          .replace(
            /<meta name="author"[^>]*\/>/,
            (author) => `${author}\n    <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`,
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
