import { FadeIn } from "../ui/FadeIn";
import { useLang, type L } from "./lang";
import { OrgLogo } from "./logos";
import { SECTION_Y, SectionHeader, WRAP } from "./layout";

interface Entry {
  period: L;
  org: string;
  place: L;
  role: L;
  detail?: L;
}

const EXPERIENCE: Entry[] = [
  {
    period: { fr: "2024 à aujourd'hui", en: "2024 to present" },
    org: "AeroJeune",
    place: { fr: "Rennes", en: "Rennes, France" },
    role: {
      fr: "Co-fondateur · préparation en ligne au BIA (brevet d'initiation aéronautique)",
      en: "Co-founder · online prep for the BIA (French aviation initiation certificate)",
    },
    detail: {
      fr: "Programme conçu et enseigné en direct, en équipe de 3 : 163 élèves payants, 99 % de réussite à l'examen sur 300 élèves. Rentable dès la première année, sans financement externe. Quand la demande a dépassé la capacité (262 candidatures pour 163 places), j'ai défini et développé seul l'application AeroJeune Academy.",
      en: "Curriculum designed and taught live, in a team of 3: 163 paying students, 99% exam pass rate across 300 students. Profitable from year one with no external funding. When demand outgrew capacity (262 applicants for 163 seats), I defined and built the AeroJeune Academy app solo.",
    },
  },
  {
    period: { fr: "Mai à août 2026", en: "May to Aug. 2026" },
    org: "Safran Aircraft Engines",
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
    place: { fr: "Lille", en: "Lille, France" },
    role: {
      fr: "Data Scientist stagiaire · NLP et applications LLM",
      en: "Data Scientist intern · NLP and LLM applications",
    },
    detail: {
      fr: "Pipeline de clustering par LLM (Claude, FAISS) pour le tri des tickets IT : temps de traitement réduit de 99 % par rapport au tri manuel, 90 % d'accord avec le tri humain. Vainqueur d'un hackathon LLM interne.",
      en: "An LLM clustering pipeline (Claude, FAISS) for IT ticket triage: processing time cut by 99% versus manual triage, 90% agreement with human triage. Won an internal LLM hackathon.",
    },
  },
  {
    period: { fr: "Mai à août 2024", en: "May to Aug. 2024" },
    org: "Ochy",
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
  },
  {
    period: { fr: "2025 à 2026", en: "2025 to 2026" },
    org: "Imperial College London",
    place: { fr: "Londres", en: "London, UK" },
    role: {
      fr: "MSc Artificial Intelligence Applications and Innovation · obtenu avec Distinction",
      en: "MSc Artificial Intelligence Applications and Innovation · awarded with Distinction",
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
  },
  {
    period: { fr: "2021 à 2023", en: "2021 to 2023" },
    org: "Collège Stanislas",
    place: { fr: "Paris", en: "Paris, France" },
    role: {
      fr: "Classe préparatoire PCSI/PSI (mathématiques, physique)",
      en: "Classe préparatoire PCSI/PSI (mathematics, physics)",
    },
  },
];

const SUBHEAD = "text-xs uppercase tracking-widest text-muted font-semibold mb-7";

function Timeline({ entries }: { entries: Entry[] }) {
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
            <h4 className="text-lg font-semibold text-text tracking-tight">
              {e.org}
              <span className="font-normal text-muted text-base"> · {pick(e.place)}</span>
            </h4>
            <p className="text-[15px] text-muted-strong mt-1">{pick(e.role)}</p>
            {e.detail && (
              <p className="text-[15px] text-muted leading-relaxed mt-3 max-w-[68ch] text-pretty">{pick(e.detail)}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Experience and education, side by side on wide screens. */
export function PortfolioJourney() {
  const { pick } = useLang();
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
            eyebrow={pick({ fr: "Parcours", en: "Background" })}
            title={pick({
              fr: "Ingénieur IA de formation, au contact du client par choix.",
              en: "An AI engineer by training, client-facing by choice.",
            })}
          />
        </FadeIn>
        <FadeIn delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-14">
            <div className="lg:col-span-7">
              <h3 className={SUBHEAD}>{pick({ fr: "Expérience", en: "Experience" })}</h3>
              <Timeline entries={EXPERIENCE} />
            </div>
            <div className="lg:col-span-5">
              <h3 className={SUBHEAD}>{pick({ fr: "Formation", en: "Education" })}</h3>
              <Timeline entries={EDUCATION} />
              <h3 className={`${SUBHEAD} mt-14`}>{pick({ fr: "Compétences", en: "Skills" })}</h3>
              <ul className="flex flex-wrap gap-2">
                {[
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
                ].map((s) => (
                  <li key={s} className="px-2.5 py-1 rounded text-xs font-mono text-muted-strong bg-bg-elev border border-border/60">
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
      </div>
    </section>
  );
}
