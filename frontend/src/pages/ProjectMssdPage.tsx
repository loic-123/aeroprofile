import {
  Activity,
  BellRing,
  CloudLightning,
  EyeOff,
  GitCompareArrows,
  Info,
  Maximize2,
  Network,
  RefreshCcw,
  Scale,
  Sigma,
  Thermometer,
  Users,
  Wind,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { DriftAccent } from "../components/portfolio/accents";
import { FigureNote, Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { EvidenceCharts, ProbeMatrix, ShareBars } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        { icon: Thermometer, title: "Un capteur dérive", text: "L'agent reçoit des valeurs un peu fausses et les croit." },
        { icon: Wind, title: "Le vent se lève", text: "La même action ne produit plus le même effet." },
        { icon: CloudLightning, title: "Un cas rare survient", text: "Une situation extrême, jamais rencontrée à l'entraînement." },
      ]
    : [
        { icon: Thermometer, title: "A sensor drifts", text: "The agent receives slightly wrong values and trusts them." },
        { icon: Wind, title: "The wind picks up", text: "The same action no longer has the same effect." },
        { icon: CloudLightning, title: "A rare case occurs", text: "An extreme situation, never met during training." },
      ];
}

function probeTiles(fr: boolean): Tile[] {
  return fr
    ? [
        { icon: Activity, title: "Le corps", text: "Les valeurs habituelles ont-elles bougé\u00a0?", chip: "Kolmogorov-Smirnov" },
        { icon: Maximize2, title: "Les extrêmes", text: "Y a-t-il de nouvelles valeurs extrêmes\u00a0?", chip: "CVaR à 95\u00a0%" },
        {
          icon: Network,
          title: "La structure",
          text: "Les variables évoluent-elles encore ensemble comme avant\u00a0?",
          chip: "corrélations",
        },
      ]
    : [
        { icon: Activity, title: "The body", text: "Have the usual values moved?", chip: "Kolmogorov-Smirnov" },
        { icon: Maximize2, title: "The tail", text: "Are there new extreme values?", chip: "CVaR at 95%" },
        { icon: Network, title: "The structure", text: "Do the variables still move together as before?", chip: "correlations" },
      ];
}

function steps(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: GitCompareArrows,
          title: "Comparer",
          text: "Les 100 dernières observations, face à un enregistrement en conditions normales.",
        },
        { icon: RefreshCcw, title: "Situer l'écart", text: "200 rotations de la séquence disent si cet écart est banal ou rare." },
        { icon: Sigma, title: "Accumuler la preuve", text: "Tous les 25 pas, chaque sonde ajoute ou retire de la preuve." },
        {
          icon: BellRing,
          title: "Alerter",
          text: "Au-delà d'un seuil fixé pour 5\u00a0% de fausses alarmes au plus.",
          tone: "accent",
        },
      ]
    : [
        { icon: GitCompareArrows, title: "Compare", text: "The last 100 observations, against a recording made in normal conditions." },
        { icon: RefreshCcw, title: "Place the gap", text: "200 rotations of the sequence tell whether that gap is ordinary or rare." },
        { icon: Sigma, title: "Accumulate evidence", text: "Every 25 steps, each probe adds or removes evidence." },
        { icon: BellRing, title: "Raise the alarm", text: "Above a threshold set for 5% false alarms at most.", tone: "accent" },
      ];
}

function detectionRows(fr: boolean) {
  const rows: [string, string, string, number][] = [
    ["Falaise étendue", "Extended cliff", "CliffWalking", 100],
    ["Sol glissant", "Slippery floor", "CliffWalking", 100],
    ["Vent", "Wind", "CliffWalking", 100],
    ["Vent constant", "Constant wind", "CartPole", 100],
    ["Rafales", "Gusts", "CartPole", 100],
    ["Gravité doublée", "Doubled gravity", "CartPole", 0],
    ["Bâton deux fois plus long", "Pole twice as long", "CartPole", 0],
  ];
  return rows.map(([f, e, note, value]) => ({ label: fr ? f : e, note, value }));
}

/**
 * MSSD (/projets/mssd): a shift detector for deployed reinforcement-learning
 * agents, a team project at Imperial. The comparison printed in the report
 * stopped its baseline early, so the page only quotes the case where the
 * baseline is better, which that stop does not affect.
 */
export function ProjectMssdPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      visual={<DriftAccent />}
      eyebrow={fr ? "Recherche · sûreté de l'IA" : "Research · AI safety"}
      title="MSSD"
      tags={
        fr
          ? ["Python", "Apprentissage par renforcement", "DQN", "Tests séquentiels", "E-values", "Bootstrap"]
          : ["Python", "Reinforcement learning", "DQN", "Sequential testing", "E-values", "Bootstrap"]
      }
      tagline={
        fr
          ? "Une alarme pour les agents d'IA déployés\u00a0: elle surveille ce que l'agent observe et prévient quand le monde ne ressemble plus à celui de son entraînement."
          : "An alarm for deployed AI agents: it watches what the agent observes and warns when the world no longer looks like the one it was trained in."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Idée de départ, code et expériences, en équipe de 3" },
              { label: "Contexte", value: "Cours de ML pour les décisions critiques, Imperial College London" },
              { label: "Période", value: "Février et mars 2026" },
              { label: "État", value: "Terminé" },
            ]
          : [
              { label: "Role", value: "Original idea, code and experiments, in a team of 3" },
              { label: "Context", value: "ML for safety-critical decisions course, Imperial College London" },
              { label: "Period", value: "February and March 2026" },
              { label: "Status", value: "Completed" },
            ]
      }
      stats={
        fr
          ? [
              { value: "23 100", label: "essais simulés, 50 par condition" },
              { value: "0 à 2\u00a0%", label: "de fausses alarmes quand rien ne change" },
              { value: "5 sur 7", label: "changements d'environnement détectés à chaque essai, à leur niveau maximal" },
            ]
          : [
              { value: "23,100", label: "simulated runs, 50 per condition" },
              { value: "0 to 2%", label: "false alarms when nothing changes" },
              { value: "5 of 7", label: "environment changes caught on every run, at their strongest level" },
            ]
      }
      overview={[
        {
          title: fr ? "Un agent déployé ne sait pas que le monde a changé" : "A deployed agent does not know the world has changed",
          lead: fr
            ? "Une fois entraîné, l'agent est figé. Si les conditions changent, il continue d'agir comme si de rien n'était."
            : "Once trained, the agent is frozen. If conditions change, it carries on as if nothing had happened.",
          figure: <TileGrid tiles={problemTiles(fr)} />,
        },
        {
          title: fr ? "Trois sondes, une seule alarme" : "Three probes, one alarm",
          lead: fr
            ? "Chaque sonde pose une question différente aux observations. La preuve s'accumule, et l'alarme sonne quand l'une d'elles en a réuni assez."
            : "Each probe asks the observations a different question. Evidence builds up, and the alarm sounds when one of them has gathered enough.",
          figure: (
            <>
              <TileGrid tiles={probeTiles(fr)} />
              <div className="mt-4">
                <Sheet>
                  <StepLine steps={steps(fr)} />
                </Sheet>
              </div>
            </>
          ),
        },
        {
          title: fr ? "Quand la preuve monte, l'alarme sonne" : "When the evidence rises, the alarm sounds",
          lead: fr
            ? "Tant que rien ne change, la preuve descend. Après un changement, elle remonte jusqu'au seuil, sauf quand les observations gardent l'air normal."
            : "As long as nothing changes, the evidence goes down. After a change it climbs to the threshold, unless the observations still look normal.",
          figure: <EvidenceCharts fr={fr} />,
        },
        {
          title: fr ? "Cinq changements vus, deux manqués" : "Five changes caught, two missed",
          lead: fr
            ? "Doubler la gravité ou la longueur du bâton ne déclenche jamais l'alarme. L'agent compense peut-être si bien que ses observations restent normales, mais nous ne l'avons pas démontré."
            : "Doubling gravity or the pole's length never triggers the alarm. The agent may compensate so well that its observations stay normal, but we did not prove it.",
          figure: <ShareBars format={(n) => (fr ? `${n}\u00a0%` : `${n}%`)} rows={detectionRows(fr)} />,
        },
        {
          title: fr ? "Notre idée de départ était fausse" : "Our founding idea was wrong",
          lead: fr
            ? "Chaque sonde devait reconnaître son type de changement, et donc nommer le problème. Elles se complètent bien pour détecter, mais celle qui sonne ne dit pas ce qui a changé."
            : "Each probe was meant to recognise its own type of change, and so to name the problem. They complement each other well for detection, but the one that fires does not tell what changed.",
          figure: (
            <>
              <ProbeMatrix fr={fr} />
              <FigureNote icon={Info}>
                {fr
                  ? "La sonde de structure, d'abord écartée de l'alarme, est finalement la seule à voir le vent dans CliffWalking."
                  : "The structure probe, first left out of the alarm, turned out to be the only one that sees the wind in CliffWalking."}
              </FigureNote>
            </>
          ),
        },
      ]}
      hood={
        fr
          ? [
              {
                icon: RefreshCcw,
                title: "L'alarme qui sonnait toujours",
                points: [
                  "Les premières versions alertaient sur 85 à 100\u00a0% des essais sans aucun changement.",
                  "Cause\u00a0: mélanger les observations détruit le lien entre deux instants voisins.",
                  "Correction\u00a0: faire tourner la séquence au lieu de la mélanger. Les fausses alarmes tombent entre 0 et 2\u00a0%.",
                ],
              },
              {
                icon: EyeOff,
                title: "Ce que MSSD rate",
                points: [
                  "Un simple décalage des valeurs dans CartPole\u00a0: 0\u00a0% de détection, contre 90\u00a0% pour un test MMD classique.",
                  "Ajouter l'action de l'agent aux observations devait aider. Les fausses alarmes dépassent alors 90\u00a0% dans 12 cas sur 14.",
                ],
              },
              {
                icon: Scale,
                title: "Limites",
                points: [
                  "Deux environnements d'école, un seul agent entraîné dans chacun, des changements brusques.",
                  "Au niveau maximal, l'alarme sonne en moyenne 220 à 600 pas après le changement\u00a0: ce n'est pas un arrêt d'urgence.",
                ],
              },
              {
                icon: Users,
                title: "Ma part",
                points: [
                  "L'idée de départ, la base de code, la chaîne d'expériences et la plupart des essais.",
                  "Des corrections statistiques décisives et l'essentiel du texte du rapport viennent d'un autre membre de l'équipe.",
                ],
              },
            ]
          : [
              {
                icon: RefreshCcw,
                title: "The alarm that always rang",
                points: [
                  "The first versions raised an alarm on 85 to 100% of runs where nothing had changed.",
                  "Cause: shuffling the observations destroys the link between neighbouring moments.",
                  "Fix: rotate the sequence instead of shuffling it. False alarms fall to between 0 and 2%.",
                ],
              },
              {
                icon: EyeOff,
                title: "What MSSD misses",
                points: [
                  "A plain offset of the values in CartPole: 0% detection, against 90% for a standard MMD test.",
                  "Adding the agent's action to the observations was meant to help. False alarms then exceed 90% in 12 cases out of 14.",
                ],
              },
              {
                icon: Scale,
                title: "Limits",
                points: [
                  "Two teaching environments, one trained agent in each, sudden changes only.",
                  "At the strongest level, the alarm sounds 220 to 600 steps after the change on average: this is not an emergency stop.",
                ],
              },
              {
                icon: Users,
                title: "My part",
                points: [
                  "The original idea, the code base, the experiment pipeline and most of the runs.",
                  "Decisive statistical fixes and most of the report's text came from another member of the team.",
                ],
              },
            ]
      }
    />
  );
}
