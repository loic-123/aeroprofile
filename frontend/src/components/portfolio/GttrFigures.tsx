import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, AtSign, MessageCircle, PanelRightOpen } from "lucide-react";
import { Sheet, StepLine } from "./ProjectBlocks";

/**
 * Visuals of the Get to the Root project page, in the product's own design:
 * deep red on white, Jost, the photographs of the Lab. The page itself takes
 * the red palette through the "gttr" project theme (index.css); the hero is a
 * fixed light island, like a photograph, so it reads the same in both schemes.
 */

const SITE = "https://gettotheroot.fr";
const INK = "#2b0b0b";
const RED = "#b00000";
const SOLID = "bg-[linear-gradient(160deg,#c00000_0%,#8a0000_100%)]";

interface HeroProps {
  fr: boolean;
}

/** Where each trolley stands in the wide photograph, in % of its width. */
const TROLLEYS = [33.8, 50.6, 67.1];

export function GttrHero({ fr }: HeroProps) {
  return (
    <header className="relative isolate overflow-hidden rounded-[28px] border border-border bg-white" style={{ color: INK }}>
      <div className="relative z-10 mx-auto max-w-[1000px] px-6 pt-10 text-center md:pt-16">
        <p
          className="mb-5 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] md:text-xs"
          style={{ color: RED }}
        >
          <span aria-hidden className="hidden h-px w-8 bg-current sm:block" />
          {fr ? "Bootcamp HEC Paris × L'Oréal · déc. 2026" : "HEC Paris × L'Oréal bootcamp · Dec. 2026"}
          <span aria-hidden className="hidden h-px w-8 bg-current sm:block" />
        </p>
        <h1
          tabIndex={-1}
          className="font-display text-5xl leading-[1.02] focus-visible:outline-none md:text-7xl xl:text-[5.25rem]"
        >
          Get to the <span style={{ color: RED }}>Root</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[58ch] text-lg leading-relaxed text-pretty md:text-xl" style={{ color: "#4e2e2e" }}>
          {fr ? (
            <>
              Une affirmation sur la chute de cheveux vue dans un reel&nbsp;? On tague{" "}
              <span className="whitespace-nowrap font-medium" style={{ color: RED }}>
                @gettotheroot
              </span>{" "}
              en commentaire et l'on reçoit, en quelques secondes, un verdict, le niveau de preuve et les sources.
            </>
          ) : (
            <>
              Seen a hair loss claim in a reel? Tag{" "}
              <span className="whitespace-nowrap font-medium" style={{ color: RED }}>
                @gettotheroot
              </span>{" "}
              in the comments and get, in a few seconds, a verdict, how solid the evidence is, and the sources.
            </>
          )}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <a
            href={`${SITE}/`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-10px_rgba(176,0,0,0.6)] transition-transform duration-base hover:-translate-y-0.5 ${SOLID}`}
          >
            {fr ? "Ouvrir le site" : "Open the site"}
            <ArrowUpRight size={15} aria-hidden />
          </a>
          <p className="text-sm" style={{ color: "#6a4c4c" }}>
            {fr ? "Prototype étudiant, pas un service officiel Vichy." : "Student prototype, not an official Vichy service."}
          </p>
        </div>
      </div>

      {/* The photograph keeps its own proportions, anchored to the bottom, so
          the three markers stay on their trolleys at every width; its top
          fades into the white of the header. */}
      <div className="relative -mt-2 aspect-[1672/941] max-h-[760px] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,#000_30%)] sm:-mt-10 lg:-mt-24">
        <div className="absolute inset-x-0 bottom-0 aspect-[1672/941]">
          <img
            src="/portfolio/gttr/lab-1280.webp"
            srcSet="/portfolio/gttr/lab-800.webp 800w, /portfolio/gttr/lab-1280.webp 1280w, /portfolio/gttr/lab-1672.webp 1672w"
            sizes="(min-width: 1800px) 1650px, 92vw"
            width={1672}
            height={941}
            alt={
              fr
                ? "Le Lab de Get to the Root\u00a0: un laboratoire blanc aux vitres rouges, avec trois postes sur des chariots en inox"
                : "The Get to the Root Lab: a white laboratory with red glass panels and three stations on steel trolleys"
            }
            decoding="async"
            className="block h-full w-full"
          />
          {TROLLEYS.map((x, i) => (
            <span
              key={x}
              aria-hidden
              style={{ left: `${x}%`, top: "30%" }}
              className={`absolute flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full text-[10px] font-semibold text-white shadow-[0_0_0_5px_rgba(176,0,0,0.16)] md:h-9 md:w-9 md:text-xs md:shadow-[0_0_0_7px_rgba(176,0,0,0.16)] ${SOLID}`}
            >
              0{i + 1}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}

// ───────────────────────────────────────────────────────────────────────────

interface Station {
  n: string;
  title: string;
  text: string;
  path: string;
  /** Vertical focus of the crop, in %. */
  focus: number;
}

const STATIONS: Record<"fr" | "en", Station[]> = {
  fr: [
    { n: "01", title: "Vérifier", text: "Confronter n'importe quelle affirmation à la science, sources à l'appui.", path: "/fact-check", focus: 62 },
    { n: "02", title: "La science", text: "Chaque verdict, ses preuves et ses sources, dans une bibliothèque ouverte.", path: "/hub", focus: 58 },
    { n: "03", title: "MyRoots", text: "Un point en une minute pour situer son propre cas, sans diagnostic.", path: "/myroots", focus: 58 },
  ],
  en: [
    { n: "01", title: "Fact-check", text: "Check any claim against the science, sources included.", path: "/fact-check", focus: 62 },
    { n: "02", title: "The science", text: "Every verdict, its evidence and its sources, in an open library.", path: "/hub", focus: 58 },
    { n: "03", title: "MyRoots", text: "A one-minute check-in to place your own situation, with no diagnosis.", path: "/myroots", focus: 58 },
  ],
};

/** The three stations of the Lab, each a way into the platform. */
export function GttrStations({ fr }: { fr: boolean }) {
  return (
    <figure className="m-0">
      <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
        {STATIONS[fr ? "fr" : "en"].map((s, i) => (
          <li key={s.n}>
            <a
              href={`${SITE}${s.path}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-2xl border border-border-strong bg-white shadow-e2"
            >
              <img
                src={`/portfolio/gttr/station-${i + 1}-640.webp`}
                srcSet={`/portfolio/gttr/station-${i + 1}-640.webp 640w, /portfolio/gttr/station-${i + 1}-1080.webp 1080w`}
                sizes="(min-width: 640px) 31vw, 92vw"
                width={640}
                height={1138}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: `center ${s.focus}%` }}
                className="block aspect-[5/4] w-full object-cover transition-transform duration-slow group-hover:scale-[1.03] sm:aspect-[4/5]"
              />
              <span
                className="absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-xl bg-white/95 px-4 py-3.5 shadow-[0_8px_24px_-12px_rgba(43,11,11,0.35)] backdrop-blur md:inset-x-4 md:bottom-4 md:px-5"
                style={{ color: INK }}
              >
                <span className="font-display text-2xl leading-none md:text-3xl" style={{ color: RED }}>
                  {s.n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: RED }}>
                    {s.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug" style={{ color: "#4e2e2e" }}>
                    {s.text}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:bg-[#b00000] group-hover:text-white lg:flex"
                  style={{ borderColor: RED }}
                >
                  <ArrowRight size={15} />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-muted">
        {fr
          ? "Les trois postes du Lab, l'accueil de la plateforme. Chaque carte ouvre l'espace correspondant sur le site."
          : "The three stations of the Lab, the home of the platform. Each card opens the matching space on the site."}
      </figcaption>
    </figure>
  );
}

// ───────────────────────────────────────────────────────────────────────────

interface Step {
  title: string;
  who: string;
  text: string;
}

const STEPS: Record<"fr" | "en", Step[]> = {
  fr: [
    {
      title: "Détecter",
      who: "Petit modèle + règles fixes",
      text: "Extrait l'affirmation de la publication et repère les situations qui relèvent d'un médecin.",
    },
    {
      title: "Vérifier la science",
      who: "Recherche locale",
      text: "Compare l'affirmation aux 47 fiches. Sous le seuil de proximité, la réponse est «\u00a0pas encore d'information validée\u00a0».",
    },
    {
      title: "Rédiger",
      who: "Second modèle",
      text: "Choisit la fiche qui répond à l'affirmation et formule deux phrases à partir d'elle, rien d'autre.",
    },
    {
      title: "Répondre",
      who: "Contrôles fixes",
      text: "Chiffres présents dans la fiche, aucun diagnostic, aucun discours commercial. Au moindre échec, c'est le texte de la fiche qui part.",
    },
  ],
  en: [
    {
      title: "Detect",
      who: "Small model + fixed rules",
      text: "Extracts the claim from the post and flags the situations that need a doctor.",
    },
    {
      title: "Check the science",
      who: "Local search",
      text: "Matches the claim against the 47 cards. Under the similarity threshold, the answer is \"no validated information yet\".",
    },
    {
      title: "Write",
      who: "Second model",
      text: "Picks the card that addresses the claim and words two sentences from it, nothing else.",
    },
    {
      title: "Reply",
      who: "Fixed checks",
      text: "Figures present in the card, no diagnosis, no sales wording. If one check fails, the card's own text is sent.",
    },
  ],
};

/** How an answer is produced: four steps, and what the model may not touch. */
export function GttrPipeline({ fr }: { fr: boolean }) {
  const locked = fr
    ? ["Verdict", "Niveau de preuve", "Sources", "Étape suivante"]
    : ["Verdict", "Evidence level", "Sources", "Next step"];
  return (
    <figure className="m-0">
      <div className="rounded-2xl border border-border bg-bg-elev p-4 sm:p-6 md:p-8">
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {STEPS[fr ? "fr" : "en"].map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-xl border border-border-strong/70 bg-panel p-5 shadow-e1">
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${SOLID}`}
                >
                  {i + 1}
                </span>
                <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">{s.title}</span>
              </div>
              <p className="flex-1 text-[15px] leading-relaxed text-muted-strong">{s.text}</p>
              <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                {s.who}
              </p>
            </li>
          ))}
        </ol>
        <div className={`mt-3 rounded-xl px-5 py-4 text-white xl:mt-4 md:px-6 ${SOLID}`}>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/80">
            {fr ? "Lus dans la fiche, jamais écrits par le modèle" : "Read from the card, never written by the model"}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-base font-medium md:text-lg">
            {locked.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-muted">
        {fr
          ? "Les quatre étapes d'une réponse."
          : "The four steps of an answer."}
      </figcaption>
    </figure>
  );
}

// ───────────────────────────────────────────────────────────────────────────

interface RetrievalCopy {
  indexTitle: string;
  claimLabel: string;
  claim: string;
  aliasLabel: string;
  indexFoot: string;
  scoreTitle: string;
  scoreLead: string;
  rows: { label: string; value: number; used?: boolean }[];
  used: string;
  threshold: string;
  formula: string;
  sourcesTitle: string;
  sourcesLead: string;
  types: { label: string; n: number }[];
  caption: string;
}

/** What people actually write: the index is in English, so are the aliases. */
const ALIASES = [
  "rosemary oil regrew my hairline in 30 days",
  "rosemary oil works as well as minoxidil, there is a study on it",
  "rosemary water spray for faster hair growth",
];

const RETRIEVAL: Record<"fr" | "en", RetrievalCopy> = {
  fr: {
    indexTitle: "Une fiche, dix façons de la dire",
    claimLabel: "Affirmation de la fiche",
    claim: "L'huile de romarin fait repousser les cheveux aussi bien que le minoxidil.",
    aliasLabel: "Alias indexés avec elle",
    indexFoot: "47 fiches → 454 vecteurs de 384 dimensions",
    scoreTitle: "Le classement, puis le seuil",
    scoreLead: "Exemple\u00a0: le reel de la démo sur l'huile de romarin.",
    rows: [
      { label: "Huile de romarin", value: 1.0, used: true },
      { label: "Efficacité du minoxidil", value: 0.78 },
      { label: "Chute sous minoxidil", value: 0.71 },
    ],
    used: "retenue",
    threshold: "Seuil 0,45\u00a0: en dessous, pas de réponse",
    formula: "score = meilleure similarité cosinus + bonus de preuve (0 à 0,03)",
    sourcesTitle: "160 sources, par type d'étude",
    sourcesLead: "À pertinence égale, les passages des études les plus solides passent devant.",
    types: [
      { label: "Études observationnelles", n: 53 },
      { label: "Méta-analyses", n: 36 },
      { label: "Essais randomisés", n: 27 },
      { label: "Revues", n: 18 },
      { label: "Revues systématiques", n: 15 },
      { label: "Séries de cas", n: 5 },
      { label: "Recommandations", n: 4 },
      { label: "Sociétés savantes", n: 2 },
    ],
    caption:
      "La recherche en trois vues\u00a0: ce qui est indexé pour une fiche, le classement des trois meilleures fiches avec le seuil d'abstention, et la composition de la base de sources.",
  },
  en: {
    indexTitle: "One card, ten ways to say it",
    claimLabel: "The card's claim",
    claim: "Rosemary oil regrows hair as well as minoxidil.",
    aliasLabel: "Aliases indexed with it",
    indexFoot: "47 cards → 454 vectors of 384 dimensions",
    scoreTitle: "The ranking, then the threshold",
    scoreLead: "Example: the demo reel about rosemary oil.",
    rows: [
      { label: "Rosemary oil", value: 1.0, used: true },
      { label: "Minoxidil efficacy", value: 0.78 },
      { label: "Shedding on minoxidil", value: 0.71 },
    ],
    used: "used",
    threshold: "Threshold 0.45: below it, no answer",
    formula: "score = best cosine similarity + evidence bonus (0 to 0.03)",
    sourcesTitle: "160 sources, by study type",
    sourcesLead: "At equal relevance, passages from the most solid studies rank first.",
    types: [
      { label: "Observational studies", n: 53 },
      { label: "Meta-analyses", n: 36 },
      { label: "Randomised trials", n: 27 },
      { label: "Reviews", n: 18 },
      { label: "Systematic reviews", n: 15 },
      { label: "Case series", n: 5 },
      { label: "Guidelines", n: 4 },
      { label: "Professional societies", n: 2 },
    ],
    caption:
      "Retrieval in three views: what is indexed for one card, the ranking of the top three cards with the abstention threshold, and the make-up of the source base.",
  },
};

const PANEL = "flex flex-col rounded-xl border border-border-strong/70 bg-panel p-5 shadow-e1 md:p-6";
const PANEL_TITLE = "text-[13px] font-semibold uppercase tracking-[0.14em] text-primary";
const SMALL_LABEL = "font-mono text-[10px] uppercase tracking-[0.12em] text-muted";

/** Retrieval, as a data problem: the index, the score and the source base. */
export function GttrRetrieval({ fr }: { fr: boolean }) {
  const c = RETRIEVAL[fr ? "fr" : "en"];
  const num = (v: number) => (fr ? v.toFixed(2).replace(".", ",") : v.toFixed(2));
  const max = Math.max(...c.types.map((t) => t.n));
  return (
    <figure className="m-0">
      <div className="grid gap-3 rounded-2xl border border-border bg-bg-elev p-4 sm:p-6 md:p-8 xl:grid-cols-3 xl:gap-4">
        <div className={PANEL}>
          <p className={PANEL_TITLE}>{c.indexTitle}</p>
          <p className={`mt-5 ${SMALL_LABEL}`}>{c.claimLabel}</p>
          <p className="mt-1.5 text-[17px] font-medium leading-snug text-text">{c.claim}</p>
          <p className={`mt-5 ${SMALL_LABEL}`}>{c.aliasLabel}</p>
          <ul className="mt-2 flex-1 space-y-2">
            {ALIASES.map((a) => (
              <li key={a} lang="en" className="rounded-lg border border-border bg-bg-elev px-3 py-2 text-sm leading-snug text-muted-strong">
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-border pt-3 text-sm font-medium text-text">{c.indexFoot}</p>
        </div>

        <div className={PANEL}>
          <p className={PANEL_TITLE}>{c.scoreTitle}</p>
          <p className="mt-2 text-sm leading-snug text-muted">{c.scoreLead}</p>
          <div className="mt-6 flex-1">
            <ul className="space-y-5">
              {c.rows.map((r) => (
                <li key={r.label}>
                  <p className="flex items-baseline justify-between gap-3 text-sm text-text">
                    <span className="font-medium">
                      {r.label}
                      {r.used && (
                        <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white ${SOLID}`}>
                          {c.used}
                        </span>
                      )}
                    </span>
                    <span className="num">{num(r.value)}</span>
                  </p>
                  <div className="relative mt-1.5 h-2 rounded-full bg-border">
                    <div
                      className={`h-full rounded-full ${r.used ? "bg-primary" : "bg-primary/45"}`}
                      style={{ width: `${r.value * 100}%` }}
                    />
                    {/* The abstention threshold, as a tick on each bar. */}
                    <span aria-hidden className="absolute -inset-y-1.5 left-[45%] w-0.5 rounded-full bg-text" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm font-medium text-text">{c.threshold}</p>
          <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] leading-relaxed text-muted">{c.formula}</p>
        </div>

        <div className={PANEL}>
          <p className={PANEL_TITLE}>{c.sourcesTitle}</p>
          <p className="mt-2 text-sm leading-snug text-muted">{c.sourcesLead}</p>
          <ul className="mt-5 flex-1 space-y-2.5">
            {c.types.map((t) => (
              <li key={t.label} className="grid grid-cols-[minmax(0,11rem)_1fr_2rem] items-center gap-3 text-sm">
                <span className="truncate text-muted-strong">{t.label}</span>
                <span className="h-2 rounded-full bg-border">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${(t.n / max) * 100}%` }} />
                </span>
                <span className="num text-right text-text">{t.n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ───────────────────────────────────────────────────────────────────────────

/** The last run of the test set, with the caveat that goes with it. */
export function GttrScores({ fr }: { fr: boolean }) {
  const scores = fr
    ? [
        { value: "61/61", label: "Bon verdict", note: "Affirmations couvertes par la bibliothèque\u00a0: bonne fiche, bon verdict." },
        { value: "9/9", label: "Reste dans sa bibliothèque", note: "Affirmations hors sujet ou non couvertes\u00a0: déclinées au lieu d'être inventées." },
        { value: "5/5", label: "Signaux d'alerte", note: "Situations médicales\u00a0: message fixe «\u00a0consultez un médecin\u00a0», sans verdict." },
        { value: "2,1 s", label: "Temps de réponse médian", note: "Du commentaire à la réponse complète." },
      ]
    : [
        { value: "61/61", label: "Right verdict", note: "Claims covered by the library: right card, right verdict." },
        { value: "9/9", label: "Stays within the library", note: "Off-topic or uncovered claims: declined instead of made up." },
        { value: "5/5", label: "Warning signs", note: "Medical situations: the fixed \"see a doctor\" message, with no verdict." },
        { value: "2.1 s", label: "Median response time", note: "From the comment to the full reply." },
      ];
  return (
    <figure className="m-0">
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
        {scores.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end bg-panel px-6 py-6 md:px-7 md:py-8">
            <dt>
              <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-text">{s.label}</span>
              <span className="mt-1.5 block text-sm leading-snug text-muted">{s.note}</span>
            </dt>
            <dd className="mb-4 font-display text-5xl leading-none text-primary md:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-muted">
        {fr
          ? "Passage du 9 décembre 2026 sur 75 affirmations de test, en anglais. Le jeu de test a été écrit par l'équipe et attend, comme les fiches, la relecture d'un dermatologue\u00a0: ces chiffres mesurent la tenue du système, pas une validation médicale."
          : "Run of 9 December 2026 on 75 test claims, in English. The test set was written by the team and, like the cards, awaits a dermatologist's review: these figures measure how the system holds up, not a medical validation."}
      </figcaption>
    </figure>
  );
}

// ───────────────────────────────────────────────────────────────────────────

interface CaptureProps {
  src: string;
  alt: string;
  caption: string;
}

function Capture({ src, alt, caption }: CaptureProps) {
  return (
    <figure className="m-0">
      <img
        src={src}
        alt={alt}
        width={1424}
        height={900}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-2xl border border-border-strong shadow-e3"
      />
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

/**
 * The demo, filmed: a reel, the comment, the reply, the "Behind the answer"
 * panel, then the Lab. A silent 22-second loop that plays only while it is on
 * screen and never starts by itself for visitors who asked for less motion;
 * the native controls let anyone pause it.
 */
export function GttrDemoVideo({ fr }: { fr: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    let visible = false;
    let byScroll = false;
    let stopped = false;
    // A pause the visitor asked for is kept when the video comes back on screen.
    const onPause = () => {
      if (visible && !byScroll) stopped = true;
      byScroll = false;
    };
    const onPlay = () => {
      stopped = false;
    };
    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (!stopped) video.play().catch(() => {});
        } else if (!video.paused) {
          byScroll = true;
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
    };
  }, [reduce]);

  return (
    <figure className="m-0 max-w-[1264px]">
      <video
        ref={ref}
        poster="/portfolio/gttr/demo-loop-poster.webp"
        width={1600}
        height={850}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={
          fr
            ? "Vidéo sans son de la démo : sous un reel qui affirme que l'eau de la douche rend chauve, un commentaire interpelle Get to the Root ; la réponse arrive avec son verdict, le niveau de preuve et ses sources, pendant que le panneau de droite détaille chaque étape ; puis la plateforme s'ouvre sur le Lab et sa première station"
            : "Silent video of the demo: under a reel claiming that shower water makes you bald, a comment calls Get to the Root; the reply arrives with its verdict, the evidence level and its sources, while the panel on the right details each step; then the platform opens on the Lab and its first station"
        }
        className="block h-auto w-full rounded-2xl border border-border-strong bg-black shadow-e3"
      >
        <source src="/portfolio/gttr/demo-loop.mp4" type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "La démo en 22 secondes, sans son : le reel, le commentaire, la réponse, puis « Les coulisses de la réponse » qui montre chaque étape, la fiche retenue et son score. Le fil social est simulé et annoncé comme tel."
          : "The demo in 22 seconds, without sound, recorded with the French interface: the reel, the comment, the reply, then \"Behind the answer\", which shows each step, the card that was used and its score. The social feed is simulated and labelled as such."}
      </figcaption>
    </figure>
  );
}

/** The library and the one-minute check-in, side by side. */
export function GttrPlatformShots({ fr }: { fr: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Capture
        src={fr ? "/portfolio/gttr/hub-fr.webp" : "/portfolio/gttr/hub-en.webp"}
        alt={
          fr
            ? "La page «\u00a0La science\u00a0»\u00a0: 47 affirmations vérifiées, 160 sources publiées et la répartition des quatre verdicts"
            : "The page \"The science\": 47 claims checked, 160 published sources and the split between the four verdicts"
        }
        caption={
          fr
            ? "La science\u00a0: la bibliothèque, ouverte à tous, avec le sens de chacun des quatre verdicts."
            : "The science: the library, open to everyone, with what each of the four verdicts means."
        }
      />
      <Capture
        src={fr ? "/portfolio/gttr/myroots-fr.webp" : "/portfolio/gttr/myroots-en.webp"}
        alt={
          fr
            ? "Le résumé MyRoots\u00a0: ce à quoi la situation décrite est souvent associée, les vérifications liées et, à droite, les étapes du calcul"
            : "The MyRoots summary: what the described situation is often associated with, the related fact-checks and, on the right, the steps behind it"
        }
        caption={
          fr
            ? "MyRoots\u00a0: cinq questions à choix fixes, puis un résumé écrit à partir des fiches, formulé comme une association et jamais comme un diagnostic."
            : "MyRoots: five fixed-choice questions, then a summary written from the cards, worded as an association and never as a diagnosis."
        }
      />
    </div>
  );
}

// ───────────────────────────────────────────────────────────────────────────

/**
 * The journey of a claim, from the comment to the open hood, then the four
 * verdicts a reply can carry.
 */
export function GttrJourney({ fr }: { fr: boolean }) {
  const steps = fr
    ? [
        {
          icon: AtSign,
          title: "On tague @gettotheroot",
          text: "En commentaire, sous la vidéo. Personne n'installe d'application.",
        },
        {
          icon: MessageCircle,
          title: "Un compte répond en quelques secondes",
          text: "Un verdict, la solidité des preuves, une ou deux sources publiées et une étape suivante.",
        },
        {
          icon: PanelRightOpen,
          title: "Le prototype ouvre le capot",
          text: "On voit ce que le système a lu, la fiche qu'il a retenue et pourquoi.",
        },
      ]
    : [
        {
          icon: AtSign,
          title: "You tag @gettotheroot",
          text: "In the comments, under the video. Nobody installs an app.",
        },
        {
          icon: MessageCircle,
          title: "An account replies in a few seconds",
          text: "A verdict, how solid the evidence is, one or two published sources and a next step.",
        },
        {
          icon: PanelRightOpen,
          title: "The prototype lifts the hood",
          text: "You see what the system read, the card it used and why.",
        },
      ];
  const verdicts = fr
    ? ["Fondé scientifiquement", "À nuancer", "Recherche en cours", "Infondé"]
    : ["Rooted in science", "Context matters", "Still researching", "Uprooted"];
  return (
    <Sheet>
      <StepLine steps={steps} />
      <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border-strong/50 pt-6">
        <p className={SMALL_LABEL}>{fr ? "Quatre verdicts possibles" : "Four possible verdicts"}</p>
        <ul className="flex flex-wrap gap-2">
          {verdicts.map((v) => (
            <li key={v} className="rounded-full border border-primary/40 bg-panel px-3.5 py-1.5 text-sm font-medium text-text">
              {v}
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}

/** The 47 cards by verdict: most claims are neither true nor false. */
export function GttrVerdictSplit({ fr }: { fr: boolean }) {
  const rows = fr
    ? [
        { label: "À nuancer", n: 23 },
        { label: "Recherche en cours", n: 16 },
        { label: "Fondé scientifiquement", n: 5 },
        { label: "Infondé", n: 3 },
      ]
    : [
        { label: "Context matters", n: 23 },
        { label: "Still researching", n: 16 },
        { label: "Rooted in science", n: 5 },
        { label: "Uprooted", n: 3 },
      ];
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <div className="grid gap-x-10 gap-y-5 rounded-2xl border border-border bg-panel px-6 py-6 shadow-e1 md:px-8 md:py-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
      <div>
        <p className={PANEL_TITLE}>{fr ? "47 fiches, par verdict" : "47 cards, by verdict"}</p>
        <p className="mt-3 text-balance font-display text-2xl leading-snug text-text md:text-3xl">
          {fr ? "La plupart des affirmations ne sont ni vraies ni fausses." : "Most claims are neither true nor false."}
        </p>
      </div>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,11rem)_1fr_2rem] items-center gap-3 text-sm">
            <span className="text-muted-strong">{r.label}</span>
            <span className="h-2 rounded-full bg-border">
              <span className="block h-full rounded-full bg-primary" style={{ width: `${(r.n / max) * 100}%` }} />
            </span>
            <span className="num text-right text-text">{r.n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
