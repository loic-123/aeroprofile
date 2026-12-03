import { ProjectPage } from "../components/portfolio/ProjectPage";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for Lokii (aeroprofile.cc/projets/lokii). Off the
 * endurance brand, but the strongest full-stack SaaS in the portfolio — shown
 * to demonstrate end-to-end product delivery. Repo is private, so no GitHub
 * link ; the CTA points to the live app.
 */
export function ProjectLokiiPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const visual = (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="lokii-grad-page" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="0.8" />
          <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {[60, 130, 200, 270, 340, 410, 480, 550].map((x) => (
        <line key={`v${x}`} x1={x} y1={0} x2={x} y2={130} stroke="rgb(var(--c-primary))" strokeWidth="0.5" opacity={0.1} />
      ))}
      {[32, 65, 98].map((y) => (
        <line key={`h${y}`} x1={0} y1={y} x2={600} y2={y} stroke="rgb(var(--c-primary))" strokeWidth="0.5" opacity={0.1} />
      ))}
      {[
        [160, 50],
        [330, 38],
        [450, 80],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path
            d={`M${cx} ${cy - 20} C${cx - 11} ${cy - 20} ${cx - 11} ${cy - 5} ${cx} ${cy + 5} C${cx + 11} ${cy - 5} ${cx + 11} ${cy - 20} ${cx} ${cy - 20} Z`}
            fill="url(#lokii-grad-page)"
          />
          <circle cx={cx} cy={cy - 12} r={4} fill="rgb(var(--c-bg-elev))" />
        </g>
      ))}
    </svg>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://dossier-appart.vercel.app/"
      repoUrl=""
      visual={visual}
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        {
          src: "/portfolio/shot-lokii.webp",
          alt: fr ? "Page d'accueil de Lokii : « Trouvez votre appart, sans perdre la tête »" : "Lokii home page: 'Find your flat without losing your mind'",
          width: 1264,
          height: 790,
        },
      ]}
      eyebrow={fr ? "Projet · SaaS full-stack" : "Project · full-stack SaaS"}
      title="Lokii"
      tags={["Next.js", "TypeScript", "Supabase", "Claude Haiku", "Leaflet", "Vercel"]}
      tagline={
        fr
          ? "Une plateforme web pour centraliser et rationaliser une recherche d'appartement : agréger les annonces, calculer les vrais temps de trajet, analyser chaque bien, monter son dossier locataire. Un SaaS complet, déployé en production."
          : "A web platform to centralise and streamline an apartment search: aggregate listings, compute real commute times, analyse each place, assemble the tenant file. A complete SaaS, live in production."
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      Chercher un appartement, c'est jongler entre une dizaine de sites, recopier les
                      annonces dans un tableur, vérifier à la main les temps de trajet, comparer des
                      critères dispersés, et refaire son dossier pour chaque candidature. Un processus
                      long, répétitif et facile à mal suivre.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait Lokii",
                body: (
                  <>
                    <p>
                      Lokii centralise tout au même endroit. On y importe des annonces (à la main, par
                      fichier, par URL ou via une extension navigateur), on les visualise sur une carte,
                      et l'outil calcule automatiquement le temps de trajet réel vers chaque lieu
                      important (travail, famille) en transport, vélo et voiture.
                    </p>
                    <p>
                      Chaque bien est scoré selon des critères personnalisés, analysé par IA (détection
                      de signaux de fraude, analyse du quartier, vérification de l'encadrement des
                      loyers à Paris), et le dossier locataire se monte en un PDF prêt à envoyer. Le tout
                      peut se partager avec un colocataire ou un conjoint.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The problem",
                body: (
                  <>
                    <p>
                      Hunting for an apartment means juggling a dozen sites, copying listings into a
                      spreadsheet, checking commute times by hand, comparing scattered criteria, and
                      rebuilding your tenant file for every application. A long, repetitive process
                      that's easy to lose track of.
                    </p>
                  </>
                ),
              },
              {
                title: "What Lokii does",
                body: (
                  <>
                    <p>
                      Lokii centralises everything in one place. You import listings (manually, by file,
                      by URL or via a browser extension), see them on a map, and the tool automatically
                      computes the real commute time to each place that matters (work, family) by
                      transit, bike and car.
                    </p>
                    <p>
                      Each place is scored on personalised criteria, analysed by AI (fraud-signal
                      detection, neighbourhood analysis, Paris rent-control checking), and the tenant
                      file assembles into a ready-to-send PDF. Everything can be shared with a flatmate
                      or partner.
                    </p>
                  </>
                ),
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Agrégation multi-source et IA",
                body: (
                  <>
                    <p>
                      Les annonces entrent par quatre canaux (saisie, fichier CSV/Excel, URL scrappée
                      via Firecrawl, extension navigateur avec authentification par token). Un OCR basé
                      sur Claude lit les notes manuscrites et les captures d'écran. Un moteur de
                      déduplication rapproche les doublons cross-sites en comparant adresse normalisée,
                      prix et surface avec un score de confiance.
                    </p>
                    <p>
                      Plusieurs analyses IA (Claude Haiku) tournent sur chaque bien : détection de
                      signaux de fraude, analyse de quartier à partir des points d'intérêt OpenStreetMap
                      (commerces, transports, santé, écoles, restaurants, espaces verts), et un chatbot
                      contextuel qui connaît l'ensemble du dossier.
                    </p>
                  </>
                ),
              },
              {
                title: "Calcul de trajet multi-mode",
                body: (
                  <>
                    <p>
                      Pour chaque bien et chaque destination, Lokii calcule le temps de trajet réel en
                      transport en commun, vélo et voiture. L'Île-de-France passe par l'API IDFM (Navitia)
                      et OpenRouteService ; le reste du monde par l'API HERE. Les résultats s'affichent
                      directement sur une carte Leaflet.
                    </p>
                  </>
                ),
              },
              {
                title: "Sécurité et architecture",
                body: (
                  <>
                    <p>
                      Base Supabase (PostgreSQL) avec Row Level Security stricte : chaque utilisateur ne
                      voit que ses données, et les collaborateurs invités seulement ce qui est partagé.
                      Les documents du dossier locataire sont chiffrés au repos en AES-256-GCM via la Web
                      Crypto API. Rate-limiting centralisé sur toutes les routes, emails transactionnels
                      (Resend) et un cron quotidien pour les rappels de visite. Quatorze migrations SQL
                      versionnées structurent le schéma.
                    </p>
                  </>
                ),
              },
              {
                title: "Stack et déploiement",
                body: (
                  <>
                    <p>
                      Next.js 16 (App Router, TypeScript), Tailwind + shadcn/ui, authentification Google
                      via Supabase, cartographie Leaflet, génération PDF avec pdf-lib. Interface trilingue
                      (français, anglais, allemand). Déploiement Vercel avec cron et analytics. Vingt et
                      quelques routes API, une trentaine de fonctionnalités abouties.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Multi-source aggregation and AI",
                body: (
                  <>
                    <p>
                      Listings come in through four channels (manual entry, CSV/Excel file, URL scraped
                      via Firecrawl, browser extension with token authentication). A Claude-based OCR
                      reads handwritten notes and screenshots. A deduplication engine matches cross-site
                      duplicates by comparing normalised address, price and surface with a confidence
                      score.
                    </p>
                    <p>
                      Several AI analyses (Claude Haiku) run on each place: fraud-signal detection,
                      neighbourhood analysis from OpenStreetMap points of interest (shops, transit,
                      health, schools, restaurants, green spaces), and a context-aware chatbot that knows
                      the whole file.
                    </p>
                  </>
                ),
              },
              {
                title: "Multi-mode commute computation",
                body: (
                  <>
                    <p>
                      For every place and every destination, Lokii computes the real commute time by
                      transit, bike and car. The Paris region goes through the IDFM (Navitia) API and
                      OpenRouteService; the rest of the world through the HERE API. Results are shown
                      directly on a Leaflet map.
                    </p>
                  </>
                ),
              },
              {
                title: "Security and architecture",
                body: (
                  <>
                    <p>
                      Supabase (PostgreSQL) with strict Row Level Security: each user sees only their own
                      data, and invited collaborators only what's shared. Tenant-file documents are
                      encrypted at rest with AES-256-GCM via the Web Crypto API. Centralised rate limiting
                      on every route, transactional emails (Resend), and a daily cron for visit reminders.
                      Fourteen versioned SQL migrations structure the schema.
                    </p>
                  </>
                ),
              },
              {
                title: "Stack and deployment",
                body: (
                  <>
                    <p>
                      Next.js 16 (App Router, TypeScript), Tailwind + shadcn/ui, Google authentication via
                      Supabase, Leaflet mapping, PDF generation with pdf-lib. Trilingual interface (French,
                      English, German). Vercel deployment with cron and analytics. Twenty-odd API routes,
                      around thirty finished features.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
