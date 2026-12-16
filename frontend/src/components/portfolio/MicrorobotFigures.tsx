import type { ReactNode } from "react";
import { Legend, LoopVideo, MediaFigure, type VideoLabel } from "./ProjectMedia";

/**
 * Figures of the microrobot page. The microscope images come from the OTMR
 * dataset, published under the MIT licence: the credit has to stay. The
 * similarity measures, the heat maps and the second confusion matrix were
 * computed in December 2026 from the saved models, and the page says so.
 */

const DIR = "/portfolio/microrobot";
const CYAN = "#22d3ee";
const VIOLET = "#9489e5";
const AMBER = "#fbbf24";

const CREDIT = {
  fr: "Images\u00a0: jeu de données OTMR, L. Wei et D. Zhang, Imperial College London, licence MIT.",
  en: "Images: OTMR dataset, L. Wei and D. Zhang, Imperial College London, MIT licence.",
};

const angles = (fr: boolean) => [
  { color: VIOLET, text: fr ? "tangage\u00a0: il pique du nez" : "pitch: the nose goes down" },
  { color: CYAN, text: fr ? "roulis\u00a0: il penche sur le côté" : "roll: it leans to one side" },
];

interface PlateProps {
  file: string;
  height: number;
  alt: string;
  legend?: ReactNode;
  caption: ReactNode;
  labels?: VideoLabel[];
}

/** A still plate, with the names of its panels set over it. */
function Plate({ file, height, alt, legend, caption, labels }: PlateProps) {
  return (
    <MediaFigure ratio={1600 / height} legend={legend} caption={caption}>
      <div className="relative overflow-hidden rounded-xl bg-[#0b0e1a]">
        <img
          src={`${DIR}/${file}`}
          alt={alt}
          width={1600}
          height={height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
        {labels?.map((l) => (
          <span
            key={l.text}
            className="pointer-events-none absolute text-[10px] font-medium leading-none text-white sm:mt-[1%] sm:text-sm"
            style={{ top: `${l.top}%`, left: `${l.left ?? 0}%` }}
          >
            {l.text}
          </span>
        ))}
      </div>
    </MediaFigure>
  );
}

/** Eighteen of the forty poses, as the microscope sees them. */
export function PoseGrid({ fr }: { fr: boolean }) {
  return (
    <Plate
      file="poses.webp"
      height={900}
      alt={
        fr
          ? "Dix-huit images grises du même robot, un corps ovale et deux bras terminés par une boule, entouré d'anneaux. Sa silhouette change avec l'angle."
          : "Eighteen grey images of the same robot, an oval body and two arms ending in a ball, surrounded by rings. Its outline changes with the angle."
      }
      legend={<Legend items={angles(fr)} />}
      caption={
        fr
          ? `Le même robot sous 18 des 40 orientations, angles en degrés. ${CREDIT.fr}`
          : `The same robot in 18 of the 40 orientations, angles in degrees. ${CREDIT.en}`
      }
    />
  );
}

/** The flat image on one side, the attitude to recover on the other. */
export function PoseReplay({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 900}
      legend={<Legend items={angles(fr)} />}
      caption={
        fr
          ? `À gauche, de vraies images, une par orientation. À droite, une maquette ajoutée pour aider à lire la pose\u00a0: ce n'est pas le plan des auteurs, et une seule vue ne dit pas quelle boule est la plus proche. ${CREDIT.fr}`
          : `On the left, real images, one per orientation. On the right, a model added to help read the pose: it is not the authors' drawing, and a single view does not tell which ball is closer. ${CREDIT.en}`
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/pose-3d.mp4`}
        poster={`${DIR}/pose-3d.webp`}
        width={1600}
        height={900}
        controlBottom={17}
        label={
          fr
            ? "Le robot se redresse de 0 à 90 degrés, puis penche sur le côté. À chaque angle, l'image du microscope change de forme."
            : "The robot tips from 0 to 90 degrees, then leans to one side. At each angle, the microscope image changes shape."
        }
        labels={[
          { top: 4, left: 2.8, text: fr ? "Au microscope" : "Microscope" },
          { top: 4, left: 51.6, text: fr ? "Pose à retrouver" : "Pose to recover" },
        ]}
      />
    </MediaFigure>
  );
}

/** Each test image beside its closest training image, under both splits. */
export function TwinImages({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 900}
      legend={
        <Legend
          items={[
            { color: VIOLET, text: fr ? "images d'entraînement" : "training images" },
            { color: CYAN, text: fr ? "images de test" : "test images" },
            { color: AMBER, text: fr ? "différence, et ressemblance de 0 à 1" : "difference, and similarity from 0 to 1" },
          ]}
        />
      }
      caption={
        fr
          ? `Une même pose, vue avec les deux découpages\u00a0: d'abord le tirage au hasard, puis la fin de la vidéo. Pour chaque image de test, l'image d'entraînement la plus ressemblante. En bas, la place des 50 images dans la vidéo. Mesures faites en décembre 2026. ${CREDIT.fr}`
          : `One pose under the two splits: first the random draw, then the end of the video. For each test image, the most similar training image. At the bottom, where the 50 images sit in the video. Measured in December 2026. ${CREDIT.en}`
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/sequence.mp4`}
        poster={`${DIR}/sequence.webp`}
        width={1600}
        height={900}
        controlBottom={43}
        label={
          fr
            ? "Avec le tirage au hasard, les deux images sont presque identiques, ressemblance autour de 0,99. Avec le découpage chronologique, elles diffèrent nettement, autour de 0,4."
            : "With the random draw, the two images are almost identical, similarity around 0.99. With the chronological split, they clearly differ, around 0.4."
        }
        labels={[
          { top: 4, left: 2.8, text: fr ? "Déjà apprise" : "Already learned" },
          { top: 4, left: 35, text: fr ? "À deviner" : "To be guessed" },
          { top: 4, left: 67.2, text: fr ? "Différence" : "Difference" },
        ]}
      />
    </MediaFigure>
  );
}

/** Which pose is taken for which, with the two ways of splitting the data. */
export function ConfusionPair({ fr }: { fr: boolean }) {
  return (
    <Plate
      file="confusion.webp"
      height={900}
      alt={
        fr
          ? "Deux grilles de 40 par 40. Dans celle de gauche, presque tout est sur la diagonale. Dans celle de droite, des points sont dispersés loin de la diagonale."
          : "Two grids of 40 by 40. In the left one, almost everything is on the diagonal. In the right one, points are scattered far from the diagonal."
      }
      legend={
        <Legend
          items={[
            { color: VIOLET, text: fr ? "bonne réponse" : "right answer" },
            { color: AMBER, text: fr ? "erreur" : "mistake" },
          ]}
        />
      }
      labels={[
        { top: 1.5, left: 2.6, text: fr ? "Découpage aléatoire" : "Random split" },
        { top: 1.5, left: 51.4, text: fr ? "Découpage chronologique" : "Chronological split" },
      ]}
      caption={
        fr
          ? "Une ligne par vraie pose, une colonne par pose prédite, rangées par tangage puis par roulis. À gauche, le modèle du rapport. À droite, la même recette réentraînée en décembre 2026 sur le découpage chronologique, car les poids de l'époque n'avaient pas été gardés\u00a0: 75,75\u00a0% de réussite, contre 74\u00a0% en 2025."
          : "One row per real pose, one column per predicted pose, sorted by pitch then by roll. On the left, the model of the report. On the right, the same recipe trained again in December 2026 on the chronological split, since the original weights had not been kept: 75.75% accuracy, against 74% in 2025."
      }
    />
  );
}

/** Where the score is sensitive: one mistake, then four right answers. */
export function HeatMaps({ fr }: { fr: boolean }) {
  return (
    <Plate
      file="gradcam.webp"
      height={820}
      alt={
        fr
          ? "Cinq images de robot, puis les mêmes avec les zones importantes en jaune. Elles couvrent surtout les bras et les boules, mais aussi des taches dans le fond."
          : "Five robot images, then the same ones with the important areas in yellow. They mostly cover the arms and the balls, but also some patches of background."
      }
      legend={
        <Legend
          items={[
            { color: AMBER, text: fr ? "zones qui pèsent dans la réponse" : "areas that weigh in the answer" },
            ...angles(fr).map((a) => ({ ...a, text: a.text.split(/ ?:/)[0] })),
          ]}
        />
      }
      caption={
        fr
          ? `Grad-CAM sur le modèle du rapport, en décembre 2026. Sous chaque image, la vraie pose, puis la réponse encadrée. La première est la seule erreur du modèle sur 400, les autres sont prises à intervalles réguliers, sans choix à la main. ${CREDIT.fr}`
          : `Grad-CAM on the model of the report, December 2026. Under each image, the real pose, then the answer in a box. The first is the model's only mistake out of 400, the others are taken at regular intervals, not hand-picked. ${CREDIT.en}`
      }
    />
  );
}

/** The same maps for a model tested on the end of the videos. */
export function HeatMapsEnd({ fr }: { fr: boolean }) {
  return (
    <Plate
      file="gradcam-chronological.webp"
      height={820}
      alt={
        fr
          ? "Cinq images de robot floues ou nettes. Sur les trois premières, mal reconnues, les zones importantes débordent largement sur le fond."
          : "Five robot images, some blurred. On the first three, which are misread, the important areas spill far into the background."
      }
      caption={
        fr
          ? `Même analyse sur un modèle sauvegardé en décembre 2025 et testé sur la fin des vidéos. Les trois premières réponses sont fausses. ${CREDIT.fr}`
          : `Same analysis on a model saved in December 2025 and tested on the end of the videos. The first three answers are wrong. ${CREDIT.en}`
      }
    />
  );
}

/** Predicted depth against true depth, and six images to see what it means. */
export function DepthPlate({ fr }: { fr: boolean }) {
  return (
    <Plate
      file="depth.webp"
      height={900}
      alt={
        fr
          ? "À gauche, un nuage de 400 points serré autour de la diagonale. À droite, six images de la même pose, plus ou moins nettes, avec leur profondeur vraie et prédite."
          : "On the left, a cloud of 400 points tight around the diagonal. On the right, six images of the same pose, more or less sharp, with their true and predicted depth."
      }
      legend={
        <Legend
          items={[
            { color: VIOLET, text: fr ? "vraie profondeur" : "true depth" },
            { color: CYAN, text: fr ? "profondeur prédite" : "predicted depth" },
          ]}
        />
      }
      caption={
        fr
          ? `Les 400 images de test du rapport, vraie profondeur en abscisse, prédite en ordonnée. 0 et 1 sont les deux bouts de la mise au point de chaque vidéo, pas des micromètres. ${CREDIT.fr}`
          : `The 400 test images of the report, true depth across, predicted depth up. 0 and 1 are the two ends of each video's focus range, not micrometres. ${CREDIT.en}`
      }
    />
  );
}
