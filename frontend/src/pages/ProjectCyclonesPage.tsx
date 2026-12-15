import { Boxes, Compass, Database, EyeOff, FlipVertical2, Info, RefreshCw, Scale, Split, Tornado, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CycloneAccent } from "../components/portfolio/accents";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { BasinMatrix, PairBars, type PairRow } from "../components/portfolio/ResearchFigures";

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
          text: "54 variables sur 94 sont retirées, parce qu'elles révélaient le bassin au modèle.",
        },
        {
          icon: Split,
          title: "Séparer par tempête",
          text: "Jamais par instant\u00a0: deux relevés espacés de six heures se ressemblent trop.",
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
          text: "54 of 94 variables are removed, because they gave the basin away to the model.",
        },
        {
          icon: Split,
          title: "Split by storm",
          text: "Never by time step: two readings six hours apart are too much alike.",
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
 * Imperial. My part is the analysis of the basins and the FNO baseline, and
 * the page says so. Data: TropiCycloneNet, CC BY 4.0, credited on the page.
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
              { label: "Rôle", value: "Analyse des bassins et modèle FNO de référence, en équipe de 3" },
              { label: "Contexte", value: "Cours de ML pour le climat, Imperial College London" },
              { label: "Période", value: "Mars 2026" },
              { label: "État", value: "Terminé" },
            ]
          : [
              { label: "Role", value: "Basin analysis and FNO baseline, in a team of 3" },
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
            ? "Un modèle entraîné sur le seul Pacifique Sud aurait trop peu d'exemples. D'où l'idée d'apprendre ailleurs, puis de transférer."
            : "A model trained on the South Pacific alone would have too few examples. Hence the idea of learning elsewhere, then transferring.",
          figure: <TileGrid tiles={problemTiles(fr)} />,
        },
        {
          title: fr ? "Choisir le bon océan de départ" : "Choosing the right ocean to learn from",
          lead: fr
            ? "J'ai comparé les six bassins deux à deux. Parmi les quinze paires, le Pacifique Ouest et le Pacifique Sud sont les plus proches, ce qui justifie de transférer de l'un à l'autre."
            : "I compared the six basins in pairs. Of the fifteen pairs, the Western and South Pacific are the closest, which supports transferring from one to the other.",
          figure: <BasinMatrix fr={fr} />,
        },
        {
          title: fr ? "Rendre les deux hémisphères comparables" : "Making the two hemispheres comparable",
          lead: fr
            ? "Avant tout entraînement, les données sont préparées pour que le test de transfert ait un sens."
            : "Before any training, the data is prepared so that the transfer test means something.",
          figure: <TileGrid tiles={preparationTiles(fr)} />,
        },
        {
          title: fr ? "Une partie du savoir passe l'équateur" : "Part of the knowledge crosses the equator",
          lead: fr
            ? "Sans réentraînement, les huit modèles font mieux que la réponse la plus fréquente, parfois de très peu. Tous perdent entre 13 et 24 points sur la direction."
            : "Without retraining, all eight models beat the most frequent answer, some of them barely. They all lose between 13 and 24 points on direction.",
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
                  ? "Direction à 24 heures, parmi huit secteurs. Un seul entraînement par modèle\u00a0: l'ordre entre modèles proches n'est pas établi."
                  : "Direction at 24 hours, among eight sectors. One training run per model: the order between close models is not established."}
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
                  "Trois familles\u00a0: convolutions (U-Net, ResNet-152), opérateurs de Fourier (FNO, U-FNO) et modèles avec contrainte physique (PI-GAN, SCANet).",
                  "Le plus gros, ResNet-152, est le moins bon sur la direction après transfert.",
                  "Entrées\u00a0: une grille de vent, d'altitude de pression et de température de mer centrée sur la tempête, et sa trajectoire.",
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
                  "Sur l'intensité, un seul modèle fait mieux, après transfert, qu'une réponse constante, et de peu.",
                  "Plusieurs modèles savent à quel stade de sa vie se trouve la tempête, ce qu'un vrai prévisionniste ignore.",
                  "Aucune comparaison avec une prévision opérationnelle.",
                ],
              },
              {
                icon: Users,
                title: "Ma part et les données",
                points: [
                  "L'analyse comparée des bassins et le modèle FNO de référence. Les autres modèles sont le travail de l'équipe.",
                  "Données\u00a0: TropiCycloneNet (Huang et al., Nature Communications, 2025), licence CC BY 4.0.",
                ],
              },
            ]
          : [
              {
                icon: Boxes,
                title: "The models",
                points: [
                  "Three families: convolutions (U-Net, ResNet-152), Fourier operators (FNO, U-FNO) and models with a physics constraint (PI-GAN, SCANet).",
                  "The largest, ResNet-152, is the weakest on direction after transfer.",
                  "Inputs: a grid of wind, pressure height and sea temperature centred on the storm, and its track.",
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
                  "On intensity, only one model beats a constant answer after transfer, and not by much.",
                  "Several models know how far into its life the storm is, which a real forecaster does not.",
                  "No comparison with an operational forecast.",
                ],
              },
              {
                icon: Users,
                title: "My part, and the data",
                points: [
                  "The comparative analysis of the basins and the FNO baseline. The other models are the team's work.",
                  "Data: TropiCycloneNet (Huang et al., Nature Communications, 2025), CC BY 4.0 licence.",
                ],
              },
            ]
      }
    />
  );
}
