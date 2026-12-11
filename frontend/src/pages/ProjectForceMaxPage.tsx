import {
  CheckCheck,
  ClipboardList,
  Database,
  Dices,
  FileSpreadsheet,
  GitCompareArrows,
  PenLine,
  Rocket,
  Scale,
  Share2,
  ShieldCheck,
  Smartphone,
  Timer,
  Users,
  WifiOff,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { Sheet, StepLine, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { StrengthAccent } from "../components/portfolio/accents";

interface Props {
  onBack: () => void;
}

/** The starting point: two findings about the workbook, two constraints. */
function problemTiles(fr: boolean): Tile[] {
  const finding = { chipTone: "muted" as const };
  const constraint = { chipTone: "accent" as const };
  return fr
    ? [
        {
          icon: FileSpreadsheet,
          title: "Le classeur est bon",
          text: "Il prescrit chaque séance et ajuste la suivante selon ce qui a été réalisé.",
          chip: "constat",
          ...finding,
        },
        {
          icon: Smartphone,
          title: "Mais pénible à la salle",
          text: "Sur un téléphone, entre deux séries, souvent sans réseau.",
          chip: "constat",
          ...finding,
        },
        {
          icon: Zap,
          title: "Une saisie quasi instantanée",
          text: "Charge, répétitions et effort perçu, en quelques gestes.",
          chip: "contrainte",
          ...constraint,
        },
        {
          icon: Scale,
          title: "La logique du coach, inchangée",
          text: "Une consigne différente de son classeur, même d'un demi-kilo, et l'application perdrait sa confiance.",
          chip: "contrainte",
          ...constraint,
        },
      ]
    : [
        {
          icon: FileSpreadsheet,
          title: "The workbook is good",
          text: "It prescribes each session and adjusts the next one based on what was actually done.",
          chip: "finding",
          ...finding,
        },
        {
          icon: Smartphone,
          title: "But painful at the gym",
          text: "On a phone, between two sets, often with no network.",
          chip: "finding",
          ...finding,
        },
        {
          icon: Zap,
          title: "Nearly instant logging",
          text: "Load, reps and perceived effort, in a few taps.",
          chip: "constraint",
          ...constraint,
        },
        {
          icon: Scale,
          title: "The coach's logic, unchanged",
          text: "A different target from his workbook, even by half a kilo, and the app would lose his trust.",
          chip: "constraint",
          ...constraint,
        },
      ];
}

/** What the app does, one tile per job. */
function featureTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: ClipboardList,
          title: "Affiche la séance du jour",
          text: "Exercices dans l'ordre, séries, répétitions cibles, charges d'échauffement et de travail.",
        },
        {
          icon: Timer,
          title: "Minute la récupération",
          text: "Un minuteur pour les temps de récupération, et une animation de chaque mouvement.",
        },
        {
          icon: PenLine,
          title: "Enregistre et calcule la suite",
          text: "Charge, répétitions et effort perçu (RPE) en quelques gestes. La consigne de la séance suivante se calcule aussitôt.",
        },
        {
          icon: WifiOff,
          title: "Fonctionne sans réseau",
          text: "La séance se fait hors-ligne et se synchronise au retour.",
        },
        {
          icon: Users,
          title: "Donne son espace au coach",
          text: "Il invite ses athlètes, règle leurs paramètres et répond sous leurs séances.",
        },
        {
          icon: Share2,
          title: "Envoie la séance vers intervals.icu et Strava",
          text: "Au choix, pour chaque séance. Sur intervals.icu, elle fusionne avec l'activité enregistrée par la montre.",
        },
      ]
    : [
        {
          icon: ClipboardList,
          title: "Shows today's session",
          text: "Exercises in order, sets, target reps, warm-up and working loads.",
        },
        {
          icon: Timer,
          title: "Times the rest",
          text: "A timer for rest times, and an animation of each movement.",
        },
        {
          icon: PenLine,
          title: "Logs and computes what comes next",
          text: "Load, reps and perceived effort (RPE) in a few taps. The next session's target is computed right away.",
        },
        {
          icon: WifiOff,
          title: "Works with no network",
          text: "The session runs offline and syncs when the connection returns.",
        },
        {
          icon: Users,
          title: "Gives the coach his own space",
          text: "He invites athletes, tunes their parameters and replies under their sessions.",
        },
        {
          icon: Share2,
          title: "Sends the session to intervals.icu and Strava",
          text: "Optional, for each session. On intervals.icu, it merges with the activity recorded by the watch.",
        },
      ];
}

// ── Where a rule comes from ────────────────────────────────────────────────

const RULE = {
  fr: {
    workbook: { title: "Le classeur du coach", note: "Documenté formule par formule." },
    app: { title: "Force Max", note: "Ses règles de calcul." },
    log: { title: "28 décisions écrites", note: "Chacune avec sa raison." },
    rule: "toute règle de calcul",
    deviation: "tout écart volontaire",
    caption:
      "Ce journal, plus que le code, permet de reprendre le produit des mois plus tard sans redécouvrir pourquoi les choses sont ainsi.",
  },
  en: {
    workbook: { title: "The coach's workbook", note: "Documented formula by formula." },
    app: { title: "Force Max", note: "Its calculation rules." },
    log: { title: "28 written decisions", note: "Each with its reason." },
    rule: "every calculation rule",
    deviation: "every deliberate deviation",
    caption:
      "That log, more than the code, is what makes it possible to pick the product up months later without rediscovering why things are the way they are.",
  },
};

const SMALL_LABEL = "py-1.5 text-center text-[13px] text-muted-strong lg:hidden";

/** The workbook feeds the rules; a deviation only enters through the log. */
function WorkbookRule({ fr }: { fr: boolean }) {
  const c = RULE[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <div className="mx-auto grid max-w-[1100px] lg:grid-cols-[1fr_180px_1fr_180px_1fr] lg:items-stretch">
        <Block title={c.workbook.title} note={c.workbook.note} />
        <HArrow label={c.rule} className="self-center px-3 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <p className={SMALL_LABEL}>{c.rule}</p>
        <Block tone="claude" title={c.app.title} note={c.app.note} className="py-5" />
        <HArrow back label={c.deviation} className="self-center px-3 max-lg:hidden" />
        <p className={SMALL_LABEL}>{c.deviation}</p>
        <VArrow back className="h-9 lg:hidden" />
        <Block title={c.log.title} note={c.log.note} />
      </div>
    </Sheet>
  );
}

// ── The proof against the Excel ────────────────────────────────────────────

const PROOF = {
  fr: {
    steps: [
      { title: "Générer des scénarios", text: "300 scénarios d'entraînement, 12 009 séances." },
      { title: "Faire recalculer le vrai classeur", text: "Dans LibreOffice, sans interface." },
      { title: "Comparer chaque valeur", text: "841 633 valeurs, face à celles du moteur." },
      { title: "0 écart", text: "Au dernier rapport. Le harnais est relancé à chaque modification du moteur." },
    ],
    module: "Un seul module, importé des deux côtés",
    app: { title: "L'application", note: "Dans le navigateur, même sans réseau." },
    engine: { title: "Le moteur de règles", note: "TypeScript pur, sans dépendance. Couvert à 100 % par les tests." },
    server: { title: "Le serveur", note: "L'API Hono, sur SQLite." },
    imported: "importé par",
    caption:
      "Le harnais vérifie aussi que toutes les consignes, alertes et phases possibles ont été rencontrées au moins une fois.",
  },
  en: {
    steps: [
      { title: "Generate scenarios", text: "300 training scenarios, 12,009 sessions." },
      { title: "Have the real workbook recompute them", text: "In headless LibreOffice." },
      { title: "Compare every value", text: "841,633 values, against the engine's." },
      { title: "0 differences", text: "In the latest report. The harness is re-run on every change to the engine." },
    ],
    module: "One module, imported on both sides",
    app: { title: "The app", note: "In the browser, even with no network." },
    engine: { title: "The rules engine", note: "Pure TypeScript, no dependencies. Covered 100% by tests." },
    server: { title: "The server", note: "The Hono API, on SQLite." },
    imported: "imported by",
    caption: "The harness also checks that every possible instruction, alert and phase was met at least once.",
  },
};

const PROOF_ICON: LucideIcon[] = [Dices, FileSpreadsheet, GitCompareArrows, CheckCheck];

/** The concordance harness, step by step, then the one module it proves. */
function ConcordanceProof({ fr }: { fr: boolean }) {
  const c = PROOF[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <StepLine
        steps={c.steps.map((s, i) => ({
          icon: PROOF_ICON[i],
          title: s.title,
          text: s.text,
          tone: i === c.steps.length - 1 ? ("accent" as const) : ("primary" as const),
        }))}
      />
      <Zone label={c.module} className="mt-9 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
        <div className="grid lg:grid-cols-[1fr_130px_1fr_130px_1fr] lg:items-stretch">
          <Block title={c.app.title} note={c.app.note} />
          <HArrow back label={c.imported} className="self-center px-2 max-lg:hidden" />
          <VArrow back className="h-9 lg:hidden" />
          <Block tone="claude" title={c.engine.title} note={c.engine.note} />
          <HArrow label={c.imported} className="self-center px-2 max-lg:hidden" />
          <VArrow className="h-9 lg:hidden" />
          <Block title={c.server.title} note={c.server.note} />
        </div>
      </Zone>
    </Sheet>
  );
}

/**
 * Dedicated project page for Force Max (/projets/force-max).
 * An offline-first PWA that replaces a coach's Excel strength programme.
 * Accounts are invitation-only and the repo is private, so there is no
 * public link: the page shows an access note instead of a CTA.
 */
export function ProjectForceMaxPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Accès sur invitation" : "Invitation only"}
      visual={<StrengthAccent />}
      eyebrow={fr ? "Projet · PWA hors-ligne" : "Project · offline-first PWA"}
      title="Force Max"
      tags={["TypeScript", "React 19", "Hono", "SQLite (Drizzle)", "PWA", "IndexedDB", "Vitest", "Docker"]}
      tagline={
        fr
          ? "Une application mobile, utilisable sans réseau, qui remplace le classeur Excel d'un programme de musculation et calcule la consigne suivante exactement comme lui."
          : "A mobile app, usable with no network, that replaces the Excel workbook of a strength programme and computes the next target exactly like the workbook."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Cadrage produit et développement, en solo" },
              { label: "Période", value: "Octobre et novembre 2026" },
              { label: "Utilisateurs", value: "Des athlètes et leur coach" },
              { label: "État", value: "En production" },
            ]
          : [
              { label: "Role", value: "Product scoping and development, solo" },
              { label: "Period", value: "October and November 2026" },
              { label: "Users", value: "Athletes and their coach" },
              { label: "Status", value: "In production" },
            ]
      }
      stats={
        fr
          ? [
              { value: "841 633", label: "valeurs comparées à l'Excel d'origine" },
              { value: "0", label: "écart avec le classeur" },
              { value: "100 %", label: "du moteur de règles couvert par les tests" },
              { value: "28", label: "décisions écrites, chacune avec sa raison" },
            ]
          : [
              { value: "841,633", label: "values compared with the original Excel" },
              { value: "0", label: "differences with the workbook" },
              { value: "100%", label: "of the rules engine covered by tests" },
              { value: "28", label: "written decisions, each with its reason" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Un bon classeur, pénible à utiliser à la salle",
                lead: "Mon coach m'a transmis son programme de musculation dans un classeur Excel. Deux constats, deux contraintes.",
                figure: <TileGrid tiles={problemTiles(true)} columns={4} />,
              },
              {
                title: "Ce que fait Force Max",
                lead: "À la salle, elle dit quoi faire et enregistre la séance en quelques gestes, même sans réseau. Le coach a son propre espace.",
                figure: <TileGrid tiles={featureTiles(true)} />,
              },
              {
                title: "Le classeur fait foi",
                lead: "Toute règle de calcul vient du classeur. S'en écarter demande une décision écrite, avec sa raison.",
                figure: <WorkbookRule fr />,
              },
            ]
          : [
              {
                title: "A good workbook, painful to use at the gym",
                lead: "My coach handed me his strength programme as an Excel workbook. Two findings, two constraints.",
                figure: <TileGrid tiles={problemTiles(false)} columns={4} />,
              },
              {
                title: "What Force Max does",
                lead: "At the gym, it says what to do and logs the session in a few taps, even with no network. The coach has his own space.",
                figure: <TileGrid tiles={featureTiles(false)} />,
              },
              {
                title: "The workbook is the source of truth",
                lead: "Every calculation rule comes from the workbook. Deviating from it takes a written decision, with its reason.",
                figure: <WorkbookRule fr={false} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "La preuve que l'application calcule comme le classeur, puis trois choix techniques."
          : "The proof that the app computes like the workbook, then three technical choices."
      }
      technical={
        fr
          ? [
              {
                title: "Un seul moteur de règles, prouvé contre l'Excel",
                lead: "Les règles vivent dans un unique module, importé par l'application et par le serveur. Un harnais de concordance prouve qu'il reproduit le classeur.",
                figure: <ConcordanceProof fr />,
              },
            ]
          : [
              {
                title: "A single rules engine, proven against the Excel",
                lead: "The rules live in one module, imported by both the app and the server. A concordance harness proves it reproduces the workbook.",
                figure: <ConcordanceProof fr={false} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Database,
                title: "Hors-ligne d'abord",
                points: [
                  "La saisie est écrite localement dans IndexedDB, puis placée dans une file d'envoi.",
                  "Synchronisation par opérations idempotentes : rejouer deux fois le même envoi ne crée pas de doublon.",
                  "Le moteur tourne aussi dans le navigateur : la consigne suivante s'affiche sans attendre le serveur.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Une petite application exploitée sérieusement",
                points: [
                  "API Hono sur SQLite, contrats partagés et validés entre l'API et l'interface.",
                  "Mots de passe hachés avec argon2id.",
                  "Jetons Strava chiffrés en base.",
                ],
              },
              {
                icon: Rocket,
                title: "Intégration continue et déploiement",
                points: [
                  "L'intégration continue rejoue exactement les commandes disponibles en local : lint, types, tests, build et concordance.",
                  "Déploiement par image Docker, derrière Traefik.",
                  "Retour arrière automatique si le contrôle de santé échoue.",
                ],
              },
            ]
          : [
              {
                icon: Database,
                title: "Offline first",
                points: [
                  "Entries are written locally to IndexedDB, then placed in a send queue.",
                  "Sync through idempotent operations: replaying the same send twice does not create a duplicate.",
                  "The engine also runs in the browser: the next target appears without waiting for the server.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "A small app, run seriously",
                points: [
                  "A Hono API on SQLite, with shared and validated contracts between the API and the interface.",
                  "Passwords hashed with argon2id.",
                  "Strava tokens encrypted at rest.",
                ],
              },
              {
                icon: Rocket,
                title: "Continuous integration and deployment",
                points: [
                  "Continuous integration replays exactly the commands available locally: lint, types, tests, build and concordance.",
                  "Deployment is a Docker image, behind Traefik.",
                  "Automatic rollback if the health check fails.",
                ],
              },
            ]
      }
    />
  );
}
