import { Boxes, Compass, Database, EyeOff, FlipVertical2, Info, RefreshCw, Scale, Split, Tornado, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CycloneAccent } from "../components/portfolio/accents";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { BasinMatrix, LearningCurve, PairBars, WaveFigure, type PairRow } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Database,
          title: "Peu de cyclones enregistrés",
          text: "30 tempêtes du Pacifique Sud dans nos données, contre 87 dans le Pacifique Ouest.",
        },
        {
          icon: Compass,
          title: "Un autre hémisphère",
          text: "Au sud de l'équateur, les cyclones tournent et s'incurvent dans l'autre sens.",
        },
        {
          icon: Tornado,
          title: "Deux choses à prévoir",
          text: "La direction de la tempête et l'évolution de son intensité, 24 heures à l'avance.",
        },
      ]
    : [
        {
          icon: Database,
          title: "Few recorded cyclones",
          text: "30 South Pacific storms in our data, against 87 in the Western Pacific.",
        },
        {
          icon: Compass,
          title: "Another hemisphere",
          text: "South of the equator, cyclones spin and curve the other way.",
        },
        {
          icon: Tornado,
          title: "Two things to predict",
          text: "The storm's direction and how its intensity changes, 24 hours ahead.",
        },
      ];
}

function preparationTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: FlipVertical2,
          title: "Retourner le Pacifique Sud",
          text: "Vent et directions passent en miroir\u00a0: «\u00a0vers le pôle\u00a0» veut dire la même chose dans les deux hémisphères.",
        },
        {
          icon: EyeOff,
          title: "Cacher les raccourcis",
          text: "54 variables sur 94 sont retirées, par exemple la latitude, parce qu'elles trahissaient l'océan.",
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
          text: "Wind and directions are flipped, so that \"towards the pole\" means the same thing in both hemispheres.",
        },
        {
          icon: EyeOff,
          title: "Hide the shortcuts",
          text: "54 of 94 variables are removed, latitude for example, because they gave the ocean away.",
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

/**
 * Cross-basin cyclone forecasting (/projets/cyclones), a team project at
 * Imperial. My part is the analysis of the basins and the FNO, and the page
 * says so. Data: TropiCycloneNet, CC BY 4.0, credited on the page.
 */
export function ProjectCyclonesPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");
  const percent = (n: number) => (fr ? `${n.toFixed(1).replace(".", ",")}\u00a0%` : `${n.toFixed(1)}%`);

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      visual={<CycloneAccent />}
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
          title: fr ? "Prévoir là où les données manquent" : "Predicting where data is scarce",
          lead: fr
            ? "Un modèle apprend à partir d'exemples, et le Pacifique Sud en offre trop peu. Nous avons donc entraîné nos modèles sur les cyclones du Pacifique Ouest, plus nombreux, puis nous les avons testés tels quels sur ceux du Sud. C'est ce qu'on appelle un transfert."
            : "A model learns from examples, and the South Pacific offers too few of them. So we trained our models on Western Pacific cyclones, which are more numerous, then tested them as they were on the southern ones. This is called a transfer.",
          figure: <TileGrid tiles={problemTiles(fr)} />,
        },
        {
          title: fr ? "Choisir le bon océan de départ" : "Choosing the right ocean to learn from",
          lead: fr
            ? "Un transfert a plus de chances de marcher entre deux océans qui se ressemblent. Nos données couvrent six grandes zones de cyclones, appelées bassins. Je les ai comparées deux à deux, sur cinq critères comme le vent ou la température de la mer. Le Pacifique Ouest et le Pacifique Sud forment la paire la plus proche."
            : "A transfer is more likely to work between two oceans that look alike. Our data covers six large cyclone areas, called basins. I compared them in pairs, on five criteria such as wind and sea temperature. The Western and South Pacific are the closest pair.",
          figure: <BasinMatrix fr={fr} />,
        },
        {
          title: fr ? "Rendre les deux hémisphères comparables" : "Making the two hemispheres comparable",
          lead: fr
            ? "Deux pièges menaçaient le test. Au sud de l'équateur, les cyclones tournent dans l'autre sens, ce qui peut dérouter un modèle formé au nord. Et un modèle qui devine de quel océan vient une tempête peut répondre par habitude, sans regarder la tempête elle-même."
            : "Two things could spoil the test. South of the equator, cyclones spin the other way, which can confuse a model trained in the north. And a model that guesses which ocean a storm comes from can answer out of habit, without looking at the storm itself.",
          figure: <TileGrid tiles={preparationTiles(fr)} />,
        },
        {
          title: fr ? "Mon modèle lit la carte comme une somme d'ondes" : "My model reads the map as a sum of waves",
          lead: fr ? (
            <>
              <p>
                Un réseau de neurones classique regarde une carte par petits morceaux, puis élargit peu à peu. Le mien, un FNO
                (Fourier Neural Operator), commence par décomposer toute la carte en ondes, des plus larges aux plus fines, un peu
                comme on sépare les graves et les aigus d'un son. Il apprend ensuite sur les plus larges.
              </p>
              <p className="mt-4">
                L'intérêt pour un cyclone, c'est que sa route dépend beaucoup des vents qui l'entourent, loin de son centre. Les
                ondes larges décrivent toute la carte d'un coup, sans attendre d'avoir assemblé les morceaux.
              </p>
            </>
          ) : (
            <>
              <p>
                A standard neural network looks at a map in small patches, then widens its view step by step. Mine, an FNO (Fourier
                Neural Operator), starts by breaking the whole map into waves, from the broadest to the finest, a little like
                separating the bass and the treble of a sound. It then learns from the broadest ones.
              </p>
              <p className="mt-4">
                This is useful for a cyclone because its path depends a lot on the winds around it, far from its centre. Broad waves
                describe the whole map at once, without having to piece the patches together.
              </p>
            </>
          ),
          figure: <WaveFigure fr={fr} />,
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
            ? "Chaque modèle doit choisir entre huit directions. Dans le Pacifique Sud, répondre toujours la plus fréquente donnerait 24,8\u00a0% de bonnes réponses. Les huit modèles font mieux, certains de très peu, et tous perdent entre 13 et 24 points en changeant d'océan. Mon FNO arrive quatrième, avec une perte parmi les deux plus faibles."
            : "Each model has to choose between eight directions. In the South Pacific, always giving the most frequent one would be right 24.8% of the time. All eight models do better, some of them barely, and they all lose between 13 and 24 points when they change ocean. My FNO comes fourth, with one of the two smallest losses.",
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
                  ? "Part de directions justes à 24 heures, au dernier entraînement de chaque modèle. Entre deux scores proches, un nouvel entraînement pourrait changer l'ordre."
                  : "Share of directions right at 24 hours, for the last training run of each model. Between two close scores, another run could change the order."}
              </FigureNote>
            </>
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
                  "En entrée\u00a0: une carte de 20 degrés de côté centrée sur la tempête (vent, pression, température de la mer) et sa trajectoire.",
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
                  "Supposer que la tempête garde son cap donne 37,9\u00a0% de directions justes dans le Pacifique Sud, sur les relevés où ce calcul est possible. Seul SCANet fait mieux.",
                  "Sur l'intensité, un seul modèle fait mieux, après transfert, qu'une réponse constante, et de peu.",
                  "Plusieurs modèles savent à quel stade de sa vie se trouve la tempête, ce qu'un vrai prévisionniste ignore.",
                  "Aucune comparaison avec une prévision opérationnelle.",
                ],
              },
              {
                icon: Users,
                title: "Ma part et les données",
                points: [
                  "L'analyse comparée des bassins et le modèle FNO. Les autres modèles sont le travail de l'équipe.",
                  "Données\u00a0: TropiCycloneNet (Huang et al., Nature Communications, 2025), licence CC BY 4.0.",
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
                  "Inputs: a map 20 degrees wide centred on the storm (wind, pressure, sea temperature) and its track.",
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
                  "Assuming that the storm keeps its heading gives 37.9% of directions right in the South Pacific, on the readings where this can be computed. Only SCANet does better.",
                  "On intensity, only one model beats a constant answer after transfer, and not by much.",
                  "Several models know how far into its life the storm is, which a real forecaster does not.",
                  "No comparison with an operational forecast.",
                ],
              },
              {
                icon: Users,
                title: "My part, and the data",
                points: [
                  "The comparative analysis of the basins and the FNO model. The other models are the team's work.",
                  "Data: TropiCycloneNet (Huang et al., Nature Communications, 2025), CC BY 4.0 licence.",
                ],
              },
            ]
      }
    />
  );
}
