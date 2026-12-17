import { ArrowRight } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { isPlainLeftClick, useLang, type L } from "./lang";
import { OrgLogo } from "./logos";
import { MoreLink, PAGE_Y, SECTION_Y, SectionHeader, WRAP } from "./layout";
import { pagePath, experiencePath, navigate, projectPath } from "./routes";

interface Entry {
  period: L;
  org: string;
  place: L;
  role: L;
  detail?: L;
  /** The internship has its own page: /parcours/<slug> (see experiences.tsx). */
  slug?: string;
  /** A project page that tells this entry in detail, and the words of its link. */
  project?: { slug: string; label: L };
  /** One short line: the third line of the entry in the landing summary, so
   *  that every row there has the same three lines; on the journey page, what
   *  is said of an entry that has no `detail`. */
  brief?: L;
}

interface ListProps {
  entries: Entry[];
  /** Opens the page of an internship. */
  onOpen: (slug: string) => void;
}

const EXPERIENCE: Entry[] = [
  {
    period: { fr: "2024 à aujourd'hui", en: "2024 to present" },
    org: "AeroJeune",
    project: { slug: "academy", label: { fr: "Voir AeroJeune Academy", en: "See AeroJeune Academy" } },
    place: { fr: "Rennes", en: "Rennes, France" },
    role: {
      fr: "Co-fondateur, avec mon frère jumeau · préparation en ligne au BIA (brevet d'initiation aéronautique)",
      en: "Co-founder, with my twin brother · online prep for the BIA (French aviation initiation certificate)",
    },
    detail: {
      fr: "Programme conçu et enseigné en direct, en équipe de 3 : 163 élèves payants, 99 % de réussite à l'examen sur 300 élèves, en deux promotions. Rentable dès la première année, sans financement externe. Quand la demande a dépassé la capacité (262 candidatures pour 163 places), j'ai défini et développé seul l'application AeroJeune Academy.",
      en: "Curriculum designed and taught live, in a team of 3: 163 paying students, 99% exam pass rate across 300 students in two cohorts. Profitable from year one with no external funding. When demand outgrew capacity (262 applicants for 163 seats), I defined and built the AeroJeune Academy app solo.",
    },
  },
  {
    period: { fr: "Mai à août 2026", en: "May to Aug. 2026" },
    org: "Safran Aircraft Engines",
    slug: "safran",
    place: { fr: "Villaroche", en: "Villaroche, France" },
    role: {
      fr: "Data Scientist stagiaire · IA et vision par ordinateur",
      en: "Data Scientist intern · AI and computer vision",
    },
    detail: {
      fr: "Distillation de modèles de fondation (DINOv2/v3) vers des détecteurs d'inspection : plus de 110 expériences sur 9 détecteurs pour établir quand la distillation vaut le coup, avec un pipeline d'évaluation reproductible.",
      en: "Distilling foundation models (DINOv2/v3) into inspection detectors: 110+ experiments across 9 detectors to establish when distillation is worth it, with a reproducible evaluation pipeline.",
    },
  },
  {
    period: { fr: "Avr. à août 2025", en: "Apr. to Aug. 2025" },
    org: "Decathlon Digital",
    slug: "decathlon",
    place: { fr: "Lille", en: "Lille, France" },
    role: {
      fr: "Data Scientist stagiaire · NLP et applications LLM",
      en: "Data Scientist intern · NLP and LLM applications",
    },
    detail: {
      fr: "Pipeline de clustering par LLM (Claude, FAISS) pour le tri des tickets IT : temps de traitement réduit de 99 % par rapport au tri manuel, 90 % d'accord avec le tri humain. Score de clustering de 85 %, contre 60 % pour la baseline, et coûts LLM réduits de plus de 50 % grâce au cache. Application Streamlit livrée à l'équipe support. Vainqueur d'un hackathon LLM interne.",
      en: "An LLM clustering pipeline (Claude, FAISS) for IT ticket triage: processing time cut by 99% versus manual triage, 90% agreement with human triage. Clustering score of 85%, against 60% for the baseline, and LLM costs cut by more than 50% through caching. Shipped a Streamlit app to the support team. Won an internal LLM hackathon.",
    },
  },
  {
    period: { fr: "Mai à août 2024", en: "May to Aug. 2024" },
    org: "Ochy",
    slug: "ochy",
    place: { fr: "Rennes", en: "Rennes, France" },
    role: {
      fr: "Data Scientist stagiaire · vision par ordinateur",
      en: "Data Scientist intern · computer vision",
    },
    detail: {
      fr: "Détection de l'attaque du pied en course à pied avec YOLOv10 : 92 % de mAP (+15 points par rapport à la baseline), en temps réel à 30 images par seconde.",
      en: "Foot-strike detection for running with YOLOv10: 92% mAP (+15 points over the baseline), real time at 30 FPS.",
    },
  },
];

const EDUCATION: Entry[] = [
  {
    period: { fr: "2026 à 2027", en: "2026 to 2027" },
    org: "HEC Paris",
    place: { fr: "Paris", en: "Paris, France" },
    role: {
      fr: "MSc Marketing · parcours Product Management & Tech",
      en: "MSc in Marketing · Product Management & Tech track",
    },
    brief: {
      fr: "1er master en marketing au monde (QS 2027) · responsable partenariats de HEC IA · membre du Board of Representatives",
      en: "#1 Master in Marketing worldwide (QS 2027) · Partnerships Officer at HEC IA · member of the Board of Representatives",
    },
  },
  {
    period: { fr: "2025 à 2026", en: "2025 to 2026" },
    org: "Imperial College London",
    place: { fr: "Londres", en: "London, UK" },
    role: {
      fr: "MSc Artificial Intelligence Applications and Innovation · obtenu avec Distinction",
      en: "MSc Artificial Intelligence Applications and Innovation · awarded with Distinction",
    },
    brief: {
      fr: "Cours : AI Venture, Responsible AI, Deep Learning · membre du Claude Builder Club",
      en: "Courses: AI Venture, Responsible AI, Deep Learning · Claude Builder Club member",
    },
  },
  {
    period: { fr: "2023 à 2026", en: "2023 to 2026" },
    org: "IMT Nord Europe",
    place: { fr: "Lille", en: "Lille, France" },
    role: {
      fr: "Diplôme d'ingénieur, spécialité IA · double diplôme avec Imperial",
      en: "Master of Engineering, AI · double degree with Imperial",
    },
    brief: {
      fr: "GPA 3,8/4 · président du club de course à pied IMTrail (2024-2025)",
      en: "GPA 3.8/4.0 · president of the IMTrail running club (2024-2025)",
    },
  },
  {
    period: { fr: "2021 à 2023", en: "2021 to 2023" },
    org: "Collège Stanislas",
    place: { fr: "Paris", en: "Paris, France" },
    role: {
      fr: "Classe préparatoire PCSI/PSI (mathématiques, physique)",
      en: "Classe préparatoire PCSI/PSI (mathematics, physics)",
    },
    brief: {
      fr: "Deux ans de préparation aux concours des écoles d'ingénieurs",
      en: "Two years preparing the entrance exams of French engineering schools",
    },
  },
];

const SUBHEAD = "text-xs uppercase tracking-widest text-muted font-semibold mb-7";

/** Full timeline of the journey page: dates, logo, role and what was done. */
function Timeline({ entries, onOpen }: ListProps) {
  const { pick } = useLang();
  return (
    <ol>
      {entries.map((e) => (
        <li
          key={e.org}
          className="grid gap-x-8 gap-y-1.5 border-t border-border/60 py-7 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[9.5rem_1fr]"
        >
          <div className="sm:pt-1">
            <p className="text-[13px] font-mono text-muted">{pick(e.period)}</p>
            {/* The name is written right beside it, so the logo is decorative.
                Hidden on phones, where the row is a single column. */}
            <OrgLogo org={e.org} base={20} decorative className="mt-4 hidden text-muted sm:block" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text tracking-tight">
              {e.org}
              <span className="font-normal text-muted text-base"> · {pick(e.place)}</span>
            </h3>
            <p className="text-[15px] text-muted-strong mt-1">{pick(e.role)}</p>
            {(e.detail ?? e.brief) && (
              <p className="text-[15px] text-muted leading-relaxed mt-3 max-w-[68ch] text-pretty">
                {pick((e.detail ?? e.brief)!)}
              </p>
            )}
            {e.slug && (
              <a
                href={experiencePath(e.slug)}
                onClick={(ev) => {
                  if (!isPlainLeftClick(ev)) return;
                  ev.preventDefault();
                  onOpen(e.slug!);
                }}
                className="group mt-3 inline-flex items-center gap-1.5 text-[15px] text-primary hover:underline underline-offset-4"
              >
                {pick({ fr: "Le stage en détail et sa stack technique", en: "The internship in detail, with its tech stack" })}
                <ArrowRight size={14} className="transition-transform duration-base group-hover:translate-x-0.5" aria-hidden />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// On wide screens the two lists of the landing share their rows, so that an
// entry of one sits exactly beside an entry of the other whatever the length
// of their texts: each column takes the rows of the grid around it (heading
// + four entries), and its list takes the four below the heading.
const SHARED_COLUMN = "lg:grid lg:[grid-template-rows:subgrid] lg:[grid-row:span_5]";
const SHARED_LIST = "lg:grid lg:[grid-template-rows:subgrid] lg:[grid-row:span_4]";

/**
 * Landing version: one short row per entry, logo first, no description. Every
 * entry has three lines: its name and dates, its role, then a link to its
 * page or one short line (`brief`).
 */
function Summary({ entries, onOpen }: ListProps) {
  const { pick } = useLang();
  return (
    <ol className={SHARED_LIST}>
      {entries.map((e) => (
        <li
          key={e.org}
          className="grid items-start gap-x-6 border-t border-border/60 py-4 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[7.5rem_1fr]"
        >
          {/* Rows are as tall as the taller of the two entries side by side: text and
              logo start at the top, so that the names line up across the columns. */}
          <OrgLogo org={e.org} base={18} decorative className="mb-2 text-muted sm:mb-0 sm:mt-1" />
          <div>
            <h4 className="text-[17px] font-semibold text-text tracking-tight">
              {e.org}
              <span className="font-normal text-muted text-[15px]"> · {pick(e.period)}</span>
            </h4>
            <p className="text-[15px] text-muted-strong mt-0.5 text-pretty">{pick(e.role)}</p>
            {e.project && (
              <a
                href={projectPath(e.project.slug)}
                onClick={(ev) => {
                  if (!isPlainLeftClick(ev)) return;
                  ev.preventDefault();
                  navigate(projectPath(e.project!.slug));
                }}
                className="group mt-1 inline-flex items-center gap-1.5 text-sm text-primary hover:underline underline-offset-4"
              >
                {pick(e.project.label)}
                <ArrowRight size={13} className="transition-transform duration-base group-hover:translate-x-0.5" aria-hidden />
              </a>
            )}
            {e.brief && <p className="mt-1 text-sm leading-5 text-muted text-pretty">{pick(e.brief)}</p>}
            {e.slug && (
              <a
                href={experiencePath(e.slug)}
                onClick={(ev) => {
                  if (!isPlainLeftClick(ev)) return;
                  ev.preventDefault();
                  onOpen(e.slug!);
                }}
                className="group mt-1 inline-flex items-center gap-1.5 text-sm text-primary hover:underline underline-offset-4"
              >
                {pick({ fr: "Voir le stage", en: "See the internship" })}
                <ArrowRight size={13} className="transition-transform duration-base group-hover:translate-x-0.5" aria-hidden />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

const SKILLS = [
  "Python",
  "SQL",
  "PyTorch",
  "scikit-learn",
  "LLM (Claude API, RAG)",
  "FastAPI",
  "React",
  "TypeScript",
  "Docker",
  "AWS",
  "Product discovery",
];

interface Props {
  /** Landing only: go to the detailed journey page. Leave it out on that
   *  page, which then shows the full timeline and the skills under an h1. */
  onMore?: () => void;
  /** Opens the page of an internship. */
  onOpenExperience: (slug: string) => void;
}

/**
 * Experience and education, side by side on wide screens. The landing shows
 * a summary (who, when, what role); the journey page adds what was done in
 * each role, the skills and the languages.
 */
export function PortfolioJourney({ onMore, onOpenExperience }: Props) {
  const { pick } = useLang();
  const page = !onMore;
  const title = pick({
    fr: "Ingénieur IA de formation, au contact du client par choix.",
    en: "An AI engineer by training, client-facing by choice.",
  });
  const eyebrow = pick({ fr: "Parcours", en: "Background" });
  const experience = pick({ fr: "Expérience", en: "Experience" });
  const education = pick({ fr: "Formation", en: "Education" });

  if (!page) {
    return (
      <section
        id="journey"
        aria-labelledby="journey-title"
        className="border-y border-border/60 bg-panel/40 scroll-mt-10"
      >
        <div className={`${WRAP} ${SECTION_Y}`}>
          <FadeIn>
            <SectionHeader
              id="journey-title"
              eyebrow={eyebrow}
              title={title}
              introBelow
              intro={pick({
                fr: "Je fais le pont entre le business et la tech. Je peux me mettre autour d'une table avec une équipe le matin et lui montrer un prototype fonctionnel dès l'après‑midi, pour que la discussion porte sur du concret. Je connais assez l'IA pour distinguer ce qui est réaliste de ce qui demanderait des mois.",
                en: "I make the link between business and tech. I can sit with a team in the morning and show them a working prototype in the afternoon, so we discuss something real. I know AI well enough to tell what is realistic and what would take months.",
              })}
            />
          </FadeIn>
          <FadeIn delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 lg:gap-y-0">
              <div className={SHARED_COLUMN}>
                <h3 className={SUBHEAD}>{experience}</h3>
                <Summary entries={EXPERIENCE} onOpen={onOpenExperience} />
              </div>
              <div className={SHARED_COLUMN}>
                <h3 className={SUBHEAD}>{education}</h3>
                <Summary entries={EDUCATION} onOpen={onOpenExperience} />
              </div>
            </div>
            <div className="mt-10 md:mt-12">
              <MoreLink href={pagePath("journey")} onNavigate={onMore}>
                {pick({ fr: "Parcours détaillé et compétences", en: "Detailed background and skills" })}
              </MoreLink>
            </div>
          </FadeIn>
        </div>
      </section>
    );
  }

  return (
    <section id="journey" aria-labelledby="journey-title" className={`${WRAP} ${PAGE_Y}`}>
      <FadeIn>
        <SectionHeader as="h1" id="journey-title" eyebrow={eyebrow} title={title} />
      </FadeIn>
      <FadeIn delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-14">
          <div className="lg:col-span-7">
            <h2 className={SUBHEAD}>{experience}</h2>
            <Timeline entries={EXPERIENCE} onOpen={onOpenExperience} />
          </div>
          <div className="lg:col-span-5">
            <h2 className={SUBHEAD}>{education}</h2>
            <Timeline entries={EDUCATION} onOpen={onOpenExperience} />
            <h2 className={`${SUBHEAD} mt-14`}>{pick({ fr: "Compétences", en: "Skills" })}</h2>
            <ul className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <li
                  key={s}
                  className="px-2.5 py-1 rounded text-xs font-mono text-muted-strong bg-bg-elev border border-border/60"
                >
                  {s}
                </li>
              ))}
            </ul>
            <p className="text-[15px] text-muted leading-relaxed mt-5">
              {pick({
                fr: "Français (langue maternelle), anglais (courant), allemand (B1).",
                en: "French (native), English (fluent), German (B1).",
              })}
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
