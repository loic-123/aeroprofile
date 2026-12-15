import { BookOpen, Circle, Gauge, GitCompareArrows, Info, Layers, Network, Repeat } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FlowCompare, FlowFigure, ThreeWays } from "../components/portfolio/FluidFigures";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { ShareBars } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function errorRows(fr: boolean) {
  const rows: [string, string, string, string, number][] = [
    ["Point de départ", "Starting point", "essais 1 à 3", "runs 1 to 3", 0.9],
    ["Garder plus d'ondes", "Keeping more waves", "essais 4 à 6", "runs 4 to 6", 0.75],
    ["Un réseau plus large et plus profond", "A wider, deeper network", "essais 7 et 8", "runs 7 and 8", 0.65],
    ["Pénaliser les contours flous", "Penalising blurred edges", "essais 10 et 11", "runs 10 and 11", 0.5],
    ["Encore plus d'ondes, un entraînement plus long", "More waves again, longer training", "essais 18 et 19", "runs 18 and 19", 0.31],
  ];
  return rows.map(([f, e, nf, ne, value]) => ({ label: fr ? f : e, note: fr ? nf : ne, value }));
}

function limitTiles(fr: boolean): Tile[] {
  return fr
    ? [
        { icon: Circle, title: "Un seul cylindre", text: "Même taille, même place dans le canal, à l'entraînement comme au test." },
        { icon: Gauge, title: "Une seule simulation", text: "Le test porte sur la suite du même écoulement, dans les mêmes conditions." },
        {
          icon: Repeat,
          title: "Des tourbillons réguliers",
          text: "Ils reviennent toujours de la même façon. Ce qui va se passer ressemble donc beaucoup à ce qui s'est déjà passé.",
        },
      ]
    : [
        { icon: Circle, title: "A single cylinder", text: "Same size, same place in the channel, in training and in the test." },
        { icon: Gauge, title: "A single simulation", text: "The test covers what comes next in the same flow, under the same conditions." },
        {
          icon: Repeat,
          title: "Regular whirls",
          text: "They always come back in the same way. So what is about to happen looks a lot like what has already happened.",
        },
      ];
}

/**
 * Fluid simulation (/projets/fluide): three individual assignments of an
 * Imperial course on the same flow. Guided work on a supplied dataset: the
 * page says so, claims no speed-up (none was measured) and does not rank the
 * three networks, whose errors measure different tasks. No link to the
 * repositories, which hold coursework solutions.
 */
export function ProjectFluidPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      cover="/portfolio/shot-fluide.webp"
      eyebrow={fr ? "Recherche · simulation physique" : "Research · physical simulation"}
      title={fr ? "Simuler un fluide par réseau de neurones" : "Simulating a fluid with a neural network"}
      tags={
        fr
          ? ["Python", "PyTorch", "U-Net", "MeshGraphNet", "FNO", "Mécanique des fluides"]
          : ["Python", "PyTorch", "U-Net", "MeshGraphNet", "FNO", "Fluid dynamics"]
      }
      tagline={
        fr
          ? "Trois réseaux de neurones apprennent à prédire la suite d'un écoulement autour d'un cylindre, au lieu de la calculer pas à pas avec un simulateur."
          : "Three neural networks learn to predict how a flow around a cylinder continues, instead of computing it step by step with a simulator."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Travail individuel" },
              { label: "Contexte", value: "Cours de ML face au changement climatique, Imperial College London" },
              { label: "Période", value: "De janvier à mars 2026" },
              { label: "État", value: "Terminé" },
            ]
          : [
              { label: "Role", value: "Individual work" },
              { label: "Context", value: "ML for tackling climate change course, Imperial College London" },
              { label: "Period", value: "January to March 2026" },
              { label: "Status", value: "Completed" },
            ]
      }
      stats={
        fr
          ? [
              { value: "3", label: "façons de représenter le même écoulement" },
              { value: "20", label: "essais pour régler le dernier réseau" },
              { value: "0,31\u00a0%", label: "d'erreur relative sur le jeu de test, contre 0,90\u00a0% au départ" },
            ]
          : [
              { value: "3", label: "ways of representing the same flow" },
              { value: "20", label: "runs to tune the last network" },
              { value: "0.31%", label: "relative error on the test set, down from 0.90%" },
            ]
      }
      overview={[
        {
          title: fr ? "Derrière un obstacle, l'eau tourbillonne" : "Behind an obstacle, water swirls",
          lead: fr ? (
            <>
              <p>
                Regardez l'eau derrière la pile d'un pont. Elle ne se referme pas tranquillement&nbsp;: des tourbillons se détachent, une
                fois d'un côté, une fois de l'autre, à un rythme régulier. Le même phénomène fait vibrer une cheminée ou un câble
                dans le vent.
              </p>
              <p className="mt-4">
                Pour le prévoir, on utilise un simulateur. Il découpe l'espace en milliers de points et le temps en tout petits pas,
                puis calcule la vitesse et la pression partout, un pas après l'autre. Sur notre cas d'école, un simple cylindre dans
                un canal, le cours annonce environ 30 minutes de calcul. La question du projet&nbsp;: un réseau de neurones qui a vu
                assez d'exemples peut-il donner la suite directement&nbsp;?
              </p>
            </>
          ) : (
            <>
              <p>
                Look at the water behind a bridge pier. It does not close up quietly: whirls break away, once on one side, once on
                the other, at a steady rhythm. The same phenomenon makes a chimney or a cable vibrate in the wind.
              </p>
              <p className="mt-4">
                To predict it, engineers use a simulator. It cuts space into thousands of points and time into tiny steps, then
                computes velocity and pressure everywhere, one step after another. On our textbook case, a plain cylinder in a
                channel, the course quotes about 30 minutes of computing. The project's question: can a neural network that has seen
                enough examples give what comes next directly?
              </p>
            </>
          ),
          figure: <FlowFigure fr={fr} />,
        },
        {
          title: fr ? "Trois façons de montrer l'écoulement à un réseau" : "Three ways to show the flow to a network",
          lead: fr
            ? "Un réseau ne voit pas de l'eau, il voit des nombres, et la façon de les ranger change ce qu'il apprend facilement. J'ai essayé trois rangements, un par devoir. Les trois images ci-dessous montrent le même instant."
            : "A network does not see water, it sees numbers, and the way they are arranged changes what it learns easily. I tried three arrangements, one per assignment. The three pictures below show the same instant.",
          figure: (
            <>
              <ThreeWays fr={fr} />
              <FigureNote icon={Info}>
                {fr
                  ? "Prédire un instant ou dix d'un coup, ce n'est pas le même exercice. Les erreurs des trois réseaux ne se comparent donc pas entre elles."
                  : "Predicting one instant or ten at once is not the same exercise. So the errors of the three networks cannot be compared with one another."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Dix instants plus loin, l'œil ne voit pas l'écart" : "Ten instants ahead, the eye sees no gap",
          lead: fr
            ? "Le réseau à ondes, le FNO, reçoit dix instants de l'écoulement et prédit les dix suivants en une seule fois. Voici le dernier des dix, le plus lointain. Pour rendre l'erreur visible, il faut multiplier les couleurs par vingt. Elle se concentre derrière le cylindre, là où naissent les tourbillons."
            : "The wave network, the FNO, receives ten instants of the flow and predicts the next ten in one go. Here is the last of the ten, the furthest away. To make the error visible, the colours have to be multiplied by twenty. It is mostly found behind the cylinder, where the whirls form.",
          figure: <FlowCompare fr={fr} />,
        },
        {
          title: fr ? "Vingt essais pour diviser l'erreur par près de trois" : "Twenty runs to cut the error almost threefold",
          lead: fr ? (
            <>
              <p>
                L'erreur relative compare la taille de l'écart à celle de l'écoulement entier&nbsp;: à 0,31&nbsp;%, l'écart pèse environ trois
                millièmes de ce qu'il fallait prédire.
              </p>
              <p className="mt-4">
                L'étape la plus instructive est la quatrième. Mes premiers réseaux rendaient des tourbillons trop lisses, parce
                qu'une image un peu floue est déjà assez juste en moyenne. J'ai donc ajouté une pénalité quand les variations d'un
                point à son voisin ne sont pas les bonnes. Le réseau n'a plus intérêt à flouter, et l'erreur passe de 0,65 à
                0,50&nbsp;%.
              </p>
            </>
          ) : (
            <>
              <p>
                The relative error compares the size of the gap with that of the whole flow: at 0.31%, the gap weighs about three
                thousandths of what had to be predicted.
              </p>
              <p className="mt-4">
                The fourth stage taught me the most. My first networks produced whirls that were too smooth, because a slightly
                blurred picture is already fairly right on average. So I added a penalty when the change from one point to its
                neighbour is wrong. The network no longer gains from blurring, and the error goes from 0.65 to 0.50%.
              </p>
            </>
          ),
          figure: (
            <>
              <ShareBars max={0.9} format={(n) => (fr ? `${n.toFixed(2).replace(".", ",")}\u00a0%` : `${n.toFixed(2)}%`)} rows={errorRows(fr)} />
              <FigureNote icon={Info}>
                {fr
                  ? "Erreur arrondie de chaque groupe d'essais. À la quatrième étape, j'ai aussi changé la fonction d'activation du réseau\u00a0: le gain ne vient peut-être pas entièrement de la pénalité."
                  : "Rounded error of each group of runs. At the fourth stage I also changed the network's activation function, so the gain may not come entirely from the penalty."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Ce que ce score ne prouve pas" : "What this score does not prove",
          lead: fr
            ? "Le test fourni porte sur la suite de l'écoulement vu à l'entraînement, et cet écoulement se répète. Chercher dans le passé le moment le plus ressemblant et recopier ce qui a suivi fait même mieux que mon réseau. Il a donc bien appris cet écoulement, mais rien ne dit qu'il saurait prédire un autre obstacle ou une autre vitesse. C'est là qu'il deviendrait utile, et c'est le test qu'il faudrait faire ensuite."
            : "The supplied test covers what follows the flow seen in training, and that flow repeats itself. Looking up the most similar moment in the past and copying what came next even does better than my network. So it has learned this flow well, but nothing says it could predict another obstacle or another speed. That is where it would become useful, and it is the test to run next.",
          figure: <TileGrid tiles={limitTiles(fr)} />,
        },
      ]}
      hood={
        fr
          ? [
              {
                icon: Network,
                title: "Le réseau sur maillage",
                points: [
                  "Mon réseau de départ faisait 0,62\u00a0% d'erreur. En lui donnant l'angle de chaque liaison et en bruitant de plus en plus ses exemples, je suis descendu à 0,24\u00a0%.",
                  "Deux refontes plus ambitieuses ont donné entre 2 et 6\u00a0% d'erreur. J'ai gardé la version simple.",
                ],
              },
              {
                icon: Layers,
                title: "Le FNO",
                points: [
                  "Six couches, 16 ondes gardées dans chaque direction de l'espace et 5 dans le temps.",
                  "En entrée\u00a0: deux vitesses, la pression, la position de chaque point et l'emplacement du cylindre.",
                ],
              },
              {
                icon: GitCompareArrows,
                title: "Plus petit, presque aussi bon",
                points: [
                  "Une version deux fois plus légère atteint 0,41\u00a0% d'erreur, avec des passages sur les données environ 40\u00a0% plus rapides.",
                  "Elle apprend aussi sur des exemples retournés de haut en bas, puisque le canal est symétrique.",
                ],
              },
              {
                icon: BookOpen,
                title: "Le cadre du travail",
                points: [
                  "Des devoirs guidés\u00a0: le cours fournissait la simulation et un code de départ à compléter.",
                  "Je n'ai pas mesuré le gain de temps face au simulateur, donc je n'en annonce aucun.",
                ],
              },
            ]
          : [
              {
                icon: Network,
                title: "The network on the mesh",
                points: [
                  "My starting network had a 0.62% error. By giving it the angle of each link and adding more and more noise to its examples, I brought it down to 0.24%.",
                  "Two more ambitious redesigns gave errors between 2 and 6%. I kept the simple version.",
                ],
              },
              {
                icon: Layers,
                title: "The FNO",
                points: [
                  "Six layers, 16 waves kept in each direction of space and 5 in time.",
                  "Inputs: two velocities, the pressure, the position of each point and the location of the cylinder.",
                ],
              },
              {
                icon: GitCompareArrows,
                title: "Smaller, and almost as good",
                points: [
                  "A version half the size reaches a 0.41% error, with passes over the data about 40% faster.",
                  "It also learns from examples flipped upside down, since the channel is symmetrical.",
                ],
              },
              {
                icon: BookOpen,
                title: "How the work was framed",
                points: [
                  "Guided assignments: the course supplied the simulation and starter code to complete.",
                  "I did not measure the time saved against the simulator, so I claim none.",
                ],
              },
            ]
      }
    />
  );
}
