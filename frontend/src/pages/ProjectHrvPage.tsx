import {
  Activity,
  AudioWaveform,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  CircleHelp,
  Container,
  EyeOff,
  Hash,
  HeartPulse,
  Layers,
  Library,
  ListChecks,
  MessageSquareText,
  Send,
  Stethoscope,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import {
  FigureNote,
  Sheet,
  StepLine,
  TileGrid,
  type StepItem,
  type Tile,
} from "../components/portfolio/ProjectBlocks";

interface Props {
  onBack: () => void;
}

/** What a wearable's morning status leaves unsaid. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: CircleHelp,
          title: "Quelle branche est en cause\u00a0?",
          text: "Le statut n'explique jamais quelle branche du système nerveux autonome est en cause.",
        },
        {
          icon: EyeOff,
          title: "Sur quelles données\u00a0?",
          text: "Il ne dit pas non plus sur quelles données précises le verdict repose.",
        },
        {
          icon: Users,
          title: "Une formule générique",
          text: "Souvent, elle n'est pas calibrée sur l'individu.",
        },
      ]
    : [
        {
          icon: CircleHelp,
          title: "Which branch is responsible?",
          text: "The status never explains which branch of the autonomic nervous system is responsible.",
        },
        {
          icon: EyeOff,
          title: "On what data?",
          text: "Nor does it say on what data the verdict rests.",
        },
        {
          icon: Users,
          title: "A generic formula",
          text: "Often, it is not calibrated to the individual.",
        },
      ];
}

/** The analysis of one test, from the recording to the explanation. */
function analysisSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: HeartPulse, title: "Un enregistrement RR", text: "Polar H10, Garmin, Polar Flow ou HRV4Training." },
        { icon: AudioWaveform, title: "Le signal décomposé", text: "Domaines temporel, fréquentiel et non-linéaire." },
        {
          icon: Stethoscope,
          title: "Les métriques orthostatiques",
          text: "Des métriques cliniques qu'aucun outil grand public n'expose.",
        },
        { icon: ListChecks, title: "La fatigue classée", text: "Selon la typologie Schmitt, en 4 types." },
        {
          icon: MessageSquareText,
          title: "Le résultat expliqué",
          text: "En langage clair, par une IA soumise à des garde-fous do-no-harm.",
        },
      ]
    : [
        { icon: HeartPulse, title: "An RR recording", text: "Polar H10, Garmin, Polar Flow or HRV4Training." },
        { icon: AudioWaveform, title: "The signal decomposed", text: "Time, frequency and non-linear domains." },
        {
          icon: Stethoscope,
          title: "The orthostatic metrics",
          text: "Clinical metrics no consumer tool exposes.",
        },
        { icon: ListChecks, title: "Fatigue classified", text: "With the 4-type Schmitt typology." },
        {
          icon: MessageSquareText,
          title: "The result explained",
          text: "In plain language, by an AI bound by do-no-harm guardrails.",
        },
      ];
}

/** The daily push to intervals.icu, with nobody opening the app. */
function automationSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: CalendarClock,
          title: "Lire les données wellness",
          text: "Un planificateur embarqué (APScheduler) les interroge plusieurs fois par jour.",
        },
        {
          icon: Hash,
          title: "Comparer les hash",
          text: "Le score n'est recalculé que lorsque les métriques ont changé.",
        },
        {
          icon: Send,
          title: "Écrire sur intervals.icu",
          text: "Dans un champ que l'on peut tracer dans les tendances de l'athlète.",
        },
      ]
    : [
        {
          icon: CalendarClock,
          title: "Read the wellness data",
          text: "An embedded scheduler (APScheduler) polls it several times a day.",
        },
        {
          icon: Hash,
          title: "Compare the hashes",
          text: "The score is recomputed only when the metrics have changed.",
        },
        {
          icon: Send,
          title: "Write to intervals.icu",
          text: "In a field that can be charted in the athlete's trends.",
        },
      ];
}

interface ScoreCopy {
  zone: string;
  blocks: { name: string; weight: number; text: string }[];
  z: string;
  zNote: string;
  score: string;
  scoreNote: string;
}

const SCORE: Record<"fr" | "en", ScoreCopy> = {
  fr: {
    zone: "Un z-score par bloc",
    blocks: [
      {
        name: "Autonome",
        weight: 35,
        text: "HRV nocturne (rMSSD) et FC de repos, moyennés en un facteur unique pour éviter le double comptage (corrélation mesurée\u00a0: −0,79). Plafond anti-saturation vagale.",
      },
      {
        name: "Perceptuel",
        weight: 40,
        text: "Fatigue et courbatures, en écart à la moyenne 14 jours. Le bloc au poids le plus fort.",
      },
      { name: "Sommeil", weight: 15, text: "Durée, score et qualité, en pénalité seule." },
      { name: "Test ortho", weight: 10, text: "Le readiness du test du matin, quand il existe." },
    ],
    z: "Z-score global",
    zNote: "Standardisé contre la distribution des 90 derniers jours de l'athlète.",
    score: "Score de 0 à 100",
    scoreNote: "50 est sa journée médiane.",
  },
  en: {
    zone: "One z-score per block",
    blocks: [
      {
        name: "Autonomic",
        weight: 35,
        text: "Nocturnal HRV (rMSSD) and resting HR, averaged into a single factor to avoid double-counting (measured correlation: −0.79). Vagal-saturation cap.",
      },
      {
        name: "Perceptual",
        weight: 40,
        text: "Fatigue and soreness, as deviation from the 14-day mean. The highest-weighted block.",
      },
      { name: "Sleep", weight: 15, text: "Duration, score and quality, penalty-only." },
      { name: "Ortho test", weight: 10, text: "The morning test's readiness, when present." },
    ],
    z: "Global z-score",
    zNote: "Standardised against the athlete's last 90 days.",
    score: "Score from 0 to 100",
    scoreNote: "50 is their median day.",
  },
};

/** The composite score: four weighted blocks, one z-score, one 0-100 scale. */
function HrvScore({ fr }: { fr: boolean }) {
  const c = SCORE[fr ? "fr" : "en"];
  return (
    <Sheet>
      <Zone label={c.zone} className="px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
        {/* The weights at a glance; each card states its own figure. */}
        <div aria-hidden className="mb-3 flex h-2 gap-1">
          {c.blocks.map((b) => (
            <span key={b.name} style={{ flexGrow: b.weight }} className="basis-0 rounded-full bg-primary/70" />
          ))}
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {c.blocks.map(({ name, weight, text }) => (
            <li key={name} className="rounded-xl border border-border-strong/70 bg-panel px-4 py-4 shadow-e1">
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-[15px] font-semibold leading-snug text-text">{name}</span>
                <span className="whitespace-nowrap font-display text-2xl tracking-tight text-primary">
                  {fr ? `${weight}\u00a0%` : `${weight}%`}
                </span>
              </p>
              <p className="mt-2 text-[13px] leading-snug text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Zone>
      <VArrow className="h-9" />
      <div className="mx-auto grid max-w-[820px] gap-y-0 lg:grid-cols-[1fr_110px_1fr] lg:items-stretch">
        <Block title={c.z} note={c.zNote} />
        <HArrow className="px-2 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <Block tone="claude" title={c.score} note={c.scoreNote} />
      </div>
    </Sheet>
  );
}

/**
 * Dedicated project page for HRV Analysis (aeroprofile.cc/projets/hrv).
 * The composite availability score is the flagship section: the strongest
 * data-science story of the project (literature review, z-score model,
 * validation, automated intervals.icu push). Each section is a claim, one
 * line and a visual: no paragraphs.
 */
export function ProjectHrvPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const visual = (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="hrv-grad-page" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="rgb(var(--c-primary))" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M0 65 L60 65 L78 30 L96 100 L114 48 L132 82 L150 65 L210 65 L228 18 L246 112 L264 40 L282 88 L300 65 L360 65 L378 40 L396 95 L414 55 L432 78 L450 65 L510 65 L528 35 L546 100 L564 55 L582 80 L600 65"
        stroke="url(#hrv-grad-page)"
        strokeWidth="1.75"
        fill="none"
      />
    </svg>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://hrv.aeroprofile.cc/"
      visual={visual}
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        {
          src: "/portfolio/shot-hrv.webp",
          alt: fr ? "Page d'accueil de HRV Analysis avec un exemple de test\u00a0: score de 78 sur 100, statut prêt" : "HRV Analysis home page with a sample test: score of 78 out of 100, status ready",
          width: 1264,
          height: 790,
        },
      ]}
      eyebrow={fr ? "Projet · physiologie & data science" : "Project · physiology & data science"}
      title="HRV Analysis"
      tags={
        fr
          ? ["Python", "FastAPI", "React", "Traitement du signal", "Z-scores", "API Claude", "APScheduler"]
          : ["Python", "FastAPI", "React", "Signal processing", "Z-scores", "Claude API", "APScheduler"]
      }
      tagline={
        fr
          ? "Analyser le système nerveux autonome à partir d'un test orthostatique de variabilité cardiaque, et en dériver un score de disponibilité à l'entraînement, construit à partir d'une revue de littérature, vérifié sur 115 jours de données réelles et envoyé chaque jour sur intervals.icu."
          : "Analyse the autonomic nervous system from an orthostatic heart-rate-variability test, and derive a training-availability score, built from a literature review, checked on 115 days of real data and sent to intervals.icu every day."
      }
      facts={
        fr
          ? [
              { label: "Contexte", value: "Projet personnel" },
              { label: "Période", value: "Depuis mai 2026" },
              { label: "État", value: "En production" },
            ]
          : [
              { label: "Context", value: "Personal project" },
              { label: "Period", value: "Since May 2026" },
              { label: "Status", value: "In production" },
            ]
      }
      stats={
        fr
          ? [
              { value: "0,91", label: "d'AUC pour discriminer les jours de fatigue avérée" },
              { value: "115", label: "jours de données réelles sur lesquels le score a été testé" },
              { value: "0-100", label: "l'échelle du score\u00a0: 50 est la journée médiane de l'athlète" },
            ]
          : [
              { value: "0.91", label: "AUC for discriminating days of proven fatigue" },
              { value: "115", label: "days of real data the score was tested on" },
              { value: "0-100", label: "the score's scale: 50 is the athlete's median day" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Un statut chaque matin, sans explication",
                lead: (
                  <>
                    Les montres connectées affichent «&nbsp;rouge / vert&nbsp;». Un athlète d'endurance a besoin d'une
                    réponse transparente et adaptée à sa propre physiologie.
                  </>
                ),
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "D'un enregistrement RR à une explication en clair",
                lead: "L'application part d'un enregistrement des intervalles RR et rend un résultat expliqué en langage clair.",
                figure: (
                  <>
                    <Sheet>
                      <StepLine steps={analysisSteps(true)} />
                    </Sheet>
                    <FigureNote icon={BookOpen}>
                      Chaque seuil cite un article scientifique publié, là où les scores des montres connectées restent
                      propriétaires.
                    </FigureNote>
                  </>
                ),
              },
            ]
          : [
              {
                title: "A status every morning, with no explanation",
                lead: (
                  <>
                    Wearables show "red / green". An endurance athlete needs an answer that is transparent and
                    tailored to their own physiology.
                  </>
                ),
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "From an RR recording to a plain-language explanation",
                lead: "The app starts from an RR-interval recording and returns a result explained in plain language.",
                figure: (
                  <>
                    <Sheet>
                      <StepLine steps={analysisSteps(false)} />
                    </Sheet>
                    <FigureNote icon={BookOpen}>
                      Every threshold cites a published paper, whereas wearables' scores remain proprietary.
                    </FigureNote>
                  </>
                ),
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Score composite de disponibilité",
                lead: (
                  <>
                    Un score quotidien répond à «&nbsp;aujourd'hui, mon organisme peut-il encaisser une séance
                    dure&nbsp;?&nbsp;». Il réunit quatre blocs, chacun converti en z-score contre la baseline glissante
                    individuelle de l'athlète et non contre des seuils de population.
                  </>
                ),
                figure: (
                  <>
                    <HrvScore fr />
                    <FigureNote icon={BadgeCheck} tone="primary">
                      Sur 115 jours de données réelles, le score atteint une AUC de 0,91 pour discriminer les jours de
                      fatigue avérée. Il converge avec le score propriétaire de l'appareil, et il reste calculable
                      chaque jour et auditable ligne à ligne.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Automatisation de bout en bout",
                lead: "Le score est calculé et envoyé chaque jour sur intervals.icu, sans que personne ouvre l'application.",
                figure: (
                  <Sheet>
                    <StepLine steps={automationSteps(true)} />
                  </Sheet>
                ),
              },
            ]
          : [
              {
                title: "Composite availability score",
                lead: (
                  <>
                    A daily score answers "can my body absorb a hard session today?". It combines four blocks, each
                    converted to a z-score against the athlete's individual rolling baseline and not against
                    population thresholds.
                  </>
                ),
                figure: (
                  <>
                    <HrvScore fr={false} />
                    <FigureNote icon={BadgeCheck} tone="primary">
                      On 115 days of real data, the score reaches an AUC of 0.91 for discriminating days of proven
                      fatigue. It converges with the device's proprietary score, and it remains computable every day
                      and auditable line by line.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "End-to-end automation",
                lead: "The score is computed and sent to intervals.icu every day, with nobody opening the app.",
                figure: (
                  <Sheet>
                    <StepLine steps={automationSteps(false)} />
                  </Sheet>
                ),
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Library,
                title: "Un score parti d'une revue de littérature",
                points: [
                  "Saw 2016\u00a0: la supériorité du subjectif.",
                  "Plews-Buchheit\u00a0: la moyenne glissante de HRV.",
                  "Impellizzeri\u00a0: le rejet de l'ACWR.",
                  "Schmitt\u00a0: la typologie de fatigue.",
                ],
              },
              {
                icon: Activity,
                title: "Pipeline de traitement du signal",
                points: [
                  "Correction d'artefacts RR (Lipponen-Tarvainen) et analyse fréquentielle par Welch.",
                  "Détection de saturation parasympathique, pour les athlètes à FC très basse dont le rMSSD plafonne.",
                  "Baseline personnelle 60 jours, avec bandes de normalité.",
                  "Surmenage non-fonctionnel détecté par effondrement du coefficient de variation.",
                ],
              },
              {
                icon: Layers,
                title: "Architecture",
                points: [
                  "Backend FastAPI + SQLAlchemy async + Postgres, pipeline HRV en NumPy/SciPy.",
                  "Frontend React + Vite.",
                  "Interprétation IA en streaming via l'API Claude, avec budget mensuel et quota quotidien.",
                ],
              },
              {
                icon: Container,
                title: "Intégration et déploiement",
                points: [
                  "Intégration bidirectionnelle intervals.icu, clé API chiffrée au repos par Fernet.",
                  "Déploiement Docker + Traefik, CI/CD GitHub Actions.",
                  "Multi-utilisateurs, avec profils athlète et coach.",
                ],
              },
            ]
          : [
              {
                icon: Library,
                title: "A score that started with a literature review",
                points: [
                  "Saw 2016: the primacy of subjective measures.",
                  "Plews-Buchheit: the rolling HRV average.",
                  "Impellizzeri: rejecting ACWR.",
                  "Schmitt: the fatigue typology.",
                ],
              },
              {
                icon: Activity,
                title: "Signal-processing pipeline",
                points: [
                  "RR artefact correction (Lipponen-Tarvainen) and Welch frequency analysis.",
                  "Parasympathetic-saturation detection, for very-low-HR athletes whose rMSSD plateaus.",
                  "A 60-day personal baseline, with normality bands.",
                  "Non-functional overreaching detected via CV collapse.",
                ],
              },
              {
                icon: Layers,
                title: "Architecture",
                points: [
                  "FastAPI + async SQLAlchemy + Postgres backend, HRV pipeline in NumPy/SciPy.",
                  "React + Vite frontend.",
                  "Streaming AI interpretation via the Claude API, with a monthly budget and daily quota.",
                ],
              },
              {
                icon: Container,
                title: "Integration and deployment",
                points: [
                  "Bidirectional intervals.icu integration, API key encrypted at rest with Fernet.",
                  "Docker + Traefik deployment, GitHub Actions CI/CD.",
                  "Multi-user, with athlete and coach profiles.",
                ],
              },
            ]
      }
    />
  );
}
