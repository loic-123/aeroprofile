import type { ComponentType } from "react";
import type { L } from "./lang";
import projectShare from "./projectShare.json";
import { subSegment } from "./routes";
export { projectPath } from "./routes";
import {
  AgentAccent,
  BackofficeAccent,
  CycloneAccent,
  DashboardAccent,
  DriftAccent,
  FlightAccent,
  HrvAccent,
  McpAccent,
  MicrorobotAccent,
  RoadAccent,
  RootAccent,
  RoutingAccent,
  SailAccent,
  StrengthAccent,
  TaxAccent,
  WindAccent,
} from "./accents";
import { ProjectAcademyPage } from "../../pages/ProjectAcademyPage";
import { ProjectAeroprofilePage } from "../../pages/ProjectAeroprofilePage";
import { ProjectAgentPage } from "../../pages/ProjectAgentPage";
import { ProjectAprilPage } from "../../pages/ProjectAprilPage";
import { ProjectBackofficePage } from "../../pages/ProjectBackofficePage";
import { ProjectCyclonesPage } from "../../pages/ProjectCyclonesPage";
import { ProjectDashboardPage } from "../../pages/ProjectDashboardPage";
import { ProjectDropwisePage } from "../../pages/ProjectDropwisePage";
import { ProjectFluidPage } from "../../pages/ProjectFluidPage";
import { ProjectForceMaxPage } from "../../pages/ProjectForceMaxPage";
import { ProjectGetToTheRootPage } from "../../pages/ProjectGetToTheRootPage";
import { ProjectHrvPage } from "../../pages/ProjectHrvPage";
import { ProjectMcpMemoryPage } from "../../pages/ProjectMcpMemoryPage";
import { ProjectMcpPage } from "../../pages/ProjectMcpPage";
import { ProjectMicrorobotPage } from "../../pages/ProjectMicrorobotPage";
import { ProjectMssdPage } from "../../pages/ProjectMssdPage";
import { ProjectNummusPage } from "../../pages/ProjectNummusPage";
import { ProjectPavmapPage } from "../../pages/ProjectPavmapPage";

/**
 * Single source of truth for the portfolio's projects.
 *
 * FEATURED projects get a large card on the landing and a dedicated page at
 * /projets/<slug> (in English, /en/projects/<slug>). OTHER projects get a
 * compact card only. Adding a project = adding one entry here (plus its page
 * component for a featured one); the router, the cards and the "next project"
 * link all read from these arrays.
 */
/** A page under a project's own page: one part of it, told in detail. */
export interface SubPage {
  /** Last segment of its address: /projets/<project>/<slug>. Its English
   *  form is in routes.ts. */
  slug: string;
  title: L;
  Page: ComponentType<{ onBack: () => void }>;
}

export interface FeaturedProject {
  /** Also the key of the project's link preview (title, description, share
   *  card) in projectShare.json: a project without one does not compile. */
  slug: keyof typeof projectShare;
  title: string;
  /** English title, when the French one is not a product name. */
  titleEn?: string;
  /** Short category line above the title. */
  eyebrow: L;
  /** One plain sentence: what it is and who it is for. Details live on the project page. */
  pitch: L;
  /** One proof point, shown in the brand colour. */
  highlight?: L;
  /** Where and when: employer, school or "personal project", plus status. */
  context: L;
  /** Public URL of the running product. Omit when there is nothing a visitor can open. */
  appHref?: string;
  /** Shown instead of the app link when the product is not publicly accessible. */
  privateNote?: L;
  /** Public repository only. */
  repoHref?: string;
  /** Image shown at the top of the card: a real screenshot of the product,
   *  or, for private products with nothing publishable on screen, a generated
   *  illustration. Without one the card falls back to `Accent`. */
  cover?: string;
  /** Project theme worn by the page while it is open: the product's own
   *  colours (and typeface, for some). One of the `data-project-theme` blocks
   *  of index.css. Omit to keep the portfolio's palette. */
  theme?: string;
  Accent: ComponentType;
  Page: ComponentType<{ onBack: () => void }>;
  /** Pages under this one. Their descriptions are in pageMeta.ts. */
  subpages?: SubPage[];
}

export const FEATURED: FeaturedProject[] = [
  {
    slug: "academy",
    title: "AeroJeune Academy",
    eyebrow: { fr: "E-learning · en production", en: "E-learning · live product" },
    pitch: {
      fr: "L'application de révision du brevet d'initiation aéronautique (BIA) : leçons courtes, quiz, examen blanc et tuteur IA, sur le web et Android.",
      en: "The revision app for the French aviation initiation certificate (BIA): short lessons, quizzes, a mock exam and an AI tutor, on the web and Android.",
    },
    highlight: {
      fr: "Conçue et développée en solo : plus de 250 apprenants actifs chaque semaine.",
      en: "Designed and built solo: 250+ weekly active learners.",
    },
    context: { fr: "AeroJeune · depuis sept. 2026 · en production", en: "AeroJeune · since Sept. 2026 · in production" },
    appHref: "https://academy.aerojeune.fr/",
    cover: "/portfolio/shot-academy.webp",
    theme: "academy",
    Accent: FlightAccent,
    Page: ProjectAcademyPage,
  },
  {
    slug: "agent",
    title: "Agent proactif",
    titleEn: "Proactive agent",
    eyebrow: { fr: "Agent IA · un Claude Duet avant l'heure", en: "AI agent · a Claude Duet ahead of time" },
    pitch: {
      fr: "Mon assistant façon Jarvis, piloté par WhatsApp et hébergé sur mon propre serveur\u00a0: il tourne en continu, prépare le travail qu'on me demande et attend mon accord avant d'agir. Commencé quand Claude Duet était encore sur liste d'attente.",
      en: "My Jarvis-style assistant, driven from WhatsApp and hosted on my own server: it runs around the clock, prepares the work people ask of me and waits for my approval before acting. Started while Claude Duet was still on a waitlist.",
    },
    highlight: {
      fr: "Le modèle ne détient aucune clé capable d'agir\u00a0: tout effet passe par du code, après mon oui.",
      en: "The model holds no key that can act: every effect goes through code, after my yes.",
    },
    context: { fr: "Projet personnel · depuis nov. 2026 · en service", en: "Personal project · since Nov. 2026 · in service" },
    // Personal data behind everything: no link, no repository, no screenshot:
    // the cover is a generated illustration, not the product.
    privateNote: { fr: "Données personnelles, accès privé", en: "Personal data, private access" },
    theme: "agent",
    cover: "/portfolio/shot-agent.webp",
    Accent: AgentAccent,
    Page: ProjectAgentPage,
  },
  {
    slug: "get-to-the-root",
    title: "Get to the Root",
    eyebrow: { fr: "Bootcamp HEC Paris × L'Oréal · prototype", en: "HEC Paris × L'Oréal bootcamp · prototype" },
    pitch: {
      fr: "Un vérificateur d'affirmations sur la chute de cheveux\u00a0: on tague @gettotheroot sous un reel et l'on reçoit un verdict, le niveau de preuve et les sources. Prototype étudiant pour Vichy Dercos.",
      en: "A hair loss fact-checker: tag @gettotheroot under a reel and get a verdict, the evidence level and the sources. A student prototype for Vichy Dercos.",
    },
    highlight: {
      fr: "Le verdict vient d'une fiche sourcée, jamais du modèle\u00a0: 47 fiches, 160 sources publiées.",
      en: "The verdict comes from a sourced card, never from the model: 47 cards, 160 published sources.",
    },
    context: { fr: "HEC Paris × L'Oréal · déc. 2026 · équipe de 9", en: "HEC Paris × L'Oréal · Dec. 2026 · team of 9" },
    appHref: "https://gettotheroot.fr/",
    cover: "/portfolio/shot-gttr.webp",
    theme: "gttr",
    Accent: RootAccent,
    Page: ProjectGetToTheRootPage,
  },
  {
    slug: "dropwise",
    title: "DropWise",
    eyebrow: { fr: "Hackathon HEC Paris · 1er sur 18", en: "HEC Paris hackathon · 1st of 18" },
    pitch: {
      fr: "Photographie un objet que tu allais jeter : l'application dit s'il vaut mieux le vendre, le donner, le réparer ou le recycler, et où.",
      en: "Photograph something you were about to throw away: the app says whether to sell, donate, repair or recycle it, and where.",
    },
    highlight: {
      fr: "1er sur 18 à l'AI-ckathon HEC Paris, livré en 4 jours.",
      en: "1st of 18 at the HEC Paris AI-ckathon, shipped in 4 days.",
    },
    context: { fr: "HEC Paris · sept. 2026 · équipe de 6", en: "HEC Paris · Sept. 2026 · team of 6" },
    appHref: "https://dropwise.fr/",
    cover: "/portfolio/shot-dropwise.webp",
    theme: "dropwise",
    Accent: RoutingAccent,
    Page: ProjectDropwisePage,
  },
  {
    slug: "pavmap",
    title: "PavMap",
    eyebrow: { fr: "Concours Maillot Jaune des Étudiants · finaliste", en: "Maillot Jaune des Étudiants contest · finalist" },
    pitch: {
      fr: "La carte de l'état des routes départementales, mesurée par les vibrations que le compteur d'un cycliste enregistre pendant ses sorties.",
      en: "A map of the condition of France's secondary roads, measured from the vibrations a cyclist's bike computer records during rides.",
    },
    highlight: {
      fr: "Finaliste du concours d'A.S.O., avec un prototype qui va du compteur Garmin à la carte.",
      en: "Finalist of the A.S.O. contest, with a prototype that runs from the Garmin bike computer to the map.",
    },
    context: { fr: "HEC Paris · déc. 2026 · équipe de 5", en: "HEC Paris · Dec. 2026 · team of 5" },
    // The map is public and says itself that its rides are simulated. Private
    // repository; neither the team's names nor the full report are published.
    appHref: "https://pavmap.vercel.app/",
    cover: "/portfolio/shot-pavmap.webp",
    Accent: RoadAccent,
    Page: ProjectPavmapPage,
  },
  {
    slug: "mssd",
    title: "MSSD",
    eyebrow: { fr: "Recherche · sûreté de l'IA", en: "Research · AI safety" },
    pitch: {
      fr: "Une alarme pour les agents d'IA déployés\u00a0: elle prévient quand le monde ne ressemble plus à celui de leur entraînement.",
      en: "An alarm for deployed AI agents: it warns when the world no longer looks like the one they were trained in.",
    },
    highlight: {
      fr: "23\u00a0100 essais simulés, 0 à 2\u00a0% de fausses alarmes, et une idée de départ réfutée.",
      en: "23,100 simulated runs, 0 to 2% false alarms, and a founding idea proved wrong.",
    },
    context: { fr: "Imperial College London · févr. et mars 2026 · équipe de 3", en: "Imperial College London · Feb. and Mar. 2026 · team of 3" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-mssd.webp",
    Accent: DriftAccent,
    Page: ProjectMssdPage,
  },
  {
    slug: "april-bain",
    title: "48 heures chez APRIL",
    titleEn: "48 hours at APRIL",
    eyebrow: { fr: "Hackathon HEC IA × APRIL × Bain · 3e prix", en: "HEC IA × APRIL × Bain hackathon · 3rd prize" },
    pitch: {
      fr: "Un week-end au siège d'APRIL pour accélérer avec l'IA la tarification des bateaux de plaisance, de la rencontre de l'équipe à la démonstration devant le jury.",
      en: "A weekend at APRIL's headquarters, using AI to speed up the pricing of pleasure boats, from meeting the team to the demo in front of the jury.",
    },
    highlight: {
      fr: "3e prix, avec un prototype codé en un week-end et défendu en parlant de rentabilité.",
      en: "3rd prize, with a prototype coded in a weekend and defended in terms of profitability.",
    },
    context: { fr: "HEC Paris · nov. 2026 · équipe de 4", en: "HEC Paris · Nov. 2026 · team of 4" },
    // Confidentiality agreement with APRIL: the team's method, scores and two
    // cleaned slides, but no code, APRIL data or business figure.
    privateNote: { fr: "Données et code confidentiels", en: "Confidential data and code" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-april-bain.webp",
    Accent: SailAccent,
    Page: ProjectAprilPage,
  },
  {
    slug: "back-office",
    title: "Back-office AeroJeune",
    titleEn: "AeroJeune back office",
    eyebrow: { fr: "Automatisation · en production", en: "Automation · in production" },
    pitch: {
      fr: "Le système qui fait tourner les cours en direct\u00a0: inscriptions, contrats, paiements, présences et vidéos pour les absents, automatisés de bout en bout.",
      en: "The system that runs the live classes: enrolments, contracts, payments, attendance and recordings for absentees, automated end to end.",
    },
    highlight: {
      fr: "Inscriptions traitées 97\u00a0% plus vite. Une personne valide, le reste suit tout seul.",
      en: "Enrolments processed 97% faster. A person approves, the rest follows by itself.",
    },
    context: { fr: "AeroJeune · depuis déc. 2025 · en production", en: "AeroJeune · since Dec. 2025 · in production" },
    // Student records behind everything: no link, no repository, no screenshot:
    // the cover is a generated illustration, not the product.
    privateNote: { fr: "Données d'élèves, accès privé", en: "Student data, private access" },
    theme: "academy",
    cover: "/portfolio/shot-backoffice.webp",
    Accent: BackofficeAccent,
    Page: ProjectBackofficePage,
  },
  {
    slug: "mcp",
    title: "Connecteurs MCP",
    titleEn: "MCP connectors",
    eyebrow: { fr: "IA appliquée · MCP auto-hébergé", en: "Applied AI · self-hosted MCP" },
    pitch: {
      fr: "Cinq connecteurs auto-hébergés qui laissent Claude répondre à partir de mes vraies données : banque, entraînement, messages, consommation électrique et une mémoire partagée entre mes sessions.",
      en: "Five self-hosted connectors that let Claude answer from my real data: banking, training, messages, electricity use and a memory shared across my sessions.",
    },
    highlight: {
      fr: "43 outils en production. Aucun ne peut agir chez la banque, Garmin, WhatsApp ou Enedis : ils ne font que lire.",
      en: "43 tools in production. None can act on the bank, Garmin, WhatsApp or the electricity meter: they only read.",
    },
    context: { fr: "Projet personnel · nov. et déc. 2026 · en production", en: "Personal project · Nov. and Dec. 2026 · in production" },
    // Personal data behind every tool: no link, no repository, no screenshot:
    // the cover is a generated illustration, not the product.
    privateNote: { fr: "Données personnelles, accès privé", en: "Personal data, private access" },
    cover: "/portfolio/shot-mcp.webp",
    Accent: McpAccent,
    Page: ProjectMcpPage,
    subpages: [
      {
        slug: "memoire",
        title: { fr: "Mémoire unifiée", en: "Unified memory" },
        Page: ProjectMcpMemoryPage,
      },
    ],
  },
  {
    slug: "microrobot",
    title: "Pose d'un microrobot",
    titleEn: "Microrobot pose",
    eyebrow: { fr: "Recherche · vision par ordinateur", en: "Research · computer vision" },
    pitch: {
      fr: "Retrouver l'inclinaison et la profondeur d'un robot de quelques micromètres à partir d'une seule image de microscope.",
      en: "Recovering the tilt and depth of a robot a few micrometres wide from a single microscope image.",
    },
    highlight: {
      fr: "99,75\u00a0% de réussite, 74\u00a0% quand le test porte sur la fin des vidéos.",
      en: "99.75% accuracy, 74% when the test uses the end of the videos.",
    },
    context: { fr: "Imperial College London · automne 2025 · solo", en: "Imperial College London · autumn 2025 · solo" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-microrobot.webp",
    Accent: MicrorobotAccent,
    Page: ProjectMicrorobotPage,
  },
  {
    slug: "aeroprofile",
    title: "AeroProfile",
    eyebrow: { fr: "Aérodynamique · open source", en: "Aerodynamics · open source" },
    pitch: {
      fr: "Mesure la traînée aérodynamique d'un cycliste (CdA) à partir d'un simple fichier de sortie, sans soufflerie ni vélodrome.",
      en: "Measures a cyclist's aerodynamic drag (CdA) from an ordinary ride file, with no wind tunnel or velodrome.",
    },
    highlight: {
      fr: "Solveur bayésien vent et traînée, open source, 14 articles de méthode.",
      en: "Bayesian wind and drag solver, open source, 14 methodology articles.",
    },
    context: { fr: "Projet personnel · depuis avr. 2026 · en production", en: "Personal project · since Apr. 2026 · in production" },
    appHref: "https://app.aeroprofile.cc/",
    repoHref: "https://github.com/loic-123/aeroprofile",
    cover: "/portfolio/shot-aeroprofile.webp",
    Accent: WindAccent,
    Page: ProjectAeroprofilePage,
  },
  {
    slug: "cyclones",
    title: "Cyclones d'un océan à l'autre",
    titleEn: "Cyclones across oceans",
    eyebrow: { fr: "Recherche · climat", en: "Research · climate" },
    pitch: {
      fr: "Un modèle entraîné sur les cyclones du Pacifique Ouest peut-il servir dans le Pacifique Sud, où les données manquent\u00a0?",
      en: "Can a model trained on Western Pacific cyclones be used in the South Pacific, where data is scarce?",
    },
    highlight: {
      fr: "8 modèles comparés, dont mon FNO. En changeant d'océan, tous perdent de 13 à 24 points.",
      en: "8 models compared, my FNO among them. They all lose 13 to 24 points when they change ocean.",
    },
    context: { fr: "Imperial College London · mars 2026 · équipe de 3", en: "Imperial College London · Mar. 2026 · team of 3" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-cyclones.webp",
    Accent: CycloneAccent,
    Page: ProjectCyclonesPage,
  },
  {
    slug: "fluide",
    title: "Simuler un fluide par réseau de neurones",
    titleEn: "Simulating a fluid with a neural network",
    eyebrow: { fr: "Recherche · simulation physique", en: "Research · physical simulation" },
    pitch: {
      fr: "Prédire la suite d'un écoulement autour d'un cylindre sans lancer le simulateur, avec trois réseaux\u00a0: sur une grille, sur un maillage et avec des ondes.",
      en: "Predicting how a flow around a cylinder continues without running the simulator, with three networks: on a grid, on a mesh and with waves.",
    },
    highlight: {
      fr: "20 essais pour passer de 0,90 à 0,31\u00a0% d'erreur, et ce que ce score ne prouve pas.",
      en: "20 runs to go from a 0.90% to a 0.31% error, and what that score does not prove.",
    },
    context: { fr: "Imperial College London · janv. à mars 2026 · solo", en: "Imperial College London · Jan. to Mar. 2026 · solo" },
    // the cover is drawn from the simulation itself, mesh included.
    cover: "/portfolio/shot-fluide.webp",
    Accent: WindAccent,
    Page: ProjectFluidPage,
  },
  {
    slug: "hrv",
    title: "HRV Analysis",
    eyebrow: { fr: "Physiologie · traitement du signal", en: "Physiology · signal processing" },
    pitch: {
      fr: "Analyse la variabilité cardiaque du matin pour dire si le corps est prêt à s'entraîner, à partir d'un enregistrement Polar H10.",
      en: "Analyses morning heart-rate variability to tell whether the body is ready to train, from a Polar H10 recording.",
    },
    highlight: {
      fr: "Score quotidien validé sur 115 jours (AUC 0,91).",
      en: "Daily score validated over 115 days (AUC 0.91).",
    },
    context: { fr: "Projet personnel · depuis mai 2026 · en production", en: "Personal project · since May 2026 · in production" },
    appHref: "https://hrv.aeroprofile.cc/",
    cover: "/portfolio/shot-hrv.webp",
    theme: "hrv",
    Accent: HrvAccent,
    Page: ProjectHrvPage,
  },
  {
    slug: "force-max",
    title: "Force Max",
    eyebrow: { fr: "PWA hors-ligne · musculation", en: "Offline PWA · strength training" },
    pitch: {
      fr: "Le programme de musculation de mon coach, passé d'un classeur Excel à une application mobile utilisable sans réseau à la salle.",
      en: "My coach's strength programme, moved from an Excel workbook to a mobile app that works with no network at the gym.",
    },
    highlight: {
      fr: "841 633 valeurs comparées à l'Excel d'origine, 0 écart.",
      en: "841,633 values compared with the original Excel, 0 differences.",
    },
    context: { fr: "Projet personnel · oct. 2026 · en production", en: "Personal project · Oct. 2026 · in production" },
    privateNote: { fr: "Accès sur invitation", en: "Invitation only" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-force-max.webp",
    Accent: StrengthAccent,
    Page: ProjectForceMaxPage,
  },
  {
    slug: "nummus",
    title: "NUMMUS",
    eyebrow: { fr: "Product sprint · Imperial College", en: "Product sprint · Imperial College" },
    pitch: {
      fr: "Un outil pour aider les salariés britanniques à éviter le piège fiscal des 60 %. Sprint produit en équipe de 5 : hypothèses, tests, pivot, MVP.",
      en: "A tool to help UK employees avoid the 60% tax trap. A product sprint in a team of 5: assumptions, tests, pivot, MVP.",
    },
    highlight: {
      fr: "Hypothèse centrale réfutée sur 5 077 posts analysés ; 52 inscrits en liste d'attente.",
      en: "Core assumption rejected on 5,077 analysed posts; 52 waitlist sign-ups.",
    },
    context: { fr: "Imperial College London · févr. à avr. 2026 · équipe de 5", en: "Imperial College London · Feb. to Apr. 2026 · team of 5" },
    appHref: "https://venture-hackathon-imperial.vercel.app/",
    cover: "/portfolio/shot-nummus.webp",
    theme: "nummus",
    Accent: TaxAccent,
    Page: ProjectNummusPage,
  },
  {
    slug: "dashboard",
    title: "Intervals Dashboard",
    eyebrow: { fr: "Analyse d'entraînement · FIT", en: "Training analysis · FIT" },
    pitch: {
      fr: "Un tableau de bord d'entraînement cycliste qui exploite les données de pédalage que les plateformes grand public n'affichent pas.",
      en: "A cycling training dashboard that uses the pedalling data consumer platforms do not show.",
    },
    highlight: {
      fr: "Alerte d'asymétrie gauche/droite tour par tour.",
      en: "Lap-by-lap left/right asymmetry alerts.",
    },
    context: { fr: "Projet personnel · août 2026 · en production", en: "Personal project · Aug. 2026 · in production" },
    privateNote: { fr: "Application privée", en: "Private application" },
    // the cover is a generated illustration, not the product.
    cover: "/portfolio/shot-dashboard.webp",
    Accent: DashboardAccent,
    Page: ProjectDashboardPage,
  },
];

export function featuredBySlug(slug: string | null): FeaturedProject | undefined {
  return FEATURED.find((p) => p.slug === slug);
}

/** The sub-page of a project that answers to this address segment. */
export function subPageOf(project: FeaturedProject | undefined, segment: string | undefined): SubPage | undefined {
  if (!segment) return undefined;
  return project?.subpages?.find((s) => s.slug === segment || subSegment(s.slug, "en") === segment);
}

/** A project's title in the displayed language. */
export const projectTitle = (p: FeaturedProject, fr: boolean) => (fr ? p.title : (p.titleEn ?? p.title));

// ───────────────────────────────────────────────────────────────────────────

export type OtherCategory = "ai" | "automation" | "marketing" | "research";

export const CATEGORY_LABEL: Record<OtherCategory, L> = {
  ai: { fr: "IA & produit", en: "AI & product" },
  automation: { fr: "Automatisation", en: "Automation" },
  marketing: { fr: "Marketing", en: "Marketing" },
  research: { fr: "Recherche & ML", en: "Research & ML" },
};

/** A smaller project: a name, where it comes from and one sentence. Kept
 *  deliberately light so the list can be scanned in a few seconds. */
export interface OtherProject {
  title: string;
  /** English title, when the French one is not a product name. */
  titleEn?: string;
  category: OtherCategory;
  context: L;
  summary: L;
  links?: { label: L; href: string; repo?: boolean }[];
}

const OPEN: L = { fr: "Ouvrir", en: "Open" };
const CODE: L = { fr: "Code source", en: "Source code" };

export const OTHER: OtherProject[] = [
  {
    title: "Lokii",
    category: "ai",
    context: { fr: "Projet personnel · 2026", en: "Personal project · 2026" },
    summary: {
      fr: "Une plateforme pour mener sa recherche d'appartement : annonces centralisées, vrais temps de trajet, analyse de chaque bien par IA, dossier locataire.",
      en: "A platform to run an apartment search: listings in one place, real commute times, AI analysis of each place, tenant file.",
    },
    // The Vercel address keeps working whether or not the custom domain is renewed.
    links: [{ label: OPEN, href: "https://dossier-appart.vercel.app/" }],
  },
  {
    title: "Facile",
    category: "ai",
    context: { fr: "HEC Paris · 2026", en: "HEC Paris · 2026" },
    summary: {
      fr: "Un assistant IA qui guide pas à pas des personnes de plus de 70 ans sur leur téléphone. Prototype pour une expérience de recherche.",
      en: "An AI assistant that guides people over 70 step by step on their phone. A prototype for a research experiment.",
    },
  },
  {
    title: "Odyssey 3.14",
    category: "ai",
    context: { fr: "HEC Paris · 2026", en: "HEC Paris · 2026" },
    summary: {
      fr: "Une application pédagogique où un jury de personas IA challenge le business model proposé par l'étudiant.",
      en: "A teaching app where a board of AI personas challenges the business model the student proposes.",
    },
  },
  {
    title: "Climat France",
    category: "ai",
    context: { fr: "Projet personnel · 2026", en: "Personal project · 2026" },
    summary: {
      fr: "Une carte interactive du climat français pour choisir où vivre, à partir des données ouvertes de Météo-France.",
      en: "An interactive map of the French climate to help choose where to live, built on Météo-France open data.",
    },
    links: [{ label: OPEN, href: "https://carte-climat-france.vercel.app/" }],
  },
  {
    title: "CourseNotes AI",
    category: "ai",
    context: { fr: "Projet personnel · 2026", en: "Personal project · 2026" },
    summary: {
      fr: "On dépose un cours et on obtient des notes détaillées, un quiz et une fiche de révision.",
      en: "Upload a lecture and get detailed notes, a quiz and a study sheet.",
    },
    links: [
      { label: OPEN, href: "https://course-note-ai.vercel.app/" },
      { label: CODE, href: "https://github.com/loic-123/courseNoteAI", repo: true },
    ],
  },
  {
    title: "Correction automatique d'annales",
    category: "automation",
    context: { fr: "AeroJeune · 2026", en: "AeroJeune · 2026" },
    summary: {
      fr: "Un pipeline qui transforme le PDF d'un examen du BIA en corrigé complet, avec relecture humaine.",
      en: "A pipeline that turns a BIA exam PDF into a full answer key, with human review.",
    },
  },
  {
    title: "Un seuil d'alerte en livres sterling",
    titleEn: "An alert threshold in pounds",
    category: "research",
    context: { fr: "Imperial College London · 2025", en: "Imperial College London · 2025" },
    summary: {
      fr: "Choisir les capteurs d'un moniteur de pollution et son seuil d'alerte d'après le coût des erreurs, car une alerte manquée coûte cinq fois plus qu'une fausse alarme.",
      en: "Choosing a pollution monitor's sensors and alert threshold from the cost of errors, since a missed alert costs five times more than a false alarm.",
    },
  },
  {
    title: "Un chatbot qui avoue ses limites",
    titleEn: "A chatbot that admits its limits",
    category: "marketing",
    context: { fr: "HEC Paris · 2026 · équipe de 6", en: "HEC Paris · 2026 · team of 6" },
    summary: {
      fr: "Une expérience préenregistrée sur un service client fictif. Les 12 participants ont moins bien noté le bot honnête, là où les répondants simulés par IA l'ont mieux noté. L'échantillon est petit, mais l'écart invite à la prudence.",
      en: "A pre-registered experiment on a fictional customer service. The 12 participants rated the honest bot lower, while AI-simulated respondents rated it higher. The sample is small, but the gap calls for caution.",
    },
  },
  {
    title: "VYTA3",
    category: "marketing",
    context: { fr: "HEC Paris × Danone · 2026 · projet étudiant", en: "HEC Paris × Danone · 2026 · student project" },
    summary: {
      fr: "Un concept de bouchées de yaourt lyophilisé, de l'idée au test auprès de 41 personnes. J'y ai travaillé le prix, les formats et les visuels, créés par IA.",
      en: "A concept for freeze-dried yogurt bites, from the idea to a test with 41 people. I worked on the price, the pack sizes and the visuals, made with AI.",
    },
  },
];
