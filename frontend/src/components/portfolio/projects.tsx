import type { ComponentType } from "react";
import type { L } from "./lang";
import {
  DashboardAccent,
  FlightAccent,
  HrvAccent,
  MapAccent,
  RoutingAccent,
  StrengthAccent,
  TaxAccent,
  WindAccent,
} from "./accents";
import { ProjectAcademyPage } from "../../pages/ProjectAcademyPage";
import { ProjectAeroprofilePage } from "../../pages/ProjectAeroprofilePage";
import { ProjectDashboardPage } from "../../pages/ProjectDashboardPage";
import { ProjectDropwisePage } from "../../pages/ProjectDropwisePage";
import { ProjectForceMaxPage } from "../../pages/ProjectForceMaxPage";
import { ProjectHrvPage } from "../../pages/ProjectHrvPage";
import { ProjectLokiiPage } from "../../pages/ProjectLokiiPage";
import { ProjectNummusPage } from "../../pages/ProjectNummusPage";

/**
 * Single source of truth for the portfolio's projects.
 *
 * FEATURED projects get a large card on the landing and a dedicated page at
 * /projets/<slug> (also reachable as /projects/<slug>). OTHER projects get a
 * compact card only. Adding a project = adding one entry here (plus its page
 * component for a featured one); the router, the cards and the "next project"
 * link all read from these arrays.
 */
export interface FeaturedProject {
  slug: string;
  title: string;
  /** Short category line above the title. */
  eyebrow: L;
  pitch: L;
  /** One proof point, shown in the brand colour. */
  highlight?: L;
  /** Where and when: employer, school or "personal project", plus status. */
  context: L;
  tags: string[];
  /** Public URL of the running product. Omit when there is nothing a visitor can open. */
  appHref?: string;
  /** Shown instead of the app link when the product is not publicly accessible. */
  privateNote?: L;
  /** Public repository only. */
  repoHref?: string;
  Accent: ComponentType;
  Page: ComponentType<{ onBack: () => void }>;
}

export const FEATURED: FeaturedProject[] = [
  {
    slug: "academy",
    title: "AeroJeune Academy",
    eyebrow: { fr: "E-learning · en production", en: "E-learning · live product" },
    pitch: {
      fr: "« Le Duolingo du BIA » : une application pour préparer le brevet d'initiation aéronautique. 202 leçons, plus de 2 300 questions, examen blanc chronométré, simulateur d'instruments, tuteur IA et défis entre élèves. Sur le web et Google Play, avec abonnement payant.",
      en: "\"Duolingo for the BIA\": an app to prepare the French aviation initiation certificate. 202 lessons, 2,300+ questions, a timed mock exam, an instrument simulator, an AI tutor and challenges between students. On the web and Google Play, with a paid subscription.",
    },
    highlight: {
      fr: "Conçue et développée en solo : plus de 250 apprenants actifs chaque semaine, 25 000 réponses aux quiz.",
      en: "Designed and built solo: 250+ weekly active learners, 25,000 quiz answers.",
    },
    context: { fr: "AeroJeune · depuis sept. 2026 · en production", en: "AeroJeune · since Sept. 2026 · in production" },
    tags: ["React 19", "FastAPI", "PostgreSQL + pgvector", "Claude (RAG)", "Stripe", "PWA + Android"],
    appHref: "https://academy.aerojeune.fr/",
    Accent: FlightAccent,
    Page: ProjectAcademyPage,
  },
  {
    slug: "dropwise",
    title: "DropWise",
    eyebrow: { fr: "Hackathon HEC Paris · 1er sur 18", en: "HEC Paris hackathon · 1st of 18" },
    pitch: {
      fr: "Photographie un objet que tu allais jeter : DropWise l'identifie, estime sa valeur et recommande de le vendre, le donner, le réparer ou le recycler, avec le coût en minutes de chaque option et de vrais points de collecte issus des données ouvertes de l'ADEME.",
      en: "Photograph something you were about to throw away: DropWise identifies it, estimates its value and recommends selling, donating, repairing or recycling, with the cost in minutes of each option and real collection points from ADEME open data.",
    },
    highlight: {
      fr: "Projet vainqueur de l'AI-ckathon HEC Paris. Produit et ingénierie livrés en 4 jours, en ligne sur dropwise.fr.",
      en: "Winning project of the HEC Paris AI-ckathon. Product and engineering shipped in 4 days, live at dropwise.fr.",
    },
    context: { fr: "HEC Paris · sept. 2026 · équipe de 6", en: "HEC Paris · Sept. 2026 · team of 6" },
    tags: ["Next.js 16", "Claude (vision)", "ADEME open data", "PostgreSQL", "Docker"],
    appHref: "https://dropwise.fr/",
    Accent: RoutingAccent,
    Page: ProjectDropwisePage,
  },
  {
    slug: "aeroprofile",
    title: "AeroProfile",
    eyebrow: { fr: "Aérodynamique · open source", en: "Aerodynamics · open source" },
    pitch: {
      fr: "Charge un .fit, .gpx ou .tcx et obtiens ton coefficient de traînée aérodynamique (CdA) avec une incertitude calibrée. Sans vélodrome, sans protocole. Un solveur vent et traînée conjoint sépare honnêtement les deux.",
      en: "Drop a .fit, .gpx or .tcx file and get your aerodynamic drag coefficient (CdA) with calibrated uncertainty. No velodrome, no protocol. A joint wind and drag solver honestly disentangles the two.",
    },
    highlight: {
      fr: "Un problème inverse traité proprement : solveur bayésien vent et traînée, méta-analyse multi-sorties, 14 articles de méthodologie.",
      en: "An inverse problem done properly: a Bayesian wind and drag solver, multi-ride meta-analysis, 14 methodology articles.",
    },
    context: { fr: "Projet personnel · depuis avr. 2026 · en production", en: "Personal project · since Apr. 2026 · in production" },
    tags: ["Python", "FastAPI", "React", "SciPy", "Docker"],
    appHref: "https://app.aeroprofile.cc/",
    repoHref: "https://github.com/loic-123/aeroprofile",
    Accent: WindAccent,
    Page: ProjectAeroprofilePage,
  },
  {
    slug: "hrv",
    title: "HRV Analysis",
    eyebrow: { fr: "Physiologie · open source", en: "Physiology · open source" },
    pitch: {
      fr: "Dépose un enregistrement Polar H10 et obtiens ton HRV orthostatique, ta typologie de fatigue Schmitt, un score de readiness, la détection de saturation et une explication IA. L'analyse que ta montre ne fait pas.",
      en: "Drop a Polar H10 recording and get your orthostatic HRV, Schmitt fatigue typology, a readiness score, saturation detection and an AI-generated explanation. The analysis your watch doesn't do.",
    },
    highlight: {
      fr: "Un score quotidien de disponibilité à l'entraînement, validé sur 115 jours (AUC 0,91), poussé automatiquement sur intervals.icu.",
      en: "A daily training-availability score, validated over 115 days (AUC 0.91), pushed automatically to intervals.icu.",
    },
    context: { fr: "Projet personnel · depuis mai 2026 · en production", en: "Personal project · since May 2026 · in production" },
    tags: ["Python", "FastAPI", "React", "Signal Processing", "Claude API"],
    appHref: "https://hrv.aeroprofile.cc/",
    repoHref: "https://github.com/loic-123/hrv-analysis",
    Accent: HrvAccent,
    Page: ProjectHrvPage,
  },
  {
    slug: "force-max",
    title: "Force Max",
    eyebrow: { fr: "PWA hors-ligne · musculation", en: "Offline PWA · strength training" },
    pitch: {
      fr: "Le programme de musculation de mon coach vivait dans un classeur Excel, pénible à utiliser à la salle. Force Max en fait une application mobile hors-ligne : la séance du jour, la saisie en quelques gestes, et la consigne suivante calculée exactement comme le classeur.",
      en: "My coach's strength programme lived in an Excel workbook, painful to use at the gym. Force Max turns it into an offline mobile app: today's session, logging in a few taps, and the next target computed exactly like the workbook.",
    },
    highlight: {
      fr: "Moteur de règles vérifié contre l'Excel d'origine : 841 633 valeurs comparées, 0 écart.",
      en: "Rules engine verified against the original Excel: 841,633 values compared, 0 differences.",
    },
    context: { fr: "Projet personnel · oct. 2026 · en production", en: "Personal project · Oct. 2026 · in production" },
    tags: ["TypeScript", "React 19", "Hono", "SQLite", "PWA", "Vitest"],
    privateNote: { fr: "Accès sur invitation", en: "Invitation only" },
    Accent: StrengthAccent,
    Page: ProjectForceMaxPage,
  },
  {
    slug: "nummus",
    title: "NUMMUS",
    eyebrow: { fr: "Product sprint · Imperial College", en: "Product sprint · Imperial College" },
    pitch: {
      fr: "Une plateforme d'intelligence fiscale pour les hauts revenus britanniques, piégés par un taux marginal effectif de 60 %. Un sprint produit complet en équipe de 5 : hypothèses critiques, validation par la donnée, pivot, puis MVP.",
      en: "A tax-intelligence platform for UK high earners caught in a 60% effective marginal rate. A full product sprint in a team of 5: critical assumptions, data-driven validation, a pivot, then an MVP.",
    },
    highlight: {
      fr: "5 077 posts Reddit classés par NLP pour tester l'hypothèse centrale : réfutée, d'où le pivot. 52 inscrits en liste d'attente sans acquisition payante.",
      en: "5,077 Reddit posts classified with NLP to test the core assumption: rejected, hence the pivot. 52 waitlist sign-ups with zero paid acquisition.",
    },
    context: { fr: "Imperial College London · févr. à avr. 2026 · équipe de 5", en: "Imperial College London · Feb. to Apr. 2026 · team of 5" },
    tags: ["React", "TypeScript", "Python", "Claude (NLP)", "Product discovery"],
    appHref: "https://venture-hackathon-imperial.vercel.app/",
    Accent: TaxAccent,
    Page: ProjectNummusPage,
  },
  {
    slug: "lokii",
    title: "Lokii",
    eyebrow: { fr: "SaaS full-stack · immobilier", en: "Full-stack SaaS · housing" },
    pitch: {
      fr: "Une plateforme web complète pour centraliser une recherche d'appartement : agréger les annonces, calculer les vrais temps de trajet, analyser chaque bien par IA, monter son dossier locataire. Avec une extension navigateur pour importer une annonce en un clic.",
      en: "A complete web platform to centralise an apartment search: aggregate listings, compute real commute times, analyse each place with AI, assemble the tenant file. With a browser extension to import a listing in one click.",
    },
    context: { fr: "Projet personnel · depuis mars 2026 · en production", en: "Personal project · since Mar. 2026 · in production" },
    tags: ["Next.js", "TypeScript", "Supabase", "Claude Haiku", "Leaflet"],
    // The Vercel address keeps working whether or not the custom domain is renewed.
    appHref: "https://dossier-appart.vercel.app/",
    Accent: MapAccent,
    Page: ProjectLokiiPage,
  },
  {
    slug: "dashboard",
    title: "Intervals Dashboard",
    eyebrow: { fr: "Analyse d'entraînement · FIT", en: "Training analysis · FIT" },
    pitch: {
      fr: "Un dashboard d'entraînement branché sur intervals.icu qui lit le fichier FIT brut pour révéler les Cycling Dynamics (efficacité du couple, fluidité de pédalage, asymétrie gauche/droite) qu'aucune plateforme grand public n'expose.",
      en: "A training dashboard wired to intervals.icu that reads the raw FIT file to reveal Cycling Dynamics (torque effectiveness, pedal smoothness, left/right asymmetry) that no consumer platform exposes.",
    },
    highlight: {
      fr: "Extraction des dynamiques de pédalage Assioma du FIT, avec alerte d'asymétrie lap par lap.",
      en: "Assioma pedal dynamics extracted from the FIT, with lap-by-lap asymmetry alerts.",
    },
    context: { fr: "Projet personnel · août 2026 · en production", en: "Personal project · Aug. 2026 · in production" },
    tags: ["Python", "FastAPI", "React", "Recharts", "FIT parsing", "Docker"],
    privateNote: { fr: "Application privée", en: "Private application" },
    Accent: DashboardAccent,
    Page: ProjectDashboardPage,
  },
];

export function featuredBySlug(slug: string | null): FeaturedProject | undefined {
  return FEATURED.find((p) => p.slug === slug);
}

export const projectPath = (slug: string) => `/projets/${slug}`;

// ───────────────────────────────────────────────────────────────────────────

export type OtherCategory = "ai" | "automation" | "research";

export const CATEGORY_LABEL: Record<OtherCategory, L> = {
  ai: { fr: "IA & produit", en: "AI & product" },
  automation: { fr: "Automatisation", en: "Automation" },
  research: { fr: "Recherche & ML", en: "Research & ML" },
};

export interface OtherProject {
  title: string;
  category: OtherCategory;
  context: L;
  description: L;
  /** One verifiable proof point. */
  fact?: L;
  tags: string[];
  links?: { label: L; href: string; repo?: boolean }[];
}

const OPEN: L = { fr: "Ouvrir", en: "Open" };
const CODE: L = { fr: "Code source", en: "Source code" };

export const OTHER: OtherProject[] = [
  {
    title: "Facile",
    category: "ai",
    context: { fr: "HEC Paris · nov. 2026", en: "HEC Paris · Nov. 2026" },
    description: {
      fr: "Prototype de test pour une expérience avec des personnes de 70 ans et plus : un bac à sable d'outils de téléphone simulés et un assistant IA qui guide pas à pas en surlignant le bouton à toucher. Les garde-fous sont dans le code, pas dans le modèle : Claude choisit un guide écrit à la main, il n'en rédige jamais les étapes.",
      en: "A test prototype for an experiment with people aged 70 and over: a sandbox of simulated phone tools and an AI assistant that guides step by step, highlighting the button to press. Guardrails live in code, not in the model: Claude picks a hand-written guide, it never writes the steps.",
    },
    fact: {
      fr: "Tenue en charge mesurée : 100 téléphones simultanés, 3 876 requêtes, 0 erreur.",
      en: "Measured under load: 100 simultaneous phones, 3,876 requests, 0 errors.",
    },
    tags: ["React 19", "Hono", "Claude Haiku", "Playwright", "Accessibilité"],
  },
  {
    title: "Odyssey 3.14",
    category: "ai",
    context: { fr: "HEC Paris · oct. 2026", en: "HEC Paris · Oct. 2026" },
    description: {
      fr: "Une application pédagogique qui entraîne à une méthode d'innovation de business model : l'étudiant propose d'abord, l'IA challenge ensuite, puis un « board » de quatre personas IA (finance, RSE, métier historique, client) rend un verdict go, pivot ou no-go.",
      en: "A teaching app that coaches students through a business-model innovation method: the student proposes first, the AI challenges second, then a \"board\" of four AI personas (finance, CSR, legacy business, customer) returns a go, pivot or no-go verdict.",
    },
    fact: {
      fr: "Citations ancrées aux supports du cours et vérifiées par un test ; plafond de dépense quotidien ; moins d'un dollar par session complète.",
      en: "Quotes anchored to the course material and checked by a test; a daily spend cap; under a dollar per full session.",
    },
    tags: ["React 19", "FastAPI", "Claude", "SSE", "Prompt caching"],
  },
  {
    title: "Connecteurs MCP personnels",
    category: "ai",
    context: { fr: "Projet personnel · nov. 2026", en: "Personal project · Nov. 2026" },
    description: {
      fr: "Des serveurs MCP auto-hébergés qui donnent à Claude un accès en lecture seule à mes propres données : comptes bancaires via l'open banking (DSP2), messagerie, données d'entraînement et de santé. La lecture seule est imposée par le code et vérifiée par des tests ; accès OAuth limité à un seul compte, filtrage IP, données chiffrées.",
      en: "Self-hosted MCP servers that give Claude read-only access to my own data: bank accounts through open banking (PSD2), messaging, training and health data. Read-only is enforced in code and checked by tests; OAuth access restricted to a single account, IP filtering, encrypted data.",
    },
    fact: {
      fr: "Connecteur bancaire : environ 130 tests, intégration continue, conteneurs sans privilèges.",
      en: "Banking connector: about 130 tests, continuous integration, unprivileged containers.",
    },
    tags: ["Python", "FastMCP", "OAuth 2.1", "Docker", "Traefik"],
  },
  {
    title: "Climat France",
    category: "ai",
    context: { fr: "Projet personnel · mars 2026", en: "Personal project · Mar. 2026" },
    description: {
      fr: "Une carte interactive du climat de la France métropolitaine (données ouvertes Météo-France, 2010-2024) pour choisir où vivre : 10 indicateurs, interpolation spatiale à partir d'environ 2 000 stations, score composite personnalisable et assistant IA qui traduit des préférences en pondérations.",
      en: "An interactive climate map of mainland France (Météo-France open data, 2010-2024) to help choose where to live: 10 indicators, spatial interpolation from about 2,000 stations, a customisable composite score and an AI assistant that turns preferences into weights.",
    },
    fact: {
      fr: "Un produit freemium complet : connexion Google, abonnement Stripe, comparaison de villes.",
      en: "A complete freemium product: Google sign-in, Stripe subscription, city comparison.",
    },
    tags: ["JavaScript", "Leaflet", "Python", "Supabase", "Stripe"],
    links: [{ label: OPEN, href: "https://carte-climat-france.vercel.app/" }],
  },
  {
    title: "CourseNotes AI",
    category: "ai",
    context: { fr: "Projet personnel · janv. 2026", en: "Personal project · Jan. 2026" },
    description: {
      fr: "Dépose un cours (PDF, DOCX ou image) et obtiens des notes détaillées, un quiz interactif et une fiche visuelle générée par IA, avec une galerie publique de fiches. Paiement à l'usage ou clé API personnelle, OCR pour les documents scannés.",
      en: "Upload a lecture (PDF, DOCX or image) and get detailed notes, an interactive quiz and an AI-generated visual study sheet, with a public gallery. Pay per use or bring your own API key, OCR for scanned documents.",
    },
    tags: ["Next.js", "Supabase", "Claude", "Stripe"],
    links: [
      { label: OPEN, href: "https://course-note-ai.vercel.app/" },
      { label: CODE, href: "https://github.com/loic-123/courseNoteAI", repo: true },
    ],
  },
  {
    title: "Correction automatique d'annales",
    category: "automation",
    context: { fr: "Outil interne · 2026", en: "Internal tool · 2026" },
    description: {
      fr: "Un pipeline qui transforme le PDF officiel d'un examen du BIA (120 questions, parfois scanné) en corrigé complet : extraction, réponses générées par Claude avec double vérification et arbitrage, relecture humaine, puis PDF annoté et quiz prêts à publier.",
      en: "A pipeline that turns the official PDF of a BIA exam (120 questions, sometimes scanned) into a full answer key: extraction, answers generated by Claude with double checking and arbitration, human review, then an annotated PDF and publish-ready quizzes.",
    },
    fact: {
      fr: "Environ 0,22 € par sujet ; utilisé sur les sujets de la session 2026.",
      en: "About €0.22 per exam; used on the 2026 session papers.",
    },
    tags: ["Python", "Streamlit", "Claude Sonnet", "Mistral OCR", "Human-in-the-loop"],
  },
  {
    title: "Back-office des cours en direct",
    category: "automation",
    context: { fr: "AeroJeune · depuis déc. 2025", en: "AeroJeune · since Dec. 2025" },
    description: {
      fr: "L'administration de cours en ligne automatisée de bout en bout : inscriptions avec places vérifiées en temps réel, liste d'attente, contrats signés en ligne, paiements et factures, suivi des présences, envoi des enregistrements aux absents.",
      en: "Online-class administration automated end to end: enrolment with seats checked in real time, a waiting list, contracts signed online, payments and invoices, attendance tracking, recordings sent to absent students.",
    },
    fact: {
      fr: "Temps de traitement des inscriptions réduit de 97 %.",
      en: "Enrolment processing time cut by 97%.",
    },
    tags: ["n8n", "NocoDB", "PostgreSQL", "API Zoom", "JavaScript"],
  },
  {
    title: "MSSD",
    category: "research",
    context: { fr: "Imperial College London · projet de groupe · 2026", en: "Imperial College London · group project · 2026" },
    description: {
      fr: "Un moniteur de sécurité pour agents de reinforcement learning déployés : il détecte et diagnostique les changements de distribution avec trois sondes (corps, queue, structure) et des tests séquentiels par e-values, valides à tout instant.",
      en: "A safety monitor for deployed reinforcement-learning agents: it detects and diagnoses distribution shifts with three probes (body, tail, structure) and sequential e-value tests that stay valid at any time.",
    },
    fact: {
      fr: "0 % de fausses alarmes sur les deux environnements de test, contre 26,7 % pour la baseline MMD ; type de shift identifié dans plus de 95 % des cas.",
      en: "0% false alarms on both test environments, against 26.7% for the MMD baseline; shift type identified in over 95% of cases.",
    },
    tags: ["Python", "Reinforcement learning", "Tests séquentiels", "MMD"],
  },
  {
    title: "Pose et profondeur d'un microrobot",
    category: "research",
    context: { fr: "Imperial College London · déc. 2025", en: "Imperial College London · Dec. 2025" },
    description: {
      fr: "Estimer l'orientation et la profondeur d'un microrobot à partir d'images de microscope : benchmark de sept architectures, augmentation de données et optimisation des hyperparamètres avec Optuna.",
      en: "Estimating a microrobot's orientation and depth from microscope images: a benchmark of seven architectures, data augmentation and hyperparameter tuning with Optuna.",
    },
    fact: {
      fr: "ResNet34 : 99,75 % d'exactitude sur 40 classes de pose et R² de 0,983 en profondeur, avec environ 2 000 images.",
      en: "ResNet34: 99.75% accuracy on 40 pose classes and R² of 0.983 on depth, from about 2,000 images.",
    },
    tags: ["PyTorch", "Vision", "Optuna", "ResNet"],
  },
];
