import {
  CalendarClock,
  Compass,
  FlaskConical,
  GitCompareArrows,
  Languages,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  MessagesSquare,
  MousePointerClick,
  Plus,
  Receipt,
  Signpost,
  SlidersHorizontal,
  Smartphone,
  TestTube,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { Sheet, StepLine, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { TaxAccent } from "../components/portfolio/accents";

interface Props {
  onBack: () => void;
}

// ── The 60% trap ───────────────────────────────────────────────────────────

const TRAP = {
  fr: {
    axis: "Revenu",
    from: "100 000 £",
    to: "125 140 £",
    rate: "60 %",
    rateNote: "taux marginal effectif",
    why: "L'abattement personnel disparaît progressivement.",
    also: "S'y ajoutent",
    others: ["La reprise des allocations familiales", "Le remboursement des prêts étudiants", "Les plafonds de cotisation retraite"],
    caption: "Autant de seuils qui se cumulent et que la plupart des concernés ne voient pas venir.",
  },
  en: {
    axis: "Income",
    from: "£100,000",
    to: "£125,140",
    rate: "60%",
    rateNote: "effective marginal rate",
    why: "The personal allowance tapers away.",
    also: "On top come",
    others: ["The Child Benefit clawback", "Student loan repayments", "Pension allowance limits"],
    caption: "Thresholds that compound and that most of the people affected do not see coming.",
  },
};

const BAND = "grid grid-cols-[1fr_4fr_1fr] gap-1.5 sm:grid-cols-[2fr_3fr_2fr]";

/** The band of income where the effective marginal rate reaches 60%. */
function TaxTrap({ fr }: { fr: boolean }) {
  const c = TRAP[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <div className="mx-auto max-w-[980px]">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{c.axis}</p>
        <div className={`mt-3 ${BAND}`}>
          <div aria-hidden className="rounded-l-xl border border-border-strong/70 bg-panel" />
          <div className="rounded-md border border-primary/60 bg-primary/10 px-3 py-5 text-center">
            <p className="font-display text-4xl tracking-tight text-primary md:text-5xl">{c.rate}</p>
            <p className="mt-1 text-[13px] leading-snug text-muted-strong">{c.rateNote}</p>
          </div>
          <div aria-hidden className="rounded-r-xl border border-border-strong/70 bg-panel" />
        </div>
        <div className={`mt-2 ${BAND}`}>
          <span />
          <p className="flex justify-between font-mono text-[11px] text-muted-strong sm:text-xs">
            <span>{c.from}</span>
            <span>{c.to}</span>
          </p>
          <span />
        </div>
        <p className="mt-4 text-center text-[15px] font-medium leading-snug text-text">{c.why}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-strong/50 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{c.also}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {c.others.map((o) => (
              <li key={o} className="flex items-center gap-2 text-sm text-muted-strong">
                <Plus size={14} strokeWidth={2.5} aria-hidden className="shrink-0 text-primary" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Sheet>
  );
}

/** Why a tool: the usual help comes late, and the idea we started from. */
function ideaTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Receipt,
          title: "Un comptable coûte cher",
          text: "Et il intervient après coup.",
        },
        {
          icon: Lightbulb,
          title: "L'idée de départ",
          text: "Un outil qui montre ces seuils à l'avance et permet de simuler une décision (prime, versement retraite, salary sacrifice) avant de la prendre.",
        },
      ]
    : [
        {
          icon: Receipt,
          title: "An accountant is expensive",
          text: "And works after the fact.",
        },
        {
          icon: Lightbulb,
          title: "The starting idea",
          text: "A tool that shows these thresholds ahead of time and lets you simulate a decision (bonus, pension contribution, salary sacrifice) before making it.",
        },
      ];
}

// ── The sprint, and the test that rejected the core assumption ─────────────

const SPRINT = {
  fr: {
    steps: [
      { title: "Sept hypothèses critiques", text: "Listées d'abord, avec trois expériences pour les attaquer." },
      {
        title: "L'hypothèse centrale est réfutée",
        text: "« La fiscalité est la première source de stress financier de cette population. »",
      },
      { title: "Le pivot", text: "La fiscalité reste le point d'entrée, mais le produit devient une vue d'ensemble des finances." },
      {
        title: "Sept entretiens",
        text: "Menés selon la méthode du Mom Test. Fonctionnalité la plus attendue : le simulateur de scénarios.",
      },
      { title: "Une page d'accueil de test", text: "52 inscriptions, sans acquisition payante." },
    ],
    test: "Le test de l'hypothèse centrale",
    posts: { title: "5 077 posts", note: "Collectés sur deux communautés Reddit." },
    classified: "classés de deux façons",
    keywords: { title: "Mots-clés : 28,7 %", note: "Transparent mais rigide." },
    model: { title: "Modèle de langage : 29,0 %", note: "Plus nuancé." },
    threshold: "face au seuil de 50 %",
    verdict: { title: "Hypothèse réfutée", note: "Loin du seuil que nous nous étions fixé." },
    caption:
      "Les pourcentages donnent la part des posts dont la fiscalité est la préoccupation principale, sur la communauté la plus ciblée (2 095 posts).",
  },
  en: {
    steps: [
      { title: "Seven critical assumptions", text: "Listed first, with three experiments set up against them." },
      {
        title: "The core assumption is rejected",
        text: "\"Tax is this population's first source of financial stress.\"",
      },
      { title: "The pivot", text: "Tax remains the entry point, but the product becomes a holistic view of one's finances." },
      {
        title: "Seven interviews",
        text: "Run with the Mom Test method. Most wanted feature: the scenario simulator.",
      },
      { title: "A test landing page", text: "52 sign-ups, with zero paid acquisition." },
    ],
    test: "The test of the core assumption",
    posts: { title: "5,077 posts", note: "Collected from two Reddit communities." },
    classified: "classified two ways",
    keywords: { title: "Keywords: 28.7%", note: "Transparent but rigid." },
    model: { title: "Language model: 29.0%", note: "More nuanced." },
    threshold: "against the 50% threshold",
    verdict: { title: "Assumption rejected", note: "Far from the threshold we had set ourselves." },
    caption:
      "The percentages give the share of posts where tax is the primary concern, on the most targeted community (2,095 posts).",
  },
};

const SPRINT_ICON: LucideIcon[] = [ListChecks, FlaskConical, Signpost, MessagesSquare, MousePointerClick];
const SMALL_LABEL = "py-1.5 text-center text-[13px] text-muted-strong lg:hidden";

/** The five beats of the sprint, then the data test behind the second one. */
function SprintPath({ fr }: { fr: boolean }) {
  const c = SPRINT[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <StepLine
        steps={c.steps.map((s, i) => ({
          icon: SPRINT_ICON[i],
          title: s.title,
          text: s.text,
        }))}
      />
      <Zone label={c.test} className="mt-9 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
        <div className="grid lg:grid-cols-[1fr_170px_1fr_170px_1fr] lg:items-center">
          <Block title={c.posts.title} note={c.posts.note} />
          <HArrow label={c.classified} className="px-3 max-lg:hidden" />
          <VArrow className="h-9 lg:hidden" />
          <p className={SMALL_LABEL}>{c.classified}</p>
          <div className="grid gap-2.5">
            <Block title={c.keywords.title} note={c.keywords.note} />
            <Block title={c.model.title} note={c.model.note} />
          </div>
          <HArrow label={c.threshold} className="px-3 max-lg:hidden" />
          <VArrow className="h-9 lg:hidden" />
          <p className={SMALL_LABEL}>{c.threshold}</p>
          <Block tone="claude" title={c.verdict.title} note={c.verdict.note} className="py-5" />
        </div>
      </Zone>
    </Sheet>
  );
}

/** The four building blocks of the product. */
function productTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Languages,
          title: "Traducteur de politique fiscale",
          text: "Taux effectifs personnalisés et seuils franchis.",
        },
        {
          icon: SlidersHorizontal,
          title: "Simulateur de scénarios",
          text: "Simuler une décision avant de la prendre.",
        },
        {
          icon: CalendarClock,
          title: "Calendrier",
          text: "Les échéances et les zones à risque.",
        },
        {
          icon: LayoutDashboard,
          title: "Vue d'ensemble",
          text: "Revenus, retraite, abattements et prestations réunis.",
        },
      ]
    : [
        {
          icon: Languages,
          title: "Policy translator",
          text: "Personalised effective rates and thresholds crossed.",
        },
        {
          icon: SlidersHorizontal,
          title: "Scenario simulator",
          text: "Simulate a decision before making it.",
        },
        {
          icon: CalendarClock,
          title: "Calendar",
          text: "Deadlines and danger zones.",
        },
        {
          icon: LayoutDashboard,
          title: "Holistic view",
          text: "Income, pension, allowances and benefits brought together.",
        },
      ];
}

/**
 * Dedicated project page for NUMMUS (/projets/nummus).
 * A product sprint at Imperial College London (AI Ventures), team of five.
 * Shown for the product-discovery work: assumptions, a data-driven test that
 * rejected the core one, the pivot, then the MVP. Repo is private; the MVP
 * landing is public on Vercel.
 */
export function ProjectNummusPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir le MVP" : "Open the MVP"}
      appUrl="https://venture-hackathon-imperial.vercel.app/"
      visual={<TaxAccent />}
      eyebrow={fr ? "Projet · product sprint, Imperial College London" : "Project · product sprint, Imperial College London"}
      title="NUMMUS"
      tags={["React", "TypeScript", "Vite", "Python", "Claude (NLP)", "Product discovery", "Mom Test"]}
      tagline={
        fr
          ? "Une plateforme d'intelligence fiscale pour les salariés britanniques qui gagnent entre 80 000 et 125 000 £, piégés par un taux marginal effectif de 60 %."
          : "A tax-intelligence platform for UK professionals earning £80k to £125k, caught in a 60% effective marginal rate."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "MVP et analyses de validation, en équipe de 5" },
              { label: "Période", value: "Février à avril 2026" },
              { label: "Contexte", value: "AI Ventures Product Sprint, Imperial College London" },
            ]
          : [
              { label: "Role", value: "MVP and validation analyses, in a team of 5" },
              { label: "Period", value: "February to April 2026" },
              { label: "Context", value: "AI Ventures Product Sprint, Imperial College London" },
            ]
      }
      stats={
        fr
          ? [
              { value: "5 077", label: "posts Reddit collectés et classés de deux façons" },
              {
                value: "29,0 %",
                label: "des posts où la fiscalité est la préoccupation principale. Seuil fixé\u00a0: 50\u00a0%",
              },
              { value: "7", label: "entretiens menés selon la méthode du Mom Test" },
              { value: "52", label: "inscrits en liste d'attente, sans acquisition payante" },
            ]
          : [
              { value: "5,077", label: "Reddit posts collected and classified two ways" },
              {
                value: "29.0%",
                label: "of posts with tax as the primary concern. Threshold set: 50%",
              },
              { value: "7", label: "interviews run with the Mom Test method" },
              { value: "52", label: "waitlist sign-ups, zero paid acquisition" },
            ]
      }
      shotsHeading={fr ? "Aperçu du MVP" : "MVP preview"}
      shots={[
        {
          src: "/portfolio/shot-nummus.webp",
          alt: fr
            ? "Page d'accueil du MVP NUMMUS : « Stop Losing Money to the 60% Tax Trap »"
            : "NUMMUS MVP landing page: \"Stop Losing Money to the 60% Tax Trap\"",
          width: 1264,
          height: 790,
          caption: fr
            ? "La page d'accueil utilisée pour le test de marché. Les chiffres affichés dans l'encart sont des données de démonstration."
            : "The landing page used for the market test. The figures shown in the panel are demonstration data.",
        },
      ]}
      overview={
        fr
          ? [
              {
                title: "Le piège fiscal des 60 %",
                lead: "Au Royaume-Uni, l'abattement personnel disparaît progressivement entre 100 000 et 125 140 £ de revenu : le taux marginal effectif y atteint 60 %.",
                figure: (
                  <div className="space-y-3 md:space-y-4">
                    <TaxTrap fr />
                    <TileGrid tiles={ideaTiles(true)} columns={2} />
                  </div>
                ),
              },
              {
                title: "Tester avant de construire",
                lead: "Sept hypothèses critiques, trois expériences. La plus instructive a réfuté l'hypothèse centrale, d'où le pivot.",
                figure: <SprintPath fr />,
              },
              {
                title: "Le produit, en quatre briques",
                lead: "De la traduction de la politique fiscale à la vue d'ensemble des finances.",
                figure: <TileGrid tiles={productTiles(true)} columns={4} />,
              },
            ]
          : [
              {
                title: "The 60% tax trap",
                lead: "In the UK, the personal allowance tapers away between £100,000 and £125,140 of income: the effective marginal rate reaches 60% there.",
                figure: (
                  <div className="space-y-3 md:space-y-4">
                    <TaxTrap fr={false} />
                    <TileGrid tiles={ideaTiles(false)} columns={2} />
                  </div>
                ),
              },
              {
                title: "Test before building",
                lead: "Seven critical assumptions, three experiments. The most instructive one rejected the core assumption, hence the pivot.",
                figure: <SprintPath fr={false} />,
              },
              {
                title: "The product, in four building blocks",
                lead: "From translating tax policy to a holistic view of one's finances.",
                figure: <TileGrid tiles={productTiles(false)} columns={4} />,
              },
            ]
      }
      technicalLead={
        fr ? "Ce que vaut la preuve, et de quoi le MVP est fait." : "What the evidence is worth, and what the MVP is made of."
      }
      hood={
        fr
          ? [
              {
                icon: GitCompareArrows,
                title: "Deux classifieurs pour une même question",
                points: [
                  "Deux méthodes indépendantes servent de garde-fou.",
                  "Si mots-clés et modèle de langage divergent fortement, le résultat dépend de l'outil et ne prouve rien.",
                  "Ici, ils convergent à 0,3 point près : la conclusion est robuste au choix de la méthode.",
                ],
              },
              {
                icon: Compass,
                title: "Une preuve directionnelle, et le rapport le dit",
                points: [
                  "Un échantillon Reddit est auto-sélectionné.",
                  "Il est plus engagé financièrement que la moyenne.",
                  "C'est pourquoi il a été croisé avec des entretiens plutôt que lu seul.",
                ],
              },
              {
                icon: Smartphone,
                title: "Un MVP pour apprendre, pas pour impressionner",
                points: [
                  "Une application React et TypeScript (Vite, Tailwind, Framer Motion).",
                  "Tableau de bord, optimiseur fiscal, calendrier des échéances et panneau de discussion.",
                  "Empaquetée dans une coquille iOS avec Capacitor.",
                ],
              },
              {
                icon: TestTube,
                title: "Autour du MVP, le test de marché",
                points: [
                  "Cinq variantes de page d'accueil ont servi au test de marché.",
                  "Des scripts d'analyse pour le sondage, la comparaison de modèles et un test de prix.",
                ],
              },
            ]
          : [
              {
                icon: GitCompareArrows,
                title: "Two classifiers for one question",
                points: [
                  "Two independent methods act as a safeguard.",
                  "If keywords and the language model diverge sharply, the result depends on the tool and proves nothing.",
                  "Here they agree to within 0.3 points: the conclusion is robust to the choice of method.",
                ],
              },
              {
                icon: Compass,
                title: "Directional evidence, and the report says so",
                points: [
                  "A Reddit sample is self-selected.",
                  "It is more financially engaged than average.",
                  "That is why it was cross-checked with interviews rather than read on its own.",
                ],
              },
              {
                icon: Smartphone,
                title: "An MVP built to learn, not to impress",
                points: [
                  "A React and TypeScript app (Vite, Tailwind, Framer Motion).",
                  "A dashboard, a tax optimiser, the deadline calendar and a chat panel.",
                  "Wrapped in an iOS shell with Capacitor.",
                ],
              },
              {
                icon: TestTube,
                title: "Around the MVP, the market test",
                points: [
                  "Five landing-page variants served the market test.",
                  "Analysis scripts for the survey, a model comparison and a pricing test.",
                ],
              },
            ]
      }
    />
  );
}
