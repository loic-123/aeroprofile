import {
  Activity,
  BellRing,
  CloudLightning,
  EyeOff,
  Footprints,
  GitCompareArrows,
  Info,
  Maximize2,
  MoveHorizontal,
  Network,
  RefreshCcw,
  Scale,
  Thermometer,
  TrendingUp,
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

function worldTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: MoveHorizontal,
          title: "Un bâton en équilibre",
          text: "L'agent pousse un chariot à gauche ou à droite pour garder un bâton debout. En cours de route, nous ajoutons du vent ou des rafales, nous doublons la gravité ou la longueur du bâton.",
          chip: "CartPole",
        },
        {
          icon: Footprints,
          title: "Une marche au bord du vide",
          text: "L'agent traverse une grille, case par case, en longeant une falaise. En cours de route, le sol devient glissant, le vent se lève ou la falaise s'étend.",
          chip: "CliffWalking",
        },
      ]
    : [
        {
          icon: MoveHorizontal,
          title: "A pole to balance",
          text: "The agent pushes a cart left or right to keep a pole upright. Along the way we add wind or gusts, or double the gravity or the length of the pole.",
          chip: "CartPole",
        },
        {
          icon: Footprints,
          title: "A walk along the edge",
          text: "The agent crosses a grid, square by square, beside a cliff. Along the way the floor turns slippery, the wind picks up or the cliff extends.",
          chip: "CliffWalking",
        },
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
        {
          icon: RefreshCcw,
          title: "Situer l'écart",
          text: "Il y a toujours un petit écart. 200 comparaisons témoins disent si celui-ci est banal ou rare.",
        },
        {
          icon: TrendingUp,
          title: "Parier",
          text: "Tous les 25 pas, chaque sonde parie que quelque chose a changé. Un écart rare la fait gagner, un écart banal la fait perdre.",
        },
        {
          icon: BellRing,
          title: "Alerter",
          text: "L'alarme sonne quand une sonde a assez gagné. Le seuil vise 5\u00a0% de fausses alarmes au plus.",
          tone: "accent",
        },
      ]
    : [
        { icon: GitCompareArrows, title: "Compare", text: "The last 100 observations, against a recording made in normal conditions." },
        {
          icon: RefreshCcw,
          title: "Place the gap",
          text: "There is always a small gap. 200 control comparisons tell whether this one is ordinary or rare.",
        },
        {
          icon: TrendingUp,
          title: "Bet",
          text: "Every 25 steps, each probe bets that something has changed. A rare gap makes it win, an ordinary one makes it lose.",
        },
        {
          icon: BellRing,
          title: "Raise the alarm",
          text: "The alarm sounds when a probe has won enough. The threshold aims for 5% false alarms at most.",
          tone: "accent",
        },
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
            ? "Un agent est un programme qui apprend à agir par essais et erreurs. Une fois en service, il n'apprend plus et applique ce qu'il sait. Si le monde change autour de lui, il continue comme avant, et rien ne prévient ceux qui comptent sur lui."
            : "An agent is a program that learns to act by trial and error. Once in service, it stops learning and applies what it knows. If the world changes around it, it carries on as before, and nothing warns the people who rely on it.",
          figure: <TileGrid tiles={problemTiles(fr)} />,
        },
        {
          title: fr ? "Deux petits mondes que l'on peut dérégler" : "Two small worlds we can disturb",
          lead: fr
            ? "Pour juger une alarme, il faut savoir exactement à quel moment les conditions ont changé. Nous avons donc travaillé en simulation, dans deux environnements classiques du domaine, et provoqué les changements nous-mêmes."
            : "To judge an alarm, you need to know exactly when conditions changed. So we worked in simulation, in two classic environments of the field, and caused the changes ourselves.",
          figure: <TileGrid tiles={worldTiles(fr)} columns={2} />,
        },
        {
          title: fr ? "Trois sondes, une seule alarme" : "Three probes, one alarm",
          lead: fr
            ? "Notre alarme compare ce que l'agent observe en ce moment avec un enregistrement fait quand tout allait bien. Trois sondes s'en chargent, et chacune pose sa propre question."
            : "Our alarm compares what the agent observes right now with a recording made when all was well. Three probes do the work, and each asks its own question.",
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
            ? "Les gains accumulés par une sonde servent de preuve\u00a0: plus ils montent, plus il est difficile de croire que rien n'a changé. Tant que tout va bien, la courbe descend. Après un changement, elle remonte et finit par atteindre le seuil. Dans le troisième essai, la gravité a doublé et la courbe ne réagit pas."
            : "What a probe has won so far serves as evidence: the higher it climbs, the harder it is to believe that nothing has changed. While all is well, the curve goes down. After a change, it climbs back and ends up reaching the threshold. In the third run, gravity has doubled and the curve does not react.",
          figure: <EvidenceCharts fr={fr} />,
        },
        {
          title: fr ? "Cinq changements vus, deux manqués" : "Five changes caught, two missed",
          lead: fr
            ? "Chaque barre donne la part des 50 essais où l'alarme a sonné. Elle ne sonne jamais quand on double la gravité ou la longueur du bâton. L'agent rattrape peut-être si bien le bâton que ses observations restent normales, mais nous ne l'avons pas démontré."
            : "Each bar is the share of the 50 runs in which the alarm sounded. It never sounds when gravity or the length of the pole is doubled. The agent may recover the pole so well that its observations stay normal, but we did not prove it.",
          figure: <ShareBars format={(n) => (fr ? `${n}\u00a0%` : `${n}%`)} rows={detectionRows(fr)} />,
        },
        {
          title: fr ? "Notre idée de départ était fausse" : "Our founding idea was wrong",
          lead: fr
            ? "Nous pensions que chaque sonde reconnaîtrait son type de changement, et que l'alarme dirait ainsi où chercher la panne. Ce n'est pas ce que montrent les essais. Les trois sondes se complètent bien pour détecter, mais savoir laquelle a sonné ne dit pas ce qui a changé."
            : "We thought each probe would recognise its own type of change, so that the alarm would tell where to look for the fault. The runs do not show that. The three probes complement each other well for detection, but knowing which one fired does not tell what changed.",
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
                  "Pour les comparaisons témoins, nous mélangions les observations. Or deux instants voisins se ressemblent, et le mélange efface ce lien\u00a0: les vraies données paraissaient toujours anormales.",
                  "Nous faisons maintenant tourner la séquence, ce qui garde son ordre. Les fausses alarmes tombent entre 0 et 2\u00a0%.",
                ],
              },
              {
                icon: EyeOff,
                title: "Ce que MSSD rate",
                points: [
                  "Un simple décalage des valeurs dans CartPole\u00a0: 0\u00a0% de détection, contre 90\u00a0% pour un test statistique classique, le MMD.",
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
                  "For the control comparisons, we were shuffling the observations. But two neighbouring moments look alike, and shuffling erases that link: the real data always seemed abnormal.",
                  "We now rotate the sequence, which keeps its order. False alarms fall to between 0 and 2%.",
                ],
              },
              {
                icon: EyeOff,
                title: "What MSSD misses",
                points: [
                  "A plain offset of the values in CartPole: 0% detection, against 90% for a standard statistical test, MMD.",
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
