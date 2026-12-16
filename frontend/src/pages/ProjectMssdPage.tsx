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
  Timer,
  TrendingUp,
  Users,
  Wind,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { DetectionMap, TrialClip, VersionMap } from "../components/portfolio/MssdFigures";
import { FigureNote, Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { DataTable, Formula, PaperLink } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { ProbeMatrix, ShareBars } from "../components/portfolio/ResearchFigures";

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

function debtRows(fr: boolean) {
  const rows: [string, string, number][] = [
    ["Changement au pas 250", "Change at step 250", 139],
    ["Changement au pas 1\u00a0000", "Change at step 1,000", 305],
    ["Changement au pas 2\u00a0500", "Change at step 2,500", 564],
  ];
  return rows.map(([f, e, value]) => ({ label: fr ? f : e, value }));
}

/**
 * MSSD (/projets/mssd): a shift detector for deployed reinforcement-learning
 * agents, a team project at Imperial. The comparison printed in the report
 * stopped its baseline early, so the page only quotes the case where the
 * baseline is better, which that stop does not affect, and says so next to
 * the report. The checks of December 2026 (calibration bug, evidence debt,
 * gravity) replay the project's own code: the page dates them.
 */
export function ProjectMssdPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      cover="/portfolio/shot-mssd.webp"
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
          title: fr ? "L'alarme, en direct" : "The alarm, live",
          lead: fr ? (
            <>
              <p>
                Voici deux essais de notre campagne, rejoués tels quels. En haut, le petit monde. En bas, ce que chaque sonde a
                accumulé comme preuve&nbsp;: plus la courbe monte, plus il est difficile de croire que rien n'a changé. Le trait
                vertical marque le moment où nous avons déréglé le monde.
              </p>
              <p className="mt-4">
                Tant que tout va bien, les courbes descendent, car les sondes parient pour rien et perdent un peu à chaque fois.
                Puis le monde change. Les paris commencent à gagner, une courbe remonte et l'alarme sonne quand elle atteint le
                seuil.
              </p>
            </>
          ) : (
            <>
              <p>
                Here are two runs of our campaign, replayed as they were. Above, the small world. Below, the evidence each probe
                has gathered: the higher the curve, the harder it is to believe that nothing has changed. The vertical line marks
                the moment we disturbed the world.
              </p>
              <p className="mt-4">
                While all is well, the curves go down, because the probes bet for nothing and lose a little each time. Then the
                world changes. The bets start to win, one curve climbs back, and the alarm sounds when it reaches the threshold.
              </p>
            </>
          ),
          figure: (
            <div className="space-y-6">
              <TrialClip clip="wind" fr={fr} legend />
              <TrialClip clip="slip" fr={fr} legend />
            </div>
          ),
        },
        {
          title: fr ? "Cinq changements vus, deux manqués" : "Five changes caught, two missed",
          lead: fr
            ? "Nous avons essayé sept changements, à trois niveaux de force, 50 fois chacun. À leur niveau le plus fort, cinq sont repérés à tous les coups. Les deux autres, la gravité et la longueur du bâton, ne le sont jamais."
            : "We tried seven changes, at three levels of strength, 50 times each. At their strongest, five are caught every time. The other two, gravity and the length of the pole, never are.",
          figure: <DetectionMap fr={fr} />,
        },
        {
          title: fr ? "La gravité double, et rien ne sonne" : "Gravity doubles, and nothing sounds",
          lead: fr ? (
            <>
              <p>
                C'est le résultat qui m'intrigue le plus. Dans le rapport, nous pensions que l'agent rattrapait si bien le bâton
                que ses observations restaient normales.
              </p>
              <p className="mt-4">
                Rejoués en décembre 2026, ces 50 essais racontent autre chose. L'agent souffre bel et bien&nbsp;: il tient 139 pas en
                moyenne, contre 170 avant, et c'est vrai dans chacun des 50 essais. Simplement, ce qu'il observe bouge trop peu
                pour des sondes qui ne regardent que 100 pas à la fois. Le changement coûte un cinquième de son endurance à
                l'agent, et notre alarme n'en voit rien.
              </p>
            </>
          ) : (
            <>
              <p>
                This is the result that puzzles me most. In the report, we thought the agent recovered the pole so well that its
                observations stayed normal.
              </p>
              <p className="mt-4">
                Replayed in December 2026, those 50 runs tell another story. The agent does suffer: it lasts 139 steps on average,
                against 170 before, and this holds in every one of the 50 runs. But what it observes moves too little for probes
                that only look at 100 steps at a time. The change costs the agent a fifth of its endurance, and our alarm sees
                none of it.
              </p>
            </>
          ),
          figure: <TrialClip clip="gravity" fr={fr} />,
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
        {
          title: fr ? "Le rapport complet" : "The full report",
          lead: fr
            ? "Quatorze pages en anglais, avec la démonstration, tous les réglages et les résultats de chaque version."
            : "Fourteen pages, with the proof, every setting and the results of each version.",
          figure: (
            <>
              <PaperLink
                href="/portfolio/papers/mssd-report.pdf"
                title="Multi-Scale Sequential Shift Detection for Deployed Reinforcement Learning Agents"
                meta={fr ? "Loïc Bouxirot, Paolo Salvetti, Henry Huang · mars 2026 · PDF, 14 pages, 0,4 Mo" : "Loïc Bouxirot, Paolo Salvetti, Henry Huang · March 2026 · PDF, 14 pages, 0.4 MB"}
                text={
                  fr
                    ? "Travail de cours rendu à Imperial College London, mis en page avec le modèle de la conférence NeurIPS. Il n'a pas été publié."
                    : "Coursework submitted at Imperial College London, typeset with the NeurIPS template. It has not been published."
                }
                action={fr ? "Lire le rapport" : "Read the report"}
              />
              <FigureNote icon={Info}>
                {fr
                  ? "Une erreur à connaître avant de le lire. Nos essais s'arrêtaient dès que MSSD sonnait, ce qui coupait aussi la méthode de comparaison, le MMD, avant qu'elle ait pu finir. Ses scores y sont donc trop bas. Je l'ai vu après coup\u00a0: laissé aller au bout, le MMD rattrape MSSD sur plusieurs changements."
                  : "One mistake to know about before reading. Our runs stopped as soon as MSSD fired, which also cut short the method we compared against, MMD, before it could finish. So its scores are too low. I noticed afterwards: left to run to the end, MMD catches up with MSSD on several changes."}
              </FigureNote>
            </>
          ),
        },
      ]}
      technicalLead={
        fr
          ? "La partie statistique, pour celles et ceux que ça intéresse\u00a0: ce que mesurent les sondes, comment un écart devient une preuve, et pourquoi on peut regarder en continu sans multiplier les fausses alarmes."
          : "The statistics, for those who want them: what the probes measure, how a gap becomes evidence, and why one can look continuously without piling up false alarms."
      }
      technical={[
        {
          title: fr ? "Ce que mesurent les trois sondes" : "What the three probes measure",
          lead: fr
            ? "R est un bloc de 100 observations normales, W les 100 dernières. Chaque sonde résume leur écart par un seul nombre."
            : "R is a block of 100 normal observations, W the last 100. Each probe sums up their gap in a single number.",
          figure: (
            <Formula
              terms={
                fr
                  ? [
                      { symbol: "corps", text: "plus grand écart entre les fonctions de répartition, sur la pire des variables (Kolmogorov-Smirnov)" },
                      { symbol: "extrêmes", text: "écart entre les moyennes des 5\u00a0% de valeurs les plus hautes, sur la première composante principale" },
                      { symbol: "structure", text: "norme de Frobenius de la différence entre les matrices de corrélation" },
                      { symbol: "F, v", text: "F est la fonction de répartition d'une variable, v la première composante de R et W réunis" },
                    ]
                  : [
                      { symbol: "body", text: "largest gap between the distribution functions, on the worst variable (Kolmogorov-Smirnov)" },
                      { symbol: "tail", text: "gap between the means of the highest 5% of values, on the first principal component" },
                      { symbol: "structure", text: "Frobenius norm of the difference between the correlation matrices" },
                      { symbol: "F, v", text: "F is the distribution function of a variable, v the first component of R and W together" },
                    ]
              }
            >
              <span className="block">
                <i>T</i>
                <sub>{fr ? "corps" : "body"}</sub> = max<sub>j</sub> sup<sub>z</sub> | <i>F</i>
                <sub>R,j</sub>(z) − <i>F</i>
                <sub>W,j</sub>(z) |
              </span>
              <span className="mt-3 block">
                <i>T</i>
                <sub>{fr ? "extrêmes" : "tail"}</sub> = | CVaR<sub>95</sub>(W<i>v</i>) − CVaR<sub>95</sub>(R<i>v</i>) |
              </span>
              <span className="mt-3 block">
                <i>T</i>
                <sub>structure</sub> = ‖ Corr(R) − Corr(W) ‖<sub>F</sub>
              </span>
            </Formula>
          ),
        },
        {
          title: fr ? "Du pari à l'alarme" : "From the bet to the alarm",
          lead: fr
            ? "Pour savoir si un écart est banal, on colle R et W bout à bout, on fait tourner la séquence 200 fois au hasard et on recalcule. Le rang de l'écart réel donne p, puis un gain e, qui vaut 1 en moyenne quand rien n'a changé. Personne ne peut s'enrichir durablement à un jeu équitable\u00a0: l'inégalité de Ville borne la probabilité que le capital atteigne un jour K/α. On peut donc regarder aussi souvent qu'on veut. La garantie demande que K soit au moins le nombre de sondes."
            : "To know whether a gap is ordinary, we join R and W end to end, rotate the sequence 200 times at random and compute it again. The rank of the real gap gives p, then a payoff e, whose mean is 1 when nothing has changed. Nobody gets rich for long in a fair game: Ville's inequality bounds the probability that the capital ever reaches K/α. So we can look as often as we like. The guarantee needs K to be at least the number of probes.",
          figure: (
            <>
              <Formula
                terms={
                  fr
                    ? [
                        { symbol: "e", text: "le gain d'une sonde à une évaluation, entre 0,59 et 17,6" },
                        { symbol: <>H<sub>201</sub></>, text: "1 + 1/2 + … + 1/201 = 5,88, pour que le gain moyen vaille 1" },
                        { symbol: "k, t", text: "la sonde, et l'évaluation, une tous les 25 pas" },
                        { symbol: "α, K", text: "5\u00a0% de fausses alarmes visées, réparties entre K sondes" },
                      ]
                    : [
                        { symbol: "e", text: "the payoff of a probe at one evaluation, between 0.59 and 17.6" },
                        { symbol: <>H<sub>201</sub></>, text: "1 + 1/2 + … + 1/201 = 5.88, so that the mean payoff is 1" },
                        { symbol: "k, t", text: "the probe, and the evaluation, one every 25 steps" },
                        { symbol: "α, K", text: "5% of false alarms targeted, shared between K probes" },
                      ]
                }
              >
                <span className="block">
                  <i>e</i> = ½ · 1 / (<i>p</i>&thinsp;<i>H</i>
                  <sub>201</sub>) + ½
                </span>
                <span className="mt-3 block">
                  {fr ? "alarme si" : "alarm if"} max<sub>k</sub> Σ<sub>t</sub> log <i>e</i>
                  <sub>k,t</sub> &gt; log(<i>K</i> / <i>α</i>)
                </span>
              </Formula>
              <FigureNote icon={Info}>
                {fr
                  ? "La théorie suppose des évaluations indépendantes du passé. Or deux fenêtres qui se suivent partagent 75 observations sur 100. Le seuil tient donc surtout par l'expérience\u00a0: aucune fausse alarme en 50 essais dans chaque monde pour la version couverte."
                  : "The theory assumes evaluations that do not depend on the past. But two consecutive windows share 75 observations out of 100. So the threshold mostly holds by experiment: no false alarm in 50 runs in each world, for the version the theory covers."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "L'alarme qui sonnait toujours" : "The alarm that always rang",
          lead: fr
            ? "Nos premières versions se déclenchaient même quand rien ne changeait. La cause était dans les comparaisons témoins\u00a0: nous mélangions les observations. Or deux instants voisins se ressemblent, et le mélange efface ce lien, si bien que les vraies données paraissaient toujours anormales. Faire tourner la séquence garde l'ordre. Voici les trois versions sur les 50 mêmes enregistrements, où rien ne change."
            : "Our first versions fired even when nothing changed. The cause was in the control comparisons: we were shuffling the observations. But two neighbouring moments look alike, and shuffling erases that link, so the real data always seemed abnormal. Rotating the sequence keeps the order. Here are the three versions on the same 50 recordings, where nothing changes.",
          figure: (
            <DataTable
              strong={2}
              head={fr ? ["Comparaisons témoins", "Essais avec fausse alarme", "Gain moyen, sonde du corps"] : ["Control comparisons", "Runs with a false alarm", "Mean payoff, body probe"]}
              rows={
                fr
                  ? [
                      ["Blocs de 10, puis mélange", "50 sur 50", "174, au lieu de 1 au plus"],
                      ["Blocs de 10, gain corrigé", "50 sur 50", "3,31"],
                      ["Rotation, version finale", "0 sur 50", "0,69"],
                    ]
                  : [
                      ["Blocks of 10, then shuffled", "50 out of 50", "174, instead of 1 at most"],
                      ["Blocks of 10, corrected payoff", "50 out of 50", "3.31"],
                      ["Rotation, final version", "0 out of 50", "0.69"],
                    ]
              }
              caption={
                fr
                  ? "Vérification de décembre 2026, sur 1\u00a0000 pas de CartPole sans changement et avec le seuil de la version finale."
                  : "Checked in December 2026, over 1,000 steps of CartPole with no change and the threshold of the final version."
              }
            />
          ),
        },
        {
          title: fr ? "Plus tout va bien longtemps, plus l'alarme tarde" : "The longer all is well, the later the alarm",
          lead: fr
            ? "Le capital des sondes baisse tant que rien ne se passe, et il n'est jamais remis à zéro. Après un long calme, elles doivent donc remonter de plus bas. Avec le même vent, le délai est multiplié par quatre selon la date du changement. Le rapport n'en parle pas. Une version qui repart régulièrement de zéro, de type CUSUM, serait ma première amélioration."
            : "The probes' capital falls as long as nothing happens, and it is never reset. After a long calm, they have to climb back from lower down. With the same wind, the delay is four times longer depending on when the change occurs. The report does not mention it. A version that restarts from zero regularly, as CUSUM does, would be my first improvement.",
          figure: (
            <>
              <ShareBars max={564} format={(n) => (fr ? `${n}\u00a0pas` : `${n}`)} rows={debtRows(fr)} />
              <FigureNote icon={Timer}>
                {fr
                  ? "Délai moyen entre le changement et l'alarme, sur 20 essais par ligne, vent de 5 newtons dans CartPole. Mesuré en décembre 2026."
                  : "Mean delay in steps between the change and the alarm, 20 runs per row, 5-newton wind in CartPole. Measured in December 2026."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Les sept versions comparées" : "The seven versions compared",
          lead: fr
            ? "Retirer une sonde, ou changer le seuil, dit ce que chacune apporte. Sans la structure, le vent de CliffWalking passe inaperçu. La structure seule fait presque aussi bien que les trois, mais elle manque les vents faibles de CartPole."
            : "Removing a probe, or changing the threshold, shows what each one brings. Without structure, the wind in CliffWalking goes unnoticed. Structure alone does almost as well as all three, but it misses the light winds in CartPole.",
          figure: <VersionMap fr={fr} />,
        },
      ]}
      hood={
        fr
          ? [
              {
                icon: EyeOff,
                title: "Ce que MSSD rate",
                points: [
                  "Un simple décalage des valeurs dans CartPole\u00a0: 0\u00a0% de détection, contre 90\u00a0% pour le MMD, un test statistique classique.",
                  "Ajouter l'action de l'agent aux observations devait aider. Les fausses alarmes dépassent alors 90\u00a0% dans 12 cas sur 14.",
                  "Compter les chutes du bâton aurait donné l'alerte plus tôt face au vent. Nous n'avons pas testé cette règle toute simple.",
                ],
              },
              {
                icon: Scale,
                title: "Limites",
                points: [
                  "Deux mondes d'école, un seul agent dans chacun. Celui de CartPole est moyen\u00a0: il tient 171 pas sur 500 possibles, même quand tout va bien.",
                  "Au niveau le plus fort, l'alarme sonne en moyenne 220 à 600 pas après le changement. Ce n'est pas un arrêt d'urgence.",
                  "Notre vent dans CartPole déplaçait le chariot deux fois par pas, une erreur vue en décembre. Une fois corrigée, il est encore détecté 50 fois sur 50.",
                ],
              },
              {
                icon: Timer,
                title: "Coût de calcul",
                points: [
                  "0,45 seconde par évaluation sur un cœur de mon portable, soit 600 statistiques recalculées à chaque fois.",
                  "CartPole tourne à 50 pas par seconde, donc une évaluation tous les 25 pas suit à peine. Le test de Kolmogorov-Smirnov prend 80\u00a0% du temps et se prête bien au calcul groupé.",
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
                icon: EyeOff,
                title: "What MSSD misses",
                points: [
                  "A plain offset of the values in CartPole: 0% detection, against 90% for MMD, a standard statistical test.",
                  "Adding the agent's action to the observations was meant to help. False alarms then exceed 90% in 12 cases out of 14.",
                  "Counting the falls of the pole would have given the alert sooner in the wind. We did not test that very simple rule.",
                ],
              },
              {
                icon: Scale,
                title: "Limits",
                points: [
                  "Two teaching worlds, one agent in each. The CartPole one is average: it lasts 171 steps out of a possible 500, even when all is well.",
                  "At the strongest level, the alarm sounds 220 to 600 steps after the change on average. This is not an emergency stop.",
                  "Our CartPole wind moved the cart twice per step, a mistake I found in December. Once fixed, it is still detected 50 times out of 50.",
                ],
              },
              {
                icon: Timer,
                title: "Computing cost",
                points: [
                  "0.45 seconds per evaluation on one core of my laptop, for 600 statistics computed each time.",
                  "CartPole runs at 50 steps per second, so one evaluation every 25 steps barely keeps up. The Kolmogorov-Smirnov test takes 80% of the time and would be easy to vectorise.",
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
