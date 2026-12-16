import { Boxes, Compass, EyeOff, FlipVertical2, Gauge, History, Info, RefreshCw, Scale, Split, Tornado, Users } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { MirrorCompare, PredictionReplay, TrackMap, TwoStorms, WaveRebuild } from "../components/portfolio/CycloneFigures";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { DataTable, Formula, PaperLink, SpecSheet, type Spec } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { BasinMatrix, LearningCurve, PairBars, type PairRow } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

/** Several paragraphs of lead. */
const paras = (...texts: string[]): ReactNode =>
  texts.map((text, i) => (
    <p key={text} className={i ? "mt-4" : undefined}>
      {text}
    </p>
  ));

function taskTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Tornado,
          title: "Ce que le modèle reçoit",
          text: "Une carte de 20 degrés de côté centrée sur la tempête\u00a0: vent à quatre altitudes, pression, température de la mer. Plus sa trajectoire récente.",
        },
        {
          icon: Compass,
          title: "Où elle ira",
          text: "La direction des prochaines 24 heures, à choisir parmi huit\u00a0: est, sud-est, sud, et ainsi de suite.",
        },
        {
          icon: Gauge,
          title: "Si elle se renforce",
          text: "L'évolution de son intensité sur la même durée, à choisir parmi quatre possibilités.",
        },
      ]
    : [
        {
          icon: Tornado,
          title: "What the model is given",
          text: "A map 20 degrees wide centred on the storm: wind at four altitudes, pressure, sea temperature. And its recent track.",
        },
        {
          icon: Compass,
          title: "Where it will go",
          text: "Its direction over the next 24 hours, out of eight: east, south-east, south, and so on.",
        },
        {
          icon: Gauge,
          title: "Whether it will strengthen",
          text: "How its intensity changes over the same time, out of four possibilities.",
        },
      ];
}

function preparationTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: FlipVertical2,
          title: "Retourner le Pacifique Sud",
          text: "Vent et directions passent en miroir, pour que «\u00a0vers le pôle\u00a0» veuille dire la même chose dans les deux hémisphères.",
        },
        {
          icon: EyeOff,
          title: "Cacher les raccourcis",
          text: "54 variables d'environnement sur 94 sont retirées, par exemple la zone de l'océan, parce qu'elles trahissaient le bassin.",
        },
        {
          icon: Split,
          title: "Séparer par tempête",
          text: "Une tempête sert à l'entraînement ou au test, jamais aux deux\u00a0: ses relevés, espacés de six heures, se ressemblent trop.",
        },
      ]
    : [
        {
          icon: FlipVertical2,
          title: "Mirror the South Pacific",
          text: "Wind and directions are flipped, so that “towards the pole” means the same thing in both hemispheres.",
        },
        {
          icon: EyeOff,
          title: "Hide the shortcuts",
          text: "54 of 94 environment variables are removed, the area of the ocean for example, because they gave the basin away.",
        },
        {
          icon: Split,
          title: "Split by storm",
          text: "A storm is used for training or for testing, never both: its readings, six hours apart, are too much alike.",
        },
      ];
}

/** Direction accuracy over 8 sectors: home basin, then South Pacific as is. */
const TRANSFER: PairRow[] = [
  { label: "SCANet", first: 56.4, second: 43.3 },
  { label: "U-Net", first: 55.9, second: 36.8 },
  { label: "PI-GAN", first: 57.0, second: 36.2 },
  { label: "FNO", first: 47.5, second: 34.3 },
  { label: "U-Net + FiLM", first: 56.3, second: 33.8 },
  { label: "U-FNO", first: 47.9, second: 32.2 },
  { label: "FNO v2", first: 46.9, second: 26.2 },
  { label: "ResNet-152", first: 49.9, second: 25.9 },
];

/** The FNO whose scores are on the page. The report also describes another one. */
function specs(fr: boolean): Spec[] {
  return fr
    ? [
        { label: "Entrée", value: "15 cartes de 81 × 81 points (un tous les 0,25°), 40 valeurs d'environnement, 4 valeurs de trajectoire" },
        { label: "Réseau", value: "2 couches de Fourier, 80 canaux, 20 modes par direction, 10,3 millions de paramètres" },
        { label: "Sorties", value: "8 directions et 4 évolutions d'intensité, chacune avec ses propres couches finales" },
        { label: "Optimisation", value: "AdamW, pas de 7,8 × 10⁻⁴ décroissant en cosinus, weight decay de 3,6 × 10⁻³, lots de 64" },
        { label: "Recherche des réglages", value: "60 essais de 30 passages" },
        { label: "Arrêt", value: "50 passages sans progrès de l'erreur de validation\u00a0; arrêt au 53e, poids du 3e gardés" },
      ]
    : [
        { label: "Input", value: "15 maps of 81 × 81 points (one every 0.25°), 40 environment values, 4 track values" },
        { label: "Network", value: "2 Fourier layers, 80 channels, 20 modes per direction, 10.3 million parameters" },
        { label: "Outputs", value: "8 directions and 4 intensity changes, each with its own final layers" },
        { label: "Optimisation", value: "AdamW, step size 7.8 × 10⁻⁴ with cosine decay, weight decay 3.6 × 10⁻³, batches of 64" },
        { label: "Search for the settings", value: "60 trials of 30 passes" },
        { label: "Stopping", value: "50 passes without progress on the validation error; stopped at the 53rd, weights of the 3rd kept" },
      ];
}

/** Share of the wind recovered on one real map, per number of modes kept. */
const MODES: [string, string, string][] = [
  ["1", "41", "9.2"],
  ["2", "82", "26.9"],
  ["4", "93", "39.2"],
  ["8", "98.5", "53.4"],
  ["12", "99.4", "57.9"],
  ["20", "99.7", "57.5"],
  ["", "100", "58.0"],
];

/**
 * Cross-basin cyclone forecasting (/projets/cyclones), a team project at
 * Imperial. My part is the analysis of the basins and the FNO, and the page
 * says so. The mirroring flaw, the six runs and the other checks date from
 * December 2026 and are presented as such: the March scores are unchanged.
 * Data: TropiCycloneNet, CC BY 4.0, credited on the page.
 */
export function ProjectCyclonesPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");
  const percent = (n: number) => (fr ? `${n.toFixed(1).replace(".", ",")}\u00a0%` : `${n.toFixed(1)}%`);
  const authors = "Samuel Zhang, Loïc Bouxirot, Yasmin Akhmedova";

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      cover="/portfolio/shot-cyclones.webp"
      eyebrow={fr ? "Recherche · climat" : "Research · climate"}
      title={fr ? "Cyclones d'un océan à l'autre" : "Cyclones across oceans"}
      tags={
        fr
          ? ["PyTorch", "Fourier Neural Operator", "U-Net", "Transfert d'apprentissage", "Distance de Wasserstein"]
          : ["PyTorch", "Fourier Neural Operator", "U-Net", "Transfer learning", "Wasserstein distance"]
      }
      tagline={
        fr
          ? "Un modèle qui a appris les cyclones du Pacifique Ouest peut-il prévoir ceux du Pacifique Sud, où les données manquent et où les tempêtes tournent dans l'autre sens\u00a0?"
          : "Can a model that learned from Western Pacific cyclones predict those of the South Pacific, where data is scarce and storms spin the other way?"
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Analyse des bassins et modèle FNO, en équipe de 3" },
              { label: "Contexte", value: "Cours de ML pour le climat, Imperial College London" },
              { label: "Période", value: "Mars 2026" },
              { label: "État", value: "Terminé" },
            ]
          : [
              { label: "Role", value: "Basin analysis and FNO model, in a team of 3" },
              { label: "Context", value: "ML for climate course, Imperial College London" },
              { label: "Period", value: "March 2026" },
              { label: "Status", value: "Completed" },
            ]
      }
      stats={
        fr
          ? [
              { value: "8", label: "modèles comparés, de 1 à 59 millions de paramètres" },
              { value: "57\u00a0%", label: "de directions justes dans le bassin d'origine, au mieux" },
              { value: "43\u00a0%", label: "dans le Pacifique Sud sans réentraînement, au mieux" },
            ]
          : [
              { value: "8", label: "models compared, from 1 to 59 million parameters" },
              { value: "57%", label: "of directions right in the home basin, at best" },
              { value: "43%", label: "in the South Pacific without retraining, at best" },
            ]
      }
      overview={[
        {
          title: fr ? "Au sud de l'équateur, tout tourne à l'envers" : "South of the equator, everything turns the other way",
          lead: fr
            ? "Voici deux cyclones de nos données. Mangkhut traverse le Pacifique Ouest et tourne dans le sens inverse des aiguilles d'une montre. Harold traverse le Pacifique Sud et tourne dans l'autre sens, à cause de la rotation de la Terre. Un modèle qui n'a vu que des cyclones du nord n'a jamais rencontré un vent comme celui de Harold."
            : "Here are two cyclones from our data. Mangkhut crosses the Western Pacific and turns anticlockwise. Harold crosses the South Pacific and turns the other way, because of the Earth's rotation. A model that has only seen northern cyclones has never met a wind like Harold's.",
          figure: <TwoStorms fr={fr} />,
        },
        {
          title: fr ? "Prévoir là où les données manquent" : "Predicting where data is scarce",
          lead: fr
            ? paras(
                "Un modèle apprend à partir d'exemples, et le Pacifique Sud en offre peu\u00a0: 30 tempêtes dans nos données, contre 145 dans le Pacifique Ouest. Nous avons donc entraîné nos modèles à l'ouest, puis nous les avons testés tels quels au sud. C'est ce qu'on appelle un transfert.",
                "La question posée au modèle est toujours la même. Voici l'état d'une tempête à un instant donné\u00a0: que va-t-elle faire dans les 24 prochaines heures\u00a0?",
              )
            : paras(
                "A model learns from examples, and the South Pacific offers few: 30 storms in our data, against 145 in the Western Pacific. So we trained our models in the west, then tested them as they were in the south. This is called a transfer.",
                "The question put to the model is always the same. Here is the state of a storm at a given moment: what will it do over the next 24 hours?",
              ),
          figure: (
            <div className="space-y-4">
              <TrackMap fr={fr} />
              <TileGrid tiles={taskTiles(fr)} />
            </div>
          ),
        },
        {
          title: fr ? "Choisir le bon océan de départ" : "Choosing the right ocean to learn from",
          lead: fr
            ? "Un transfert a plus de chances de marcher entre deux océans qui se ressemblent. Nos données couvrent six grandes zones de cyclones, appelées bassins. Je les ai comparées deux à deux sur cinq critères\u00a0: le vent, la direction, l'intensité, la température de la mer et le cisaillement, c'est-à-dire la différence de vent entre le bas et le haut de l'atmosphère. Le Pacifique Ouest et le Pacifique Sud forment la paire la plus proche."
            : "A transfer is more likely to work between two oceans that look alike. Our data covers six large cyclone areas, called basins. I compared them in pairs on five criteria: wind, direction, intensity, sea temperature and shear, which is the difference in wind between the bottom and the top of the atmosphere. The Western and South Pacific are the closest pair.",
          figure: (
            <>
              <BasinMatrix fr={fr} />
              <FigureNote icon={Info}>
                {fr
                  ? "Mon calcul avait un défaut, vu après coup\u00a0: il additionne des degrés, des mètres par seconde et des parts sans les mettre à la même échelle. La température et le cisaillement font à eux seuls 98\u00a0% du total. Refaite critère par critère, la comparaison mène au même choix\u00a0: ces deux bassins sont parmi les plus proches sur la mer et le cisaillement, et leurs directions se ressemblent une fois le sud retourné."
                  : "My calculation had a flaw, noticed afterwards: it adds degrees, metres per second and shares without putting them on the same scale. Temperature and shear alone make up 98% of the total. Done again criterion by criterion, the comparison leads to the same choice: these two basins are among the closest on sea temperature and shear, and their directions look alike once the south is mirrored."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Rendre les deux hémisphères comparables" : "Making the two hemispheres comparable",
          lead: fr
            ? "Deux pièges menaçaient le test. Le sens de rotation peut dérouter un modèle formé au nord. Et un modèle qui devine de quel océan vient une tempête peut répondre par habitude, sans regarder la tempête elle-même."
            : "Two things could spoil the test. The direction of rotation can confuse a model trained in the north. And a model that guesses which ocean a storm comes from can answer out of habit, without looking at the storm itself.",
          figure: <TileGrid tiles={preparationTiles(fr)} />,
        },
        {
          title: fr ? "Notre miroir ne retournait que la moitié du vent" : "Our mirror only flipped half of the wind",
          lead: fr
            ? paras(
                "Cette erreur ne figure pas dans notre rapport. Elle est apparue en décembre 2026, quand il a fallu redessiner le vent pour cette page. Pour faire passer un cyclone du sud au nord, il faut deux opérations\u00a0: inverser la part nord-sud du vent, et retourner la carte de haut en bas. Notre code ne faisait que la première. À la place d'un tourbillon, les huit modèles ont reçu un vent qui ne tourne plus.",
                "Est-ce que cela explique leurs scores dans le Pacifique Sud\u00a0? Pour mon FNO, entraîné six fois puis testé sur des cartes corrigées, la moyenne passe de 32,5 à 37,2\u00a0% de directions justes. Mais ce gain disparaît quand on corrige aussi la latitude. Je ne peux donc pas dire que tout vient de là. Nos chiffres du Pacifique Sud sont quand même à lire avec cette réserve.",
              )
            : paras(
                "This mistake is not in our report. It came to light in December 2026, when the wind had to be drawn again for this page. Moving a cyclone from south to north takes two operations: reversing the north-south part of the wind, and turning the map upside down. Our code only did the first. Instead of a whirl, the eight models were given a wind that no longer turns.",
                "Does this explain their scores in the South Pacific? For my FNO, trained six times then tested on corrected maps, the average goes from 32.5 to 37.2% of directions right. But the gain disappears once the latitude is corrected as well. So I cannot say that it all comes from there. Our South Pacific figures should still be read with this in mind.",
              ),
          figure: <MirrorCompare fr={fr} />,
        },
        {
          title: fr ? "Mon modèle lit la carte comme une somme d'ondes" : "My model reads the map as a sum of waves",
          lead: fr
            ? paras(
                "Un réseau de neurones classique regarde une carte par petits morceaux, puis élargit peu à peu. Le mien, un FNO (Fourier Neural Operator), commence par décomposer toute la carte en ondes, des plus larges aux plus fines, un peu comme on sépare les graves et les aigus d'un son. Il apprend ensuite sur les plus larges.",
                "Il en faut peu. Avec deux ondes dans chaque direction, on voit déjà un tourbillon. Avec vingt, le réglage de mon modèle, on retrouve 99,7\u00a0% des variations du vent. L'intérêt pour un cyclone, c'est que sa route dépend beaucoup des vents qui l'entourent, loin de son centre, et que les ondes larges décrivent toute la carte d'un coup.",
              )
            : paras(
                "A standard neural network looks at a map in small patches, then widens its view step by step. Mine, an FNO (Fourier Neural Operator), starts by breaking the whole map into waves, from the broadest to the finest, a little like separating the bass and the treble of a sound. It then learns from the broadest ones.",
                "It does not take many. With two waves in each direction, a whirl already shows. With twenty, my model's setting, 99.7% of the variations of the wind are recovered. This is useful for a cyclone because its path depends a lot on the winds around it, far from its centre, and broad waves describe the whole map at once.",
              ),
          figure: <WaveRebuild fr={fr} />,
        },
        {
          title: fr ? "Au début, il apprenait par cœur" : "At first, it learned by heart",
          lead: fr
            ? "Ce premier FNO avait 10,3 millions de paramètres à régler, pour 3\u00a0252 exemples. Après trois passages sur les données, son erreur baissait encore sur les tempêtes qu'il connaissait, mais elle remontait sur les autres. Il commençait à retenir ses exemples au lieu d'apprendre une règle générale. J'ai donc gardé la version du troisième passage."
            : "This first FNO had 10.3 million parameters to set, for 3,252 examples. After three passes over the data, its error was still falling on the storms it knew, but rising on the others. It was starting to memorise its examples instead of learning a general rule. So I kept the version from the third pass.",
          figure: (
            <>
              <LearningCurve fr={fr} />
              <FigureNote icon={Info}>
                {fr
                  ? "Deux modèles de l'équipe sont partis de ce constat. Le FNO v2, plus profond, résiste moins bien au changement d'océan. Le U-FNO, qui réunit les ondes et les petits morceaux, obtient avant réentraînement des scores proches de ceux du FNO, pour dix fois moins de paramètres."
                  : "Two of the team's models started from this observation. FNO v2, which is deeper, copes less well with the change of ocean. U-FNO, which combines waves and small patches, scores close to the FNO before retraining, with ten times fewer parameters."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Une partie du savoir passe l'équateur" : "Part of the knowledge crosses the equator",
          lead: fr
            ? "Chaque modèle doit choisir entre huit directions. Dans le Pacifique Sud, répondre toujours la plus fréquente donnerait 24,8\u00a0% de bonnes réponses. Les huit modèles font mieux, certains de très peu, et tous perdent entre 13 et 24 points en changeant d'océan."
            : "Each model has to choose between eight directions. In the South Pacific, always giving the most frequent one would be right 24.8% of the time. All eight models do better, some of them barely, and they all lose between 13 and 24 points when they change ocean.",
          figure: (
            <>
              <PairBars
                rows={TRANSFER}
                first={fr ? "Pacifique Ouest" : "Western Pacific"}
                second={fr ? "Pacifique Sud, sans réentraînement" : "South Pacific, no retraining"}
                format={percent}
                reference={{
                  value: 24.8,
                  label: fr
                    ? "réponse la plus fréquente du Pacifique Sud\u00a0: 24,8\u00a0%"
                    : "most frequent South Pacific answer: 24.8%",
                }}
              />
              <FigureNote icon={Info}>
                {fr
                  ? "Je ne me fierais pas à l'ordre de ce classement. Nous n'avions gardé qu'un entraînement par modèle. Or le même FNO, entraîné six fois en ne changeant que le tirage au sort de départ, obtient entre 26 et 40\u00a0% dans le Pacifique Sud."
                  : "I would not trust the order of this ranking. We kept a single training run per model. Yet the same FNO, trained six times with only the initial random draw changing, scores between 26 and 40% in the South Pacific."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Quand il se trompe, c'est souvent de peu" : "When it is wrong, it is often close",
          lead: fr
            ? paras(
                "Un pourcentage cache ce qui se passe sur une vraie tempête. Voici mon FNO sur deux d'entre elles, relevé après relevé. Pour Talim, 23 directions justes sur 49. Pour Gita, seulement 12 sur 38, mais ses 26 erreurs tombent toutes dans un secteur voisin du bon. D'une tempête du Sud à l'autre, son score va de 0 à 88\u00a0%.",
                "Cela ne suffit pas à en faire un bon prévisionniste. Dans le Pacifique Sud, 75\u00a0% de ses prévisions sont dans le bon secteur ou juste à côté. Or la règle la plus simple, dire que la tempête garde son cap des dernières 24 heures, arrive à 77\u00a0%. Sur le secteur exact aussi, elle le bat, 37,3\u00a0% contre 34,3. Nous n'avions pas fait cette comparaison dans le rapport. C'est la première que je ferais aujourd'hui.",
              )
            : paras(
                "A percentage hides what happens on a real storm. Here is my FNO on two of them, reading after reading. For Talim, 23 directions right out of 49. For Gita, only 12 out of 38, but its 26 mistakes all fall in a sector next to the right one. From one southern storm to another, its score goes from 0 to 88%.",
                "That is not enough to make it a good forecaster. In the South Pacific, 75% of its predictions are in the right sector or just beside it. Yet the simplest rule, saying that the storm keeps the heading of its last 24 hours, reaches 77%. It also wins on the exact sector, 37.3% against 34.3. We had not made this comparison in the report. It is the first one I would make today.",
              ),
          figure: <PredictionReplay fr={fr} />,
        },
        {
          title: fr ? "Les documents du projet" : "The project's documents",
          lead: fr
            ? "La présentation finale montre les huit modèles, les essais de réentraînement et le poids de chaque variable. La proposition d'une page, écrite deux semaines plus tôt, contient ma première analyse des bassins."
            : "The final presentation shows the eight models, the retraining runs and the weight of each variable. The one-page proposal, written two weeks earlier, contains my first analysis of the basins.",
          figure: (
            <>
              <div className="grid gap-4 lg:grid-cols-2">
                <PaperLink
                  href="/portfolio/papers/cyclones-slides.pdf"
                  title="Cross-Basin Generalisation for Tropical Cyclone Forecasting using TropiCycloneNet"
                  meta={fr ? `${authors} · mars 2026 · PDF, 22 pages, 2,6 Mo` : `${authors} · March 2026 · PDF, 22 pages, 2.6 MB`}
                  text={fr ? "Présentation finale, en anglais." : "Final presentation."}
                  action={fr ? "Ouvrir la présentation" : "Open the presentation"}
                />
                <PaperLink
                  href="/portfolio/papers/cyclones-proposal.pdf"
                  title="Cross-Basin Generalization for Tropical Cyclone Forecasting using TropiCycloneNet"
                  meta={fr ? `${authors} · mars 2026 · PDF, 1 page, 1,8 Mo` : `${authors} · March 2026 · PDF, 1 page, 1.8 MB`}
                  text={fr ? "Proposition de projet, en anglais." : "Project proposal."}
                  action={fr ? "Ouvrir la proposition" : "Open the proposal"}
                />
              </div>
              <FigureNote icon={Info}>
                {fr
                  ? "La présentation date d'avant la relecture de décembre\u00a0: elle parle d'un vent retourné, sans savoir qu'il ne l'était qu'à moitié. Sa ligne «\u00a0Baseline 37,5\u00a0%\u00a0», page 12, additionne deux niveaux de hasard et n'est pas un bon point de comparaison."
                  : "The presentation predates the December review: it mentions a mirrored wind, unaware that it was only half mirrored. Its “Baseline 37.5%” line, page 12, adds up two levels of chance and is not a good point of comparison."}
              </FigureNote>
            </>
          ),
        },
      ]}
      technicalLead={
        fr
          ? "L'intérieur du FNO, la façon dont il a été entraîné, et ce que la relecture de décembre a trouvé dans notre préparation des données."
          : "The inside of the FNO, how it was trained, and what the December review found in our data preparation."
      }
      technical={[
        {
          title: fr ? "Une couche de Fourier" : "A Fourier layer",
          lead: fr
            ? "Chaque couche fait passer la carte dans le monde des fréquences, y garde 800 coefficients complexes sur 3\u00a0321, les multiplie par des matrices apprises, puis revient à la carte. Un second chemin, une simple convolution 1 × 1, laisse passer ce que la coupure enlève."
            : "Each layer moves the map to the frequency domain, keeps 800 complex coefficients out of 3,321, multiplies them by learned matrices, then comes back to the map. A second path, a plain 1 × 1 convolution, lets through what the cut removes.",
          figure: (
            <div className="space-y-4">
              <Formula
                terms={
                  fr
                    ? [
                        { symbol: "x", text: "80 cartes de 81 × 81 points, calculées à partir des 15 cartes d'entrée" },
                        { symbol: "F, F⁻¹", text: "la transformée de Fourier à deux dimensions et son inverse" },
                        { symbol: "R", text: "une matrice complexe de 80 × 80 par fréquence gardée\u00a0: 99\u00a0% des paramètres du réseau" },
                        { symbol: "W", text: "la convolution 1 × 1" },
                        { symbol: "σ, BN", text: "la fonction GELU et une normalisation par lot" },
                      ]
                    : [
                        { symbol: "x", text: "80 maps of 81 × 81 points, computed from the 15 input maps" },
                        { symbol: "F, F⁻¹", text: "the two-dimensional Fourier transform and its inverse" },
                        { symbol: "R", text: "a complex 80 × 80 matrix per frequency kept: 99% of the network's parameters" },
                        { symbol: "W", text: "the 1 × 1 convolution" },
                        { symbol: "σ, BN", text: "the GELU function and batch normalisation" },
                      ]
                }
              >
                <i>x</i> ← <i>x</i> + σ( BN( <i>F</i>⁻¹( <i>R</i> · <i>F</i>(<i>x</i>) ) + <i>W</i> <i>x</i> ) )
              </Formula>
              <SpecSheet specs={specs(fr)} />
              <FigureNote icon={Info}>
                {fr
                  ? "La transformée de Fourier suppose que la carte se répète à l'infini\u00a0: son bord gauche touche son bord droit, ce qui est faux pour un cyclone. Cette version n'y remédie pas. Le FNO v2 ajoute une marge en miroir de 9 points."
                  : "The Fourier transform assumes that the map repeats for ever: its left edge touches its right edge, which is wrong for a cyclone. This version does nothing about it. FNO v2 adds a mirrored margin of 9 points."}
              </FigureNote>
            </div>
          ),
        },
        {
          title: fr ? "Combien d'ondes garder" : "How many waves to keep",
          lead: fr
            ? "Le nombre de modes décide de ce que le réseau traite directement en fréquence. Sur le vent de Mangkhut, la forme générale revient très vite, mais le vent maximal, près de l'œil, demande une douzaine de modes."
            : "The number of modes decides what the network handles directly in frequency. On Mangkhut's wind, the general shape comes back very quickly, but the strongest wind, near the eye, needs about a dozen modes.",
          figure: (
            <DataTable
              head={
                fr
                  ? ["Modes par direction", "Variance du vent retrouvée", "Vent maximal"]
                  : ["Modes per direction", "Wind variance recovered", "Strongest wind"]
              }
              rows={MODES.map(([modes, share, wind]) => [
                modes || (fr ? "toutes les ondes" : "all the waves"),
                fr ? `${share.replace(".", ",")}\u00a0%` : `${share}%`,
                `${fr ? wind.replace(".", ",") : wind} m/s`,
              ])}
              strong={5}
              minWidth={290}
              caption={
                fr
                  ? "Vent à 850 hPa, 13 septembre 2018. C'est le vent des données, au quart de degré\u00a0: il est plus faible que celui mesuré dans la tempête."
                  : "Wind at 850 hPa, 13 September 2018. This is the wind of the dataset, on a quarter-degree grid: it is weaker than the one measured in the storm."
              }
            />
          ),
        },
        {
          title: fr ? "Deux questions, une seule erreur à réduire" : "Two questions, one error to reduce",
          lead: fr
            ? "Le réseau apprend la direction et l'intensité en même temps. Les cyclones du Pacifique Ouest partent rarement vers le sud\u00a0: 9 exemples sur 1\u00a0816, contre 584 vers le nord-ouest. Chaque classe est donc pondérée par l'inverse de sa fréquence. Le revers, c'est qu'un seul exemple «\u00a0sud\u00a0» pèse 65 fois plus lourd qu'un exemple «\u00a0nord-ouest\u00a0»."
            : "The network learns direction and intensity at the same time. Western Pacific cyclones rarely head south: 9 examples out of 1,816, against 584 to the north-west. So each class is weighted by the inverse of its frequency. The downside is that a single “south” example weighs 65 times more than a “north-west” one.",
          figure: (
            <Formula
              terms={
                fr
                  ? [
                      { symbol: "EC", text: "l'entropie croisée, qui mesure l'écart entre les probabilités prédites et la bonne réponse" },
                      { symbol: "w", text: "le poids d'une classe\u00a0: nombre d'exemples / (nombre de classes × exemples de cette classe)" },
                    ]
                  : [
                      { symbol: "CE", text: "cross-entropy, which measures the gap between the predicted probabilities and the right answer" },
                      { symbol: "w", text: "the weight of a class: number of examples / (number of classes × examples of that class)" },
                    ]
              }
            >
              <i>L</i> = {fr ? "0,7 EC" : "0.7 CE"}
              <sub>
                <i>w</i>
              </sub>
              (direction) + {fr ? "0,3 EC" : "0.3 CE"}
              <sub>
                <i>w</i>
              </sub>
              ({fr ? "intensité" : "intensity"})
            </Formula>
          ),
        },
        {
          title: fr ? "Corriger le miroir, est-ce que ça aide\u00a0?" : "Does fixing the mirror help?",
          lead: fr
            ? "Près du centre des tempêtes du sud, le vent tourne en moyenne à 14,4 m/s dans le sens des aiguilles d'une montre. Après notre étape, il en reste 0,3. Avec un miroir complet, on retrouve 14,4 m/s dans l'autre sens, comme au nord (14,2). Pour en mesurer l'effet, le même réseau, entraîné avec six tirages différents, a été testé sur quatre versions du Pacifique Sud."
            : "Near the centre of southern storms, the wind turns at 14.4 m/s on average, clockwise. After our step, 0.3 is left. With a full mirror, we get 14.4 m/s the other way, as in the north (14.2). To measure the effect, the same network, trained with six different random draws, was tested on four versions of the South Pacific.",
          figure: (
            <DataTable
              head={
                fr
                  ? ["Données du Pacifique Sud", "Directions justes", "Intensités justes"]
                  : ["South Pacific data", "Directions right", "Intensities right"]
              }
              rows={
                fr
                  ? [
                      ["Comme en mars", "32,5\u00a0±\u00a04,9\u00a0%", "40,0\u00a0±\u00a04,9\u00a0%"],
                      ["Vent retourné en entier", "37,2\u00a0±\u00a03,3\u00a0%", "40,6\u00a0±\u00a05,5\u00a0%"],
                      ["Latitude retournée seulement", "29,5\u00a0±\u00a03,5\u00a0%", "43,5\u00a0±\u00a04,2\u00a0%"],
                      ["Les deux", "33,1\u00a0±\u00a03,3\u00a0%", "43,3\u00a0±\u00a03,4\u00a0%"],
                    ]
                  : [
                      ["As in March", "32.5\u00a0±\u00a04.9%", "40.0\u00a0±\u00a04.9%"],
                      ["Wind fully mirrored", "37.2\u00a0±\u00a03.3%", "40.6\u00a0±\u00a05.5%"],
                      ["Latitude mirrored only", "29.5\u00a0±\u00a03.5%", "43.5\u00a0±\u00a04.2%"],
                      ["Both", "33.1\u00a0±\u00a03.3%", "43.3\u00a0±\u00a03.4%"],
                    ]
              }
              minWidth={290}
              caption={
                fr
                  ? "Moyenne et écart-type sur six entraînements, décembre 2026. Les différences restent du même ordre que l'écart d'un entraînement à l'autre. Les sept autres modèles n'ont pas été retestés."
                  : "Mean and standard deviation over six training runs, December 2026. The differences are of the same order as the spread between runs. The other seven models have not been tested again."
              }
            />
          ),
        },
        {
          title: fr ? "Ce que la relecture a trouvé d'autre" : "What else the review found",
          lead: fr
            ? "Aucun de ces points n'était dans notre rapport. Ils comptent pourtant plus que quelques points d'écart entre deux modèles."
            : "None of these points were in our report. Yet they matter more than a few points between two models.",
          figure: (
            <DataTable
              head={fr ? ["Où", "Ce qui se passe", "Conséquence"] : ["Where", "What happens", "Consequence"]}
              minWidth={760}
              rows={
                fr
                  ? [
                      [
                        "Carte de rotation du vent",
                        "La latitude décroît d'une ligne à l'autre, et la formule n'en tient pas compte\u00a0: un de ses deux termes a le mauvais signe.",
                        "Presque nulle au centre des tempêtes du nord, très forte au centre de celles du sud. Elle trahit l'océan.",
                      ],
                      [
                        "Position de la tempête",
                        "Retirée d'une entrée du modèle, elle est restée dans une autre, sous le nom de «\u00a0décalage\u00a0».",
                        "Le modèle peut encore deviner l'hémisphère.",
                      ],
                      [
                        "Lecture des fichiers",
                        "Les dossiers de 2020 et 2021 sont écrits en minuscules, et le code cherchait des majuscules.",
                        "44 tempêtes perdues, 1\u00a0816 exemples d'entraînement au lieu de 3\u00a0252.",
                      ],
                      [
                        "Distance entre bassins",
                        "Le critère de direction compare des hauteurs de barres sans savoir à quel secteur elles correspondent.",
                        "Il ne voit pas que nord et sud sont opposés. Le miroir ramène leur vrai écart de 0,66 à 0,22.",
                      ],
                    ]
                  : [
                      [
                        "Map of wind rotation",
                        "Latitude decreases from one row to the next, and the formula ignores it: one of its two terms has the wrong sign.",
                        "Almost zero at the centre of northern storms, very strong at the centre of southern ones. It gives the ocean away.",
                      ],
                      [
                        "Position of the storm",
                        "Removed from one input of the model, it stayed in another, under the name “offset”.",
                        "The model can still guess the hemisphere.",
                      ],
                      [
                        "Reading the files",
                        "The folders of 2020 and 2021 are written in lower case, and the code looked for capitals.",
                        "44 storms lost, 1,816 training examples instead of 3,252.",
                      ],
                      [
                        "Distance between basins",
                        "The direction criterion compares bar heights without knowing which sector they belong to.",
                        "It does not see that north and south are opposite. The mirror brings their real gap from 0.66 down to 0.22.",
                      ],
                    ]
              }
              caption={
                fr
                  ? "L'écart entre deux roses des directions va de 0 quand elles sont identiques à 1 quand elles n'ont aucune direction commune."
                  : "The gap between two direction roses goes from 0 when they are identical to 1 when they have no direction in common."
              }
            />
          ),
        },
      ]}
      hood={
        fr
          ? [
              {
                icon: Boxes,
                title: "Les modèles",
                points: [
                  "Trois familles\u00a0: ceux qui lisent par morceaux (U-Net, ResNet-152), ceux qui passent par les ondes (FNO, U-FNO) et ceux à qui l'on impose des lois physiques (PI-GAN, SCANet).",
                  "Le plus gros, ResNet-152, est le moins bon sur la direction après transfert.",
                ],
              },
              {
                icon: RefreshCw,
                title: "Réentraîner un peu n'aide pas toujours",
                points: [
                  "Avec 354 exemples du Pacifique Sud, l'intensité s'améliore pour 6 modèles sur 8.",
                  "La direction se dégrade pour 4 modèles sur 8, jusqu'à 9,8 points de moins.",
                ],
              },
              {
                icon: Scale,
                title: "Limites",
                points: [
                  "Dans le Pacifique Sud, un seul des huit modèles, SCANet, fait mieux que la règle «\u00a0la tempête garde son cap\u00a0» (37,3\u00a0% de directions justes).",
                  "Sur l'intensité, un seul modèle fait mieux, après transfert, qu'une réponse constante, et de peu.",
                  "Plusieurs modèles savent à quel stade de sa vie se trouve la tempête, ce qu'un vrai prévisionniste ignore. Le FNO de cette page ne l'utilise pas.",
                  "Aucune comparaison avec une prévision opérationnelle.",
                ],
              },
              {
                icon: History,
                title: "Mars et décembre",
                points: [
                  "Les scores du classement sont ceux de mars 2026, rendus avec le projet.",
                  "Le FNO a été réentraîné en décembre avec les mêmes réglages\u00a0: 47,5 et 34,3\u00a0%, comme en mars au dixième près.",
                ],
              },
              {
                icon: Users,
                title: "Ma part et les données",
                points: [
                  "L'analyse comparée des bassins et le modèle FNO. Les autres modèles sont le travail de l'équipe.",
                  "Données\u00a0: TropiCycloneNet (Huang et al., Nature Communications 16, 5923, 2025), licence CC BY 4.0. Côtes\u00a0: Natural Earth.",
                ],
              },
            ]
          : [
              {
                icon: Boxes,
                title: "The models",
                points: [
                  "Three families: those that read in patches (U-Net, ResNet-152), those that go through waves (FNO, U-FNO) and those held to physical laws (PI-GAN, SCANet).",
                  "The largest, ResNet-152, is the weakest on direction after transfer.",
                ],
              },
              {
                icon: RefreshCw,
                title: "A little retraining does not always help",
                points: [
                  "With 354 South Pacific examples, intensity improves for 6 models out of 8.",
                  "Direction gets worse for 4 models out of 8, by up to 9.8 points.",
                ],
              },
              {
                icon: Scale,
                title: "Limits",
                points: [
                  "In the South Pacific, only one of the eight models, SCANet, beats the rule “the storm keeps its heading” (37.3% of directions right).",
                  "On intensity, only one model beats a constant answer after transfer, and not by much.",
                  "Several models know how far into its life the storm is, which a real forecaster does not. The FNO on this page does not use it.",
                  "No comparison with an operational forecast.",
                ],
              },
              {
                icon: History,
                title: "March and December",
                points: [
                  "The scores of the ranking are those of March 2026, handed in with the project.",
                  "The FNO was trained again in December with the same settings: 47.5 and 34.3%, the same as in March to the first decimal.",
                ],
              },
              {
                icon: Users,
                title: "My part, and the data",
                points: [
                  "The comparative analysis of the basins and the FNO model. The other models are the team's work.",
                  "Data: TropiCycloneNet (Huang et al., Nature Communications 16, 5923, 2025), CC BY 4.0 licence. Coastlines: Natural Earth.",
                ],
              },
            ]
      }
    />
  );
}
