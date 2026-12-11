import { BookOpen, CodeXml, Combine, Container, FileUp, Filter, Gauge, Layers, Lock, Sigma, Target, Wind } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";

interface Props {
  onBack: () => void;
}

/** Why CdA matters, and why almost nobody can measure it. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Wind,
          title: "La traînée domine à vitesse élevée",
          text: "Elle devient de loin la principale résistance à vaincre en cyclisme.",
        },
        {
          icon: Gauge,
          title: "La position fait toute la différence",
          text: "À watts égaux, la vitesse finale dépend de la position du cycliste.",
        },
        {
          icon: Lock,
          title: "Le mesurer est hors de portée",
          text: "Il faut normalement un vélodrome, un protocole contraignant ou un capteur embarqué coûteux.",
        },
      ]
    : [
        {
          icon: Wind,
          title: "Drag dominates at speed",
          text: "It becomes by far the main resistance to overcome in cycling.",
        },
        {
          icon: Gauge,
          title: "Position makes all the difference",
          text: "At equal watts, final speed depends on the rider's position.",
        },
        {
          icon: Lock,
          title: "Measuring it is out of reach",
          text: "It normally takes a velodrome, a demanding protocol or an expensive onboard sensor.",
        },
      ];
}

/** From the ride file to the CdA, as the user sees it. */
function steps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: FileUp, title: "Tu charges une sortie", text: "Un fichier .fit, .gpx ou .tcx." },
        {
          icon: Wind,
          title: "L'outil estime le vent et la traînée",
          text: "Les deux en même temps, à partir du bilan énergétique de la sortie.",
        },
        { icon: Target, title: "Tu reçois ton CdA", text: "Une estimation, avec un intervalle de confiance calibré." },
      ]
    : [
        { icon: FileUp, title: "You upload a ride", text: "A .fit, .gpx or .tcx file." },
        {
          icon: Wind,
          title: "The tool estimates wind and drag",
          text: "Both at once, from the ride's energy balance.",
        },
        { icon: Target, title: "You get your CdA", text: "An estimate, with a calibrated confidence interval." },
      ];
}

/** What is open: the method, the code, and what the tool is alone to combine. */
function openTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: BookOpen,
          title: "14 articles de méthode",
          text: "La méthodologie y est entièrement documentée.",
        },
        {
          icon: CodeXml,
          title: "Code open-source",
          text: "Le code est public, sur GitHub.",
        },
        {
          icon: Combine,
          title: "Vent et traînée, ensemble",
          text: "C'est le seul outil open-source qui combine estimation du vent par problème inverse et calcul de la traînée.",
        },
      ]
    : [
        {
          icon: BookOpen,
          title: "14 methodology articles",
          text: "The methodology is fully documented there.",
        },
        {
          icon: CodeXml,
          title: "Open-source code",
          text: "The code is public, on GitHub.",
        },
        {
          icon: Combine,
          title: "Wind and drag, together",
          text: "It is the only open-source tool that combines inverse-problem wind estimation with drag computation.",
        },
      ];
}

interface SolverCopy {
  ride: string;
  rideNote: string;
  meteoNote: string;
  solver: string;
  both: string;
  bothNote: string;
  priors: string;
  priorsNote: string;
  map: string;
  mapNote: string;
  caption: string;
}

const SOLVER: Record<"fr" | "en", SolverCopy> = {
  fr: {
    ride: "Les données de la sortie",
    rideNote: "Son bilan énergétique.",
    meteoNote: "Les prévisions météo servent de prior sur le vent.",
    solver: "Solveur bayésien",
    both: "Vent et traînée",
    bothNote: "Estimés simultanément\u00a0: fixer l'un pour estimer l'autre conduit systématiquement à un biais.",
    priors: "Priors gaussiens",
    priorsNote: "Sur le CdA, le Crr et le vent. Un facteur adaptatif règle leur poids face aux données.",
    map: "Maximum a posteriori",
    mapNote: "Une estimation robuste, même quand la sortie seule laisse plusieurs solutions plausibles.",
    caption:
      "La sortie et les prévisions Open-Meteo entrent dans le solveur, qui rend une estimation par maximum a posteriori.",
  },
  en: {
    ride: "The ride data",
    rideNote: "Its energy balance.",
    meteoNote: "Weather forecasts act as a prior on the wind.",
    solver: "Bayesian solver",
    both: "Wind and drag",
    bothNote: "Estimated simultaneously: pinning one to estimate the other systematically biases the result.",
    priors: "Gaussian priors",
    priorsNote: "On CdA, Crr and wind. An adaptive factor tunes how much they weigh against the data.",
    map: "Maximum a posteriori",
    mapNote: "A robust estimate, even when the ride alone leaves several plausible answers.",
    caption: "The ride and the Open-Meteo forecasts go into the solver, which returns a maximum-a-posteriori estimate.",
  },
};

/** The solver: what goes in, what it holds, what comes out. */
function AeroSolver({ fr }: { fr: boolean }) {
  const c = SOLVER[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <div className="mx-auto grid max-w-[1120px] gap-y-0 lg:grid-cols-[1fr_90px_1.25fr_90px_1fr] lg:items-center">
        <div className="grid gap-3">
          <Block title={c.ride} note={c.rideNote} />
          <Block tone="external" title="Open-Meteo" note={c.meteoNote} />
        </div>
        <HArrow className="px-2 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <Zone label={c.solver} className="px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <div className="grid gap-3">
            <Block title={c.both} note={c.bothNote} />
            <Block title={c.priors} note={c.priorsNote} />
          </div>
        </Zone>
        <HArrow className="px-2 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <Block tone="claude" title={c.map} note={c.mapNote} className="py-6" />
      </div>
    </Sheet>
  );
}

/**
 * Dedicated project page for AeroProfile (aeroprofile.cc/projets/aeroprofile).
 * Content is inline (not i18n-keyed) so that the two languages stay side by
 * side and easy to iterate; the surrounding chrome is translated. Each section
 * is a claim, one line and a visual: no paragraphs.
 */
export function ProjectAeroprofilePage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const visual = (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="ap-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="0" />
          <stop offset="50%" stopColor="rgb(var(--c-primary))" stopOpacity="0.9" />
          <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {[28, 52, 76, 100].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} Q150 ${y - 14 + i * 5} 300 ${y - 6 + i * 3} T600 ${y - 10 + i * 4}`}
          stroke="url(#ap-grad)"
          strokeWidth="1.5"
          fill="none"
          opacity={0.4 + i * 0.14}
        />
      ))}
    </svg>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://app.aeroprofile.cc/"
      repoUrl="https://github.com/loic-123/aeroprofile"
      visual={visual}
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        {
          src: "/portfolio/shot-aeroprofile.webp",
          alt: fr ? "Page d'accueil d'AeroProfile avec un exemple d'analyse : CdA de 0,284 m² et son intervalle de confiance" : "AeroProfile home page with a sample analysis: CdA of 0.284 m² and its confidence interval",
          width: 1264,
          height: 790,
        },
      ]}
      eyebrow={fr ? "Projet · aérodynamique cycliste" : "Project · cycling aerodynamics"}
      title="AeroProfile"
      tags={["Python", "FastAPI", "React", "SciPy", "Inférence bayésienne", "Problème inverse", "Docker"]}
      tagline={
        fr
          ? "Estimer le CdA (coefficient de traînée aérodynamique) d'un cycliste à partir de n'importe quelle sortie\u00a0: un simple fichier .fit suffit, sans vélodrome ni capteur dédié."
          : "Estimate a cyclist's CdA (aerodynamic drag area) from any ride: a single .fit file is enough, with no velodrome and no dedicated sensor."
      }
      stats={
        fr
          ? [
              { value: "3", label: "formats de fichier acceptés\u00a0: .fit, .gpx, .tcx" },
              { value: "14", label: "articles documentent toute la méthode" },
              { value: "0", label: "donnée de sortie stockée côté serveur" },
            ]
          : [
              { value: "3", label: "file formats accepted: .fit, .gpx, .tcx" },
              { value: "14", label: "articles document the whole methodology" },
              { value: "0", label: "ride data stored server-side" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le CdA pèse autant que la puissance",
                lead: "C'est le paramètre qui résume la traînée aérodynamique. Le mesurer reste inaccessible pour l'immense majorité des cyclistes.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "Un fichier de sortie, un CdA",
                lead: "Trois temps, sans vélodrome, sans conditions parfaites exigées et sans abonnement.",
                figure: (
                  <Sheet>
                    <StepLine steps={steps(true)} />
                  </Sheet>
                ),
              },
              {
                title: "Méthode et code, tout est ouvert",
                lead: "Tu peux lire comment le CdA est calculé, et le code qui le calcule.",
                figure: <TileGrid tiles={openTiles(true)} />,
              },
            ]
          : [
              {
                title: "CdA weighs as much as power",
                lead: "It is the single number that captures aerodynamic drag. Measuring it is out of reach for the vast majority of cyclists.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "One ride file, one CdA",
                lead: "Three steps, with no velodrome, no perfect conditions required and no subscription.",
                figure: (
                  <Sheet>
                    <StepLine steps={steps(false)} />
                  </Sheet>
                ),
              },
              {
                title: "Method and code, all in the open",
                lead: "You can read how the CdA is computed, and the code that computes it.",
                figure: <TileGrid tiles={openTiles(false)} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "Un solveur bayésien au centre, puis les filtres, la méta-analyse et le déploiement autour."
          : "A Bayesian solver at the centre, then the filters, the meta-analysis and the deployment around it."
      }
      technical={
        fr
          ? [
              {
                title: "Le cœur\u00a0: un solveur vent + traînée bayésien",
                lead: "Le vent et la traînée ne se séparent pas proprement dans les données d'une sortie. Le solveur estime donc les deux simultanément, régularisé par des priors gaussiens.",
                figure: <AeroSolver fr />,
              },
            ]
          : [
              {
                title: "The core: a Bayesian wind + drag solver",
                lead: "Wind and drag do not separate cleanly in ride data. So the solver estimates both simultaneously, regularised by Gaussian priors.",
                figure: <AeroSolver fr={false} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Sigma,
                title: "Méta-analyse multi-sorties à effets aléatoires",
                points: [
                  "Une seule sortie donne un CdA bruité.",
                  "DerSimonian-Laird, la même famille de méthodes qu'en épidémiologie, combine les sorties sans écraser les incertitudes.",
                  "Chaque sortie contribue à proportion de sa qualité\u00a0; le CdA global se resserre à mesure que les données s'accumulent.",
                ],
              },
              {
                icon: Filter,
                title: "Des filtres automatiques, tronçon par tronçon",
                points: [
                  "Écartés\u00a0: arrêts, basses vitesses, freinages et accélérations franches, virages serrés.",
                  "Écartés aussi\u00a0: pics de puissance aberrants, sauts GPS, portions en peloton.",
                  "Seuls les segments en régime stable et en air propre alimentent le solveur.",
                ],
              },
              {
                icon: Layers,
                title: "Architecture",
                points: [
                  "Backend FastAPI (Python 3.11+).",
                  "Pipeline de calcul en NumPy/SciPy.",
                  "Frontend React + Vite, servi par le même service.",
                ],
              },
              {
                icon: Container,
                title: "Déploiement",
                points: [
                  "Docker sur un VPS, avec Traefik et certificats Let's Encrypt automatiques.",
                  "CI/CD via GitHub Actions.",
                  "Aucune donnée de sortie stockée côté serveur\u00a0: le traitement est éphémère.",
                ],
              },
            ]
          : [
              {
                icon: Sigma,
                title: "Random-effects multi-ride meta-analysis",
                points: [
                  "A single ride yields a noisy CdA.",
                  "DerSimonian-Laird, the same family of methods used in epidemiology, combines rides without flattening the uncertainty.",
                  "Each ride contributes in proportion to its quality; the global CdA tightens as data accumulates.",
                ],
              },
              {
                icon: Filter,
                title: "Automatic filters, segment by segment",
                points: [
                  "Removed: stops, low speeds, hard braking and acceleration, sharp turns.",
                  "Also removed: aberrant power spikes, GPS jumps, drafting sections.",
                  "Only steady-state, clean-air segments feed the solver.",
                ],
              },
              {
                icon: Layers,
                title: "Architecture",
                points: [
                  "FastAPI backend (Python 3.11+).",
                  "Compute pipeline in NumPy/SciPy.",
                  "React + Vite frontend, served by the same service.",
                ],
              },
              {
                icon: Container,
                title: "Deployment",
                points: [
                  "Docker on a VPS, with Traefik and automatic Let's Encrypt certificates.",
                  "CI/CD via GitHub Actions.",
                  "No ride data stored server-side: processing is ephemeral.",
                ],
              },
            ]
      }
    />
  );
}
