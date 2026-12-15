import { Camera, Info, Layers, Lightbulb, RotateCw, Ruler, Scale, ScanEye, SlidersHorizontal, SunMedium } from "lucide-react";
import { useTranslation } from "react-i18next";
import { MicrorobotAccent } from "../components/portfolio/accents";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { PairBars, SplitStrips, type PairRow } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Camera,
          title: "Une seule image",
          text: "Pas de caméra stéréo\u00a0: l'inclinaison et la profondeur se lisent sur une image de microscope ordinaire.",
        },
        {
          icon: ScanEye,
          title: "Un robot transparent",
          text: "Peu de contraste, et des anneaux de diffraction tout autour.",
        },
        {
          icon: Ruler,
          title: "Des poses très proches",
          text: "40 orientations à distinguer, parfois séparées de 5 degrés seulement.",
        },
      ]
    : [
        {
          icon: Camera,
          title: "A single image",
          text: "No stereo camera: tilt and depth have to be read from one ordinary microscope image.",
        },
        {
          icon: ScanEye,
          title: "A transparent robot",
          text: "Little contrast, and diffraction rings all around it.",
        },
        {
          icon: Ruler,
          title: "Poses very close together",
          text: "40 orientations to tell apart, sometimes only 5 degrees from each other.",
        },
      ];
}

function lessonTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Lightbulb,
          title: "Découper par séquence",
          text: "Dans une vidéo, une image isolée n'est jamais un exemple indépendant.",
        },
        {
          icon: RotateCw,
          title: "Regarder les images brutes",
          text: "Une partie d'entre elles étaient tournées\u00a0: le chargement ignorait l'orientation inscrite dans le fichier.",
        },
        {
          icon: Scale,
          title: "Commencer petit",
          text: "MobileNetV3 atteint environ 99\u00a0% avec 4,3 millions de paramètres. VGG16 en a 134 millions et s'arrête à 95,5\u00a0%.",
        },
      ]
    : [
        {
          icon: Lightbulb,
          title: "Split by sequence",
          text: "In a video, a single frame is never an independent example.",
        },
        {
          icon: RotateCw,
          title: "Look at the raw images",
          text: "Some of them were rotated: the loader ignored the orientation written in the file.",
        },
        {
          icon: Scale,
          title: "Start small",
          text: "MobileNetV3 reaches about 99% with 4.3 million parameters. VGG16 has 134 million and stops at 95.5%.",
        },
      ];
}

/** Same code, same day: only the way the data is split changes. */
const SPLITS: PairRow[] = [
  { label: "ResNet34", first: 99.5, second: 74 },
  { label: "ResNet18", first: 99.25, second: 72.5 },
  { label: "MobileNetV2", first: 99, second: 64 },
  { label: "DeepCNN", first: 98.25, second: 58.5 },
  { label: "VGG16", first: 95, second: 33.5 },
  { label: "SimpleCNN", first: 94.5, second: 25.5 },
];

/**
 * Microrobot pose and depth (/projets/microrobot), an individual deep learning
 * project at Imperial. The page is built on the gap between the two ways of
 * splitting the data. The dataset is not ours: no microscope image is shown.
 */
export function ProjectMicrorobotPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");
  const percent = (n: number) => (fr ? `${String(n).replace(".", ",")}\u00a0%` : `${n}%`);

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      visual={<MicrorobotAccent />}
      eyebrow={fr ? "Recherche · vision par ordinateur" : "Research · computer vision"}
      title={fr ? "Pose d'un microrobot" : "Microrobot pose"}
      tags={["PyTorch", "ResNet", "VGG16", "MobileNetV3", "Transfer learning", "Optuna"]}
      tagline={
        fr
          ? "Retrouver l'inclinaison et la profondeur d'un robot de quelques micromètres à partir d'une seule image de microscope. Le modèle atteint 99,75\u00a0% de réussite, et le plus intéressant est de comprendre pourquoi ce chiffre est trop beau."
          : "Recovering the tilt and depth of a robot a few micrometres wide from a single microscope image. The model reaches 99.75% accuracy, and the interesting part is why that number is too good."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Projet individuel" },
              { label: "Contexte", value: "Cours de deep learning, Imperial College London" },
              { label: "Période", value: "Automne 2025" },
              { label: "État", value: "Terminé" },
            ]
          : [
              { label: "Role", value: "Individual project" },
              { label: "Context", value: "Deep learning course, Imperial College London" },
              { label: "Period", value: "Autumn 2025" },
              { label: "Status", value: "Completed" },
            ]
      }
      stats={
        fr
          ? [
              { value: "99,75\u00a0%", label: "de poses justes quand les images de test sont tirées au hasard, soit une erreur sur 400" },
              { value: "74\u00a0%", label: "quand le test porte sur la fin des vidéos, pour la même architecture" },
              { value: "2 000", label: "images, pour 40 orientations" },
            ]
          : [
              { value: "99.75%", label: "of poses right when test images are drawn at random, one error in 400" },
              { value: "74%", label: "when the test uses the end of the videos, for the same architecture" },
              { value: "2,000", label: "images, for 40 orientations" },
            ]
      }
      overview={[
        {
          title: fr ? "Savoir comment le robot est tourné, pour le piloter" : "Knowing how the robot is turned, to steer it",
          lead: fr
            ? "Ces robots se déplacent avec des faisceaux laser et peuvent pousser une cellule sans l'éclairer directement. Les piloter automatiquement demande de connaître leur orientation et leur profondeur."
            : "These robots are moved with laser beams and can push a cell without shining light straight onto it. Steering them automatically means knowing their orientation and depth.",
          figure: <TileGrid tiles={problemTiles(fr)} />,
        },
        {
          title: fr ? "Un score trop beau vient souvent des données" : "A score that good often comes from the data",
          lead: fr
            ? "Chaque pose a été filmée en une seule vidéo, et deux images qui se suivent sont presque identiques. Si l'on répartit les images au hasard entre l'entraînement et le test, le modèle est interrogé sur des images qu'il a presque déjà vues."
            : "Each pose was filmed as one continuous video, and two images in a row are almost identical. If the images are split at random between training and testing, the model is questioned on images it has almost seen already.",
          figure: <SplitStrips fr={fr} />,
        },
        {
          title: fr ? "Même code, autre découpage\u00a0: 25 points de moins" : "Same code, different split: 25 points lower",
          lead: fr
            ? "J'ai donc refait le test en gardant la fin de chaque vidéo pour l'examen. Tous les modèles y perdent, et les plus simples s'effondrent."
            : "So I ran the test again, keeping the end of each video for the exam. Every model loses accuracy, and the simplest ones collapse.",
          figure: (
            <>
              <PairBars
                rows={SPLITS}
                first={fr ? "découpage aléatoire" : "random split"}
                second={fr ? "découpage chronologique" : "chronological split"}
                format={percent}
              />
              <FigureNote icon={Info}>
                {fr
                  ? "Le test chronologique est aussi plus difficile, car il contient des profondeurs absentes de l'entraînement. Les 74\u00a0% ne mesurent donc pas la seule fuite de données, et la performance sur de nouvelles vidéos reste à établir."
                  : "The chronological test is also harder, because it contains depths that are missing from training. So 74% does not measure the leak alone, and performance on new footage is still to be established."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Ce que j'en retiens" : "What I take from it",
          lead: fr
            ? "Le rapport garde le découpage aléatoire et signale ce doute. Le score chronologique aurait dû passer en premier."
            : "The report keeps the random split and states this doubt. The chronological score should have come first.",
          figure: <TileGrid tiles={lessonTiles(fr)} />,
        },
      ]}
      hood={
        fr
          ? [
              {
                icon: Layers,
                title: "Les modèles",
                points: [
                  "Pose\u00a0: deux CNN écrits de zéro, puis ResNet18, ResNet34, VGG16 et MobileNetV3 préentraînés sur ImageNet.",
                  "Première couche ramenée à un seul canal, en moyennant les poids RVB.",
                  "Profondeur\u00a0: régression avec ResNet34, R² de 0,983 et erreur moyenne de 0,028 sur une échelle de 0 à 1, en découpage aléatoire.",
                ],
              },
              {
                icon: SunMedium,
                title: "Une augmentation qui respecte la physique",
                points: [
                  "Ni miroir ni rotation pour la pose\u00a0: ils changeraient la réponse.",
                  "Luminosité et contraste variables pour la profondeur, afin que le modèle ne se fie pas à l'éclairage.",
                ],
              },
              {
                icon: SlidersHorizontal,
                title: "Réglage et limites",
                points: [
                  "25 essais Optuna d'un côté, un vote entre modèles de l'autre\u00a0: 99,25\u00a0% dans les deux cas, donc aucun gain.",
                  "Une seule forme de robot, 40 des 126 poses possibles, un seul tirage aléatoire.",
                  "Données fournies par le cours\u00a0: un sous-ensemble d'OTMR (Wei et Zhang, MARSS 2025).",
                ],
              },
            ]
          : [
              {
                icon: Layers,
                title: "The models",
                points: [
                  "Pose: two CNNs written from scratch, then ResNet18, ResNet34, VGG16 and MobileNetV3 pretrained on ImageNet.",
                  "First layer reduced to a single channel, by averaging the RGB weights.",
                  "Depth: regression with ResNet34, R² of 0.983 and a mean error of 0.028 on a 0 to 1 scale, with the random split.",
                ],
              },
              {
                icon: SunMedium,
                title: "Augmentation that respects the physics",
                points: [
                  "No flips or rotations for pose: they would change the answer.",
                  "Varying brightness and contrast for depth, so that the model does not rely on the lighting.",
                ],
              },
              {
                icon: SlidersHorizontal,
                title: "Tuning and limits",
                points: [
                  "25 Optuna trials on one side, a vote between models on the other: 99.25% in both cases, so no gain.",
                  "One robot shape, 40 of the 126 possible poses, a single random seed.",
                  "Data supplied by the course: a subset of OTMR (Wei and Zhang, MARSS 2025).",
                ],
              },
            ]
      }
    />
  );
}
