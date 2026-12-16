import { Camera, Info, Layers, Lightbulb, RotateCw, Ruler, Scale, ScanEye, SlidersHorizontal, SunMedium } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  ConfusionPair,
  DepthPlate,
  HeatMaps,
  HeatMapsEnd,
  PoseGrid,
  PoseReplay,
  TwinImages,
} from "../components/portfolio/MicrorobotFigures";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { DataTable, Formula, PaperLink, SpecSheet, type Spec } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { PairBars, SplitStrips, type PairRow } from "../components/portfolio/ResearchFigures";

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
          text: "Plus de la moitié étaient tournées\u00a0: le chargement ignorait l'orientation inscrite dans le fichier.",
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
          text: "More than half of them were rotated: the loader ignored the orientation written in the file.",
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

function specs(fr: boolean): Spec[] {
  return fr
    ? [
        { label: "Données", value: "2 000 images, 40 poses, 50 par pose, tirées d'une vidéo par pose où la mise au point varie" },
        { label: "Entrée", value: "224 × 224 pixels, un canal gris ramené entre −1 et 1" },
        { label: "Optimisation", value: "Adam, pas de 10⁻³, weight decay de 10⁻⁴, lots de 32, 50 passages au plus" },
        { label: "Pas adaptatif", value: "divisé par 10 après 3 passages sans progrès, arrêt après 10" },
        { label: "Augmentation, pose", value: "léger recadrage, flou, luminosité et contraste, bruit\u00a0; ni miroir ni rotation" },
        { label: "Augmentation, profondeur", value: "luminosité et contraste seulement\u00a0: le flou est justement le signal" },
      ]
    : [
        { label: "Data", value: "2,000 images, 40 poses, 50 per pose, taken from one video per pose in which the focus varies" },
        { label: "Input", value: "224 × 224 pixels, one grey channel scaled between −1 and 1" },
        { label: "Optimisation", value: "Adam, step size 10⁻³, weight decay 10⁻⁴, batches of 32, 50 passes at most" },
        { label: "Adaptive step", value: "divided by 10 after 3 passes without progress, stop after 10" },
        { label: "Augmentation, pose", value: "slight crop, blur, brightness and contrast, noise; no flips or rotations" },
        { label: "Augmentation, depth", value: "brightness and contrast only: blur is precisely the signal" },
      ];
}

/**
 * Microrobot pose and depth (/projets/microrobot), an individual deep learning
 * project at Imperial. The page is built on the gap between the two ways of
 * splitting the data. The microscope images come from the OTMR dataset, whose
 * repository declares the MIT licence: each figure carries the credit. What
 * was measured in December 2026 from the saved models is dated.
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
      cover="/portfolio/shot-microrobot.webp"
      eyebrow={fr ? "Recherche · vision par ordinateur" : "Research · computer vision"}
      title={fr ? "Pose d'un microrobot" : "Microrobot pose"}
      tags={["PyTorch", "ResNet", "VGG16", "MobileNetV3", "Transfer learning", "Grad-CAM", "Optuna"]}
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
              { value: "97,25\u00a0%", label: "sur le même test, sans rien apprendre, en copiant la réponse de l'image la plus ressemblante" },
              { value: "74\u00a0%", label: "quand le test porte sur la fin des vidéos, pour la même architecture" },
            ]
          : [
              { value: "99.75%", label: "of poses right when test images are drawn at random, one error in 400" },
              { value: "97.25%", label: "on the same test, without learning anything, by copying the answer of the most similar image" },
              { value: "74%", label: "when the test uses the end of the videos, for the same architecture" },
            ]
      }
      overview={[
        {
          title: fr ? "Savoir comment le robot est tourné, pour le piloter" : "Knowing how the robot is turned, to steer it",
          lead: fr
            ? "Ce robot mesure quelques micromètres. On le déplace avec des faisceaux laser, et il peut pousser une cellule sans qu'on éclaire celle-ci directement. Pour le piloter automatiquement, il faut savoir à chaque instant comment il est tourné. Or tout ce dont on dispose, c'est de l'image du microscope."
            : "This robot is a few micrometres wide. It is moved with laser beams, and it can push a cell without shining light straight onto it. To steer it automatically, you need to know how it is turned at every moment. And all you have is the microscope image.",
          figure: <PoseGrid fr={fr} />,
        },
        {
          title: fr ? "Lire trois dimensions sur une image plate" : "Reading three dimensions on a flat image",
          lead: fr
            ? "Le réseau doit retrouver deux angles, le tangage et le roulis, parmi 40 combinaisons. Quand le robot bascule, une boule passe devant l'autre, les bras raccourcissent et les anneaux se déforment. Ces indices sont parfois minces."
            : "The network has to recover two angles, pitch and roll, among 40 combinations. When the robot tips over, one ball passes in front of the other, the arms get shorter and the rings change shape. These clues are sometimes thin.",
          figure: (
            <div className="space-y-4">
              <PoseReplay fr={fr} />
              <TileGrid tiles={problemTiles(fr)} />
            </div>
          ),
        },
        {
          title: fr ? "Un score trop beau vient souvent des données" : "A score that good often comes from the data",
          lead: fr
            ? paras(
                "Mon meilleur modèle, un ResNet34, se trompe une fois sur 400. C'est suspect. Chaque pose a été filmée en une seule vidéo, et deux images voisines se ressemblent beaucoup. Si l'on répartit les images au hasard entre l'entraînement et le test, le modèle est interrogé sur des images qu'il a presque déjà vues.",
                "Pour savoir à quel point, on peut remplacer le réseau par un programme qui n'apprend rien. Il cherche dans l'entraînement l'image la plus ressemblante et copie sa réponse. Avec le tirage au hasard, il obtient 97,25\u00a0%. Sur la fin des vidéos, il tombe à 35\u00a0%.",
              )
            : paras(
                "My best model, a ResNet34, is wrong once in 400. That is suspicious. Each pose was filmed as one continuous video, and two neighbouring images look very much alike. If the images are split at random between training and testing, the model is questioned on images it has almost seen already.",
                "To find out how much this matters, the network can be replaced by a program that learns nothing. It looks for the most similar training image and copies its answer. With the random draw, it gets 97.25%. On the end of the videos, it drops to 35%.",
              ),
          figure: (
            <div className="space-y-6">
              <SplitStrips fr={fr} />
              <TwinImages fr={fr} />
            </div>
          ),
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
                  ? "Le test chronologique est aussi plus difficile\u00a0: 43\u00a0% de ses images ont une mise au point absente de l'entraînement pour cette pose. Les 74\u00a0% ne mesurent donc pas la seule fuite de données, et la performance sur de nouvelles vidéos reste à établir."
                  : "The chronological test is also harder: 43% of its images have a focus that is missing from training for that pose. So 74% does not measure the leak alone, and performance on new footage is still to be established."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Ses erreurs changent de nature" : "Its mistakes change in nature",
          lead: fr
            ? "Dans le rapport, j'écrivais que le modèle ne confond que des poses voisines. C'est vrai avec le tirage au hasard, où la seule erreur est de 5 degrés. Sur la fin des vidéos, le modèle fait 97 erreurs, et 25 d'entre elles dépassent 15 degrés. Un robot piloté avec une telle erreur partirait dans la mauvaise direction."
            : "In the report, I wrote that the model only confuses neighbouring poses. This is true with the random draw, where the only mistake is 5 degrees off. On the end of the videos, the model makes 97 mistakes, and 25 of them are more than 15 degrees off. A robot steered with such an error would head the wrong way.",
          figure: <ConfusionPair fr={fr} />,
        },
        {
          title: fr ? "Regarde-t-il vraiment le robot\u00a0?" : "Is it really looking at the robot?",
          lead: fr
            ? paras(
                "Chaque pose a sa propre vidéo, donc son propre fond, avec ses poussières et son éclairage. Le réseau pourrait reconnaître la vidéo au lieu du robot. J'avais noté cette crainte dans mon notebook sans la vérifier.",
                "Voici la vérification. Les zones qui comptent dans la réponse tombent à 79\u00a0% sur le robot et ses anneaux. Mais si l'on colle derrière le robot le fond d'une autre pose, la réussite passe de 99,75 à 89\u00a0%. Le fond seul, robot effacé, ne donne que 4,5\u00a0%. Le réseau lit donc surtout le robot, et s'aide un peu du décor.",
              )
            : paras(
                "Each pose has its own video, hence its own background, with its dust and its lighting. The network could recognise the video instead of the robot. I had written this concern down in my notebook without checking it.",
                "Here is the check. 79% of what weighs in the answer falls on the robot and its rings. But with the background of another pose pasted behind the robot, accuracy goes from 99.75 to 89%. The background alone, with the robot erased, only gives 4.5%. So the network mostly reads the robot, with a little help from the scenery.",
              ),
          figure: <HeatMaps fr={fr} />,
        },
        {
          title: fr ? "La profondeur se lit dans le flou" : "Depth can be read in the blur",
          lead: fr
            ? "La seconde question portait sur la profondeur. Quand le robot monte ou descend, l'image devient floue et les anneaux s'élargissent. Un autre ResNet34 apprend à traduire ce flou en un nombre entre 0 et 1, et se trompe en moyenne de 0,028. Même réserve que pour la pose\u00a0: ce test est tiré au hasard dans les vidéos, et je ne l'ai pas refait dans l'ordre chronologique."
            : "The second question was about depth. When the robot moves up or down, the image gets blurred and the rings widen. Another ResNet34 learns to turn this blur into a number between 0 and 1, and is off by 0.028 on average. The same caveat as for pose applies: this test is drawn at random from the videos, and I have not run it again in chronological order.",
          figure: <DepthPlate fr={fr} />,
        },
        {
          title: fr ? "Ce que j'en retiens" : "What I take from it",
          lead: fr
            ? "Le rapport garde le découpage aléatoire et signale ce doute. Le score chronologique aurait dû passer en premier."
            : "The report keeps the random split and states this doubt. The chronological score should have come first.",
          figure: (
            <>
              <TileGrid tiles={lessonTiles(fr)} />
              <div className="mt-6">
                <PaperLink
                  href="/portfolio/papers/microrobot-report.pdf"
                  title="Benchmarking Deep Learning Architectures for Monocular Microrobot Pose Classification and Depth Regression"
                  meta={fr ? "Loïc Bouxirot · décembre 2025 · PDF, 7 pages, 2,4 Mo" : "Loïc Bouxirot · December 2025 · PDF, 7 pages, 2.4 MB"}
                  text={
                    fr
                      ? "Rapport de cours rendu à Imperial College London, en anglais. Ses scores sont ceux du découpage aléatoire. La cadence de 100 images par seconde qu'il évoque est un objectif\u00a0: je n'ai pas mesuré la vitesse."
                      : "Coursework report submitted at Imperial College London. Its scores are those of the random split. The rate of 100 images per second it mentions is a goal: I did not measure speed."
                  }
                  action={fr ? "Lire le rapport" : "Read the report"}
                />
              </div>
            </>
          ),
        },
      ]}
      technicalLead={
        fr
          ? "Comment un réseau formé sur des photos en couleur lit une image grise, comment mesurer la ressemblance entre deux images, et un réglage qui n'a jamais servi."
          : "How a network trained on colour photos reads a grey image, how to measure the similarity between two images, and a setting that was never used."
      }
      technical={[
        {
          title: fr ? "Des photos en couleur aux images grises" : "From colour photos to grey images",
          lead: fr
            ? "Les réseaux préentraînés sur ImageNet attendent trois canaux, rouge, vert et bleu. Le microscope n'en donne qu'un. J'ai remplacé la première couche par une couche à un canal, dont chaque filtre est la moyenne des trois d'origine. On garde ainsi les détecteurs de bords appris sur un million de photos. Toutes les couches sont ensuite réentraînées."
            : "Networks pretrained on ImageNet expect three channels, red, green and blue. The microscope only gives one. I replaced the first layer with a one-channel layer, where each filter is the average of the three original ones. This keeps the edge detectors learned on a million photos. All the layers are then trained again.",
          figure: (
            <div className="space-y-4">
              <Formula
                terms={
                  fr
                    ? [
                        { symbol: "w", text: "un filtre de 7 × 7 de la première couche, il y en a 64" },
                        { symbol: "c", text: "le canal de couleur d'origine" },
                      ]
                    : [
                        { symbol: "w", text: "a 7 × 7 filter of the first layer, there are 64" },
                        { symbol: "c", text: "the original colour channel" },
                      ]
                }
              >
                <i>w</i>
                <sub>{fr ? "gris" : "grey"}</sub> = ⅓ Σ<sub>c</sub> <i>w</i>
                <sub>c</sub>
              </Formula>
              <SpecSheet specs={specs(fr)} />
            </div>
          ),
        },
        {
          title: fr ? "Mesurer la fuite entre entraînement et test" : "Measuring the leak between training and test",
          lead: fr
            ? "La ressemblance est ici la meilleure corrélation normalisée entre deux images, en autorisant un décalage de 32 pixels, car le robot dérive un peu. Mon contrôle de l'époque annonçait «\u00a0No leakage detected\u00a0», mais il ne comparait que les noms de fichiers."
            : "Similarity here is the best normalised correlation between two images, allowing a shift of 32 pixels, since the robot drifts a little. My check at the time printed “No leakage detected”, but it only compared file names.",
          figure: (
            <DataTable
              head={fr ? ["400 images de test", "Aléatoire", "Chronologique"] : ["400 test images", "Random", "Chronological"]}
              rows={
                fr
                  ? [
                      ["Ressemblance médiane avec l'image d'entraînement la plus proche", "0,973", "0,486"],
                      ["Images de test dont une quasi-copie (plus de 0,9) est à l'entraînement", "85,8\u00a0%", "14,0\u00a0%"],
                      ["Distance médiane dans la vidéo", "9 images", "577 images"],
                      ["Mise au point jamais vue pour cette pose", "6,5\u00a0%", "43,2\u00a0%"],
                      ["Réussite en copiant l'image la plus ressemblante", "97,25\u00a0%", "35,0\u00a0%"],
                    ]
                  : [
                      ["Median similarity with the closest training image", "0.973", "0.486"],
                      ["Test images with a near copy (above 0.9) in training", "85.8%", "14.0%"],
                      ["Median distance in the video", "9 frames", "577 frames"],
                      ["Focus never seen for that pose", "6.5%", "43.2%"],
                      ["Accuracy by copying the most similar image", "97.25%", "35.0%"],
                    ]
              }
              strong={4}
              minWidth={290}
              caption={fr ? "Mesures de décembre 2026, sur les mêmes découpages que le projet." : "Measured in December 2026, on the project's own splits."}
            />
          ),
        },
        {
          title: fr ? "Le résultat tient-il d'un entraînement à l'autre\u00a0?" : "Does the result hold from one run to the next?",
          lead: fr
            ? "Je n'avais fait qu'un entraînement par modèle, ce qui ne dit pas si un point d'écart compte. La recette a donc été relancée en décembre 2026. L'écart entre les deux découpages reste de 23 à 26 points."
            : "I had only trained each model once, which does not tell whether a one-point gap matters. So the recipe was run again in December 2026. The gap between the two splits stays between 23 and 26 points.",
          figure: (
            <DataTable
              head={fr ? ["ResNet34", "Pose", "Tangage seul", "Roulis seul"] : ["ResNet34", "Pose", "Pitch only", "Roll only"]}
              minWidth={460}
              rows={(
                [
                  ["Aléatoire, modèle du rapport", "Random, model of the report", "99.75", "99.75", "100"],
                  ["Aléatoire, relancé", "Random, run again", "99.50", "99.50", "100"],
                  ["Chronologique, décembre 2025", "Chronological, December 2025", "74.00", "77.75", "87.50"],
                  ["Chronologique, relancé, tirage 42", "Chronological, run again, seed 42", "75.75", "78.50", "89.75"],
                  ["Chronologique, relancé, tirage 1", "Chronological, run again, seed 1", "76.50", "80.25", "88.50"],
                ] as const
              ).map(([f, e, ...values]) => [fr ? f : e, ...values.map((v) => (fr ? `${v.replace(".", ",")}\u00a0%` : `${v}%`))])}
            />
          ),
        },
        {
          title: fr ? "Quand il se trompe, il regarde ailleurs" : "When it is wrong, it looks elsewhere",
          lead: fr
            ? "La même analyse d'image, sur un modèle testé en ordre chronologique. Le robot reçoit 57\u00a0% du poids quand la réponse est juste, et 40\u00a0% quand elle est fausse. C'est une corrélation, elle ne prouve pas que le fond cause l'erreur."
            : "The same image analysis, on a model tested in chronological order. The robot gets 57% of the weight when the answer is right, and 40% when it is wrong. This is a correlation, it does not prove that the background causes the mistake.",
          figure: <HeatMapsEnd fr={fr} />,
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
                  "Profondeur\u00a0: régression avec ResNet34, R² de 0,983, 95\u00a0% des erreurs sous 0,084 et la pire à 0,247.",
                  "La pose est traitée comme 40 catégories sans lien\u00a0: se tromper de 5 degrés coûte autant que de 90. Deux angles à prédire seraient plus logiques.",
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
                title: "25 essais de réglage pour rien",
                points: [
                  "Optuna d'un côté, un vote entre modèles de l'autre\u00a0: 99,25\u00a0% dans les deux cas, contre 99,75\u00a0% avec les réglages par défaut.",
                  "Le dropout trouvé par Optuna n'a jamais été appliqué\u00a0: le constructeur du modèle ne le prenait pas, et le code continuait sans le dire.",
                ],
              },
              {
                icon: Scale,
                title: "Limites et données",
                points: [
                  "Une seule forme de robot, 40 des 126 poses possibles, une seule vidéo par pose. Aucun découpage de ces données ne sépare tout à fait la pose de la vidéo.",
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
                  "Depth: regression with ResNet34, R² of 0.983, 95% of errors under 0.084 and the worst at 0.247.",
                  "Pose is treated as 40 unrelated categories: being 5 degrees off costs as much as 90. Predicting two angles would make more sense.",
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
                title: "25 tuning trials for nothing",
                points: [
                  "Optuna on one side, a vote between models on the other: 99.25% in both cases, against 99.75% with the default settings.",
                  "The dropout found by Optuna was never applied: the model's constructor did not accept it, and the code carried on without saying so.",
                ],
              },
              {
                icon: Scale,
                title: "Limits and data",
                points: [
                  "One robot shape, 40 of the 126 possible poses, a single video per pose. No split of this data fully separates the pose from the video.",
                  "Data supplied by the course: a subset of OTMR (Wei and Zhang, MARSS 2025).",
                ],
              },
            ]
      }
    />
  );
}
