import { BookOpen, Circle, Gauge, GitCompareArrows, Info, Network, Repeat } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FlowCompare, RolloutCharts, ThreeWays, TracerFigure } from "../components/portfolio/FluidFigures";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { Formula, SpecSheet, type Spec } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { ShareBars } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function errorRows(fr: boolean) {
  const rows: [string, string, string, string, number][] = [
    ["Point de départ", "Starting point", "essais 1 à 3 · 8 × 8 ondes, 4 couches", "runs 1 to 3 · 8 × 8 waves, 4 layers", 0.9],
    ["Garder plus d'ondes", "Keeping more waves", "essais 4 à 6 · 12 × 12 ondes", "runs 4 to 6 · 12 × 12 waves", 0.75],
    ["Un réseau plus large et plus profond", "A wider, deeper network", "essais 7 et 8 · 48 canaux, 6 couches", "runs 7 and 8 · 48 channels, 6 layers", 0.65],
    ["Pénaliser les contours flous", "Penalising blurred edges", "essais 10 et 11 · perte de Sobolev, GELU", "runs 10 and 11 · Sobolev loss, GELU", 0.5],
    ["Encore plus d'ondes, trois fois plus d'entraînement", "More waves again, three times the training", "essais 18 et 19 · 16 × 16 ondes", "runs 18 and 19 · 16 × 16 waves", 0.31],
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

function runSpecs(fr: boolean): Spec[] {
  return fr
    ? [
        { label: "Données", value: "300 séquences d'entraînement et 50 de test, de 20 instants chacune, sur une grille de 80 × 320" },
        { label: "Entrée", value: "10 instants, 6 canaux\u00a0: deux vitesses, pression, position en x et en y, masque du cylindre" },
        { label: "Sortie", value: "Les 10 instants suivants, 3 canaux\u00a0: deux vitesses et pression" },
        { label: "Réseau", value: "6 couches de Fourier, 48 canaux, 16 × 16 × 5 ondes, 70,8 millions de paramètres" },
        { label: "Optimisation", value: "Adam, pas de 0,001 après 10 passages de montée, puis décroissance en cosinus" },
        { label: "Lots", value: "6 séquences, gradients cumulés sur deux lots et limités à une norme de 1" },
        { label: "Régularisation", value: "Bruit gaussien de 0,01 sur les entrées normalisées, décroissance des poids de 0,0001" },
        { label: "Mesure", value: "Norme 2 de l'erreur sur tout le jeu de test, divisée par celle de l'écoulement vrai" },
      ]
    : [
        { label: "Data", value: "300 training sequences and 50 test ones, 20 instants each, on an 80 × 320 grid" },
        { label: "Input", value: "10 instants, 6 channels: two velocities, pressure, x and y position, cylinder mask" },
        { label: "Output", value: "The next 10 instants, 3 channels: two velocities and pressure" },
        { label: "Network", value: "6 Fourier layers, 48 channels, 16 × 16 × 5 waves, 70.8 million parameters" },
        { label: "Optimisation", value: "Adam, learning rate of 0.001 after a 10-epoch warm-up, then cosine decay" },
        { label: "Batches", value: "6 sequences, gradients accumulated over two batches and clipped to a norm of 1" },
        { label: "Regularisation", value: "Gaussian noise of 0.01 on the normalised inputs, weight decay of 0.0001" },
        { label: "Metric", value: "2-norm of the error over the whole test set, divided by that of the true flow" },
      ];
}

/**
 * Fluid simulation (/projets/fluide): three individual assignments of an
 * Imperial course on the same flow. Guided work on a supplied dataset: the
 * page says so, claims no speed-up (none was measured) and does not rank the
 * three networks, whose errors measure different tasks. No link to the
 * repositories, which hold coursework solutions. The run where the network
 * feeds itself was made for this page, with the saved weights: it says so.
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
          figure: <TracerFigure fr={fr} />,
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
            ? "Le réseau à ondes, le FNO, reçoit dix instants de l'écoulement et prédit les dix suivants en une seule fois. La vidéo montre à chaque image le dernier des dix, le plus lointain. Il a fallu multiplier les couleurs par vingt pour que l'erreur se voie. Elle se concentre derrière le cylindre, là où naissent les tourbillons."
            : "The wave network, the FNO, receives ten instants of the flow and predicts the next ten in one go. Each image of the video is the last of those ten, the furthest away. The colours had to be multiplied by twenty for the error to show. Most of it sits behind the cylinder, where the whirls form.",
          figure: <FlowCompare fr={fr} />,
        },
        {
          title: fr ? "Laissé seul, il tient plusieurs cycles" : "Left alone, it holds for several cycles",
          lead: fr ? (
            <>
              <p>
                Dans le devoir, le réseau repart toujours de dix vrais instants. Je me suis demandé ce qu'il ferait sans ce
                secours. Je lui ai donc donné les dix premiers, puis chaque prédiction est devenue l'entrée de la suivante, 49 fois
                d'affilée. C'est beaucoup plus dur, car une petite erreur peut grossir à chaque tour.
              </p>
              <p className="mt-4">
                Pendant 200 instants, soit trois cycles de tourbillons, l'erreur reste proche de 0,5&nbsp;%. Elle monte ensuite,
                jusqu'à 4,3&nbsp;% au 490<sup>e</sup>. Le rythme, lui, ne dérive pas&nbsp;: un cycle tous les 66 instants, comme dans le
                simulateur.
              </p>
            </>
          ) : (
            <>
              <p>
                In the assignment, the network always starts from ten real instants. I wondered what it would do without that help.
                So I gave it the first ten, then each prediction became the input of the next one, 49 times in a row. This is much
                harder, because a small error can grow at every turn.
              </p>
              <p className="mt-4">
                For 200 instants, or three cycles of whirls, the error stays close to 0.5%. After that it climbs, up to 4.3% at
                the 490th. The rhythm does not drift: one cycle every 66 instants, as in the simulator.
              </p>
            </>
          ),
          figure: <RolloutCharts fr={fr} />,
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
      technicalLead={
        fr
          ? "Pour celles et ceux qui connaissent déjà le sujet\u00a0: ce que calcule une couche, ce que punit la perte, et les réglages du meilleur essai."
          : "For readers who already know the field: what a layer computes, what the loss punishes, and the settings of the best run."
      }
      technical={[
        {
          title: fr ? "Ce que fait une couche de Fourier" : "What a Fourier layer does",
          lead: fr
            ? "Un réseau d'images classique regarde autour de chaque point. Une onde, elle, traverse tout le canal\u00a0: dès la première couche, ce qui se passe au cylindre peut agir sur la sortie. Le réseau apprend un poids complexe pour chacune des ondes gardées et met les autres à zéro. Les détails fins passent par les deux autres termes, qui restent sur place. La transformée suppose que l'image se répète de bord en bord, ce qui est faux ici, donc j'ajoute une marge de 8 points avant de la calculer."
            : "An ordinary image network looks around each point. A wave crosses the whole channel, so from the first layer on, what happens at the cylinder can act on the outlet. The network learns one complex weight for each wave it keeps and sets the others to zero. Fine details go through the other two terms, which stay in place. The transform assumes that the picture repeats from edge to edge, which is false here, so I add a margin of 8 points before computing it.",
          figure: (
            <Formula
              terms={
                fr
                  ? [
                      { symbol: <>v<sub>ℓ</sub></>, text: "l'écoulement vu par la couche ℓ, 48 nombres par point" },
                      { symbol: "F", text: "la transformée de Fourier sur la hauteur, la longueur et le temps" },
                      { symbol: <>R<sub>ℓ</sub></>, text: "les poids complexes appris, pour 16 × 16 × 5 ondes" },
                      { symbol: <>W<sub>ℓ</sub></>, text: "un mélange des canaux, point par point" },
                      { symbol: "σ", text: "la fonction d'activation, GELU" },
                    ]
                  : [
                      { symbol: <>v<sub>ℓ</sub></>, text: "the flow as layer ℓ sees it, 48 numbers per point" },
                      { symbol: "F", text: "the Fourier transform over height, length and time" },
                      { symbol: <>R<sub>ℓ</sub></>, text: "the learned complex weights, for 16 × 16 × 5 waves" },
                      { symbol: <>W<sub>ℓ</sub></>, text: "a mix of the channels, point by point" },
                      { symbol: "σ", text: "the activation function, GELU" },
                    ]
              }
            >
              <i>v</i>
              <sub>ℓ+1</sub> = σ( <i>v</i>
              <sub>ℓ</sub> + <i>W</i>
              <sub>ℓ</sub>&thinsp;<i>v</i>
              <sub>ℓ</sub> + <i>F</i>
              <sup>−1</sup>( <i>R</i>
              <sub>ℓ</sub> · <i>F</i>&thinsp;<i>v</i>
              <sub>ℓ</sub> ) )
            </Formula>
          ),
        },
        {
          title: fr ? "Une perte qui interdit de flouter" : "A loss that forbids blurring",
          lead: fr
            ? "Les détails du sillage pèsent peu dans la norme de l'écoulement, et une perte ordinaire ne punit presque pas le réseau qui les efface. Leurs dérivées sont fortes, en revanche. J'ajoute donc l'erreur relative sur les différences entre points voisins, dans les deux directions. C'est l'idée d'une norme de Sobolev."
            : "The details of the wake weigh little in the norm of the flow, and an ordinary loss hardly punishes a network that erases them. Their derivatives, though, are strong. So I add the relative error on the differences between neighbouring points, in both directions. This is the idea of a Sobolev norm.",
          figure: (
            <Formula
              terms={
                fr
                  ? [
                      { symbol: "û, u", text: "l'écoulement prédit et le vrai" },
                      { symbol: "e", text: "l'erreur relative, norme de l'écart sur norme du vrai" },
                      { symbol: <>∂<sub>x</sub>, ∂<sub>y</sub></>, text: "la différence entre deux points voisins" },
                      { symbol: "0,1", text: "le poids donné aux contours" },
                    ]
                  : [
                      { symbol: "û, u", text: "the predicted flow and the true one" },
                      { symbol: "e", text: "the relative error, norm of the gap over norm of the truth" },
                      { symbol: <>∂<sub>x</sub>, ∂<sub>y</sub></>, text: "the difference between two neighbouring points" },
                      { symbol: "0.1", text: "the weight given to the edges" },
                    ]
              }
            >
              <i>L</i> = <i>e</i>(<i>û</i>, <i>u</i>) + {fr ? "0,1" : "0.1"} [ <i>e</i>(∂<sub>x</sub>
              <i>û</i>, ∂<sub>x</sub>
              <i>u</i>) + <i>e</i>(∂<sub>y</sub>
              <i>û</i>, ∂<sub>y</sub>
              <i>u</i>) ]
            </Formula>
          ),
        },
        {
          title: fr ? "Les réglages du meilleur essai" : "The settings of the best run",
          lead: fr
            ? "L'entraînement a duré 300 passages sur les données. L'erreur baissait encore quand je l'ai arrêté."
            : "Training lasted 300 passes over the data. The error was still falling when I stopped it.",
          figure: <SpecSheet specs={runSpecs(fr)} />,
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
