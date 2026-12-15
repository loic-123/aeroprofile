import {
  Activity,
  BookOpen,
  Cpu,
  Database,
  FileText,
  Film,
  Gauge,
  ListChecks,
  PencilLine,
  Play,
  Rewind,
  ScanLine,
  Target,
  Workflow,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { StackCard, type StackGroup } from "../components/portfolio/StageBlocks";
import { pagePath } from "../components/portfolio/routes";

interface Props {
  onBack: () => void;
}

function stack(fr: boolean): StackGroup[] {
  return fr
    ? [
        { label: "Modèle", items: ["YOLOv10", "Ultralytics"] },
        { label: "Données", items: ["CVAT auto-hébergé", "Scripts Python"] },
        { label: "Calcul", items: ["Google Cloud", "VM GPU sous Debian", "GPU serverless"] },
        { label: "Outils", items: ["Python", "Git"] },
      ]
    : [
        { label: "Model", items: ["YOLOv10", "Ultralytics"] },
        { label: "Data", items: ["Self-hosted CVAT", "Python scripts"] },
        { label: "Compute", items: ["Google Cloud", "GPU VMs on Debian", "Serverless GPU"] },
        { label: "Tools", items: ["Python", "Git"] },
      ];
}

/** Why the method in place had to be replaced, and what was asked instead. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: ScanLine,
          title: "Dépendante des points clés",
          text: "La méthode en place déduisait ces instants du centre de masse du coureur. Une erreur sur la position d'un point clé se retrouvait dans le résultat.",
        },
        {
          icon: Activity,
          title: "Peu polyvalente",
          text: "Footing, course rapide ou sprint, en extérieur ou sur tapis : elle ne tenait pas aussi bien d'une situation à l'autre.",
        },
        {
          icon: Target,
          title: "Le cahier des charges",
          text: "Plus précis que l'existant, au moins 95 % de précision et moins de 30 ms par image.",
        },
      ]
    : [
        {
          icon: ScanLine,
          title: "Dependent on keypoints",
          text: "The method in place derived these instants from the runner's centre of mass. An error on one keypoint ended up in the result.",
        },
        {
          icon: Activity,
          title: "Not versatile enough",
          text: "Jogging, fast running or sprinting, outdoors or on a treadmill: it did not hold equally well from one situation to the next.",
        },
        {
          icon: Target,
          title: "The specification",
          text: "More accurate than what existed, at least 95% accuracy and under 30 ms per frame.",
        },
      ];
}

function steps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: Film, title: "Trier les vidéos", text: "Choisies à la main parmi celles des utilisateurs, puis triées par fréquence d'images." },
        { icon: PencilLine, title: "Annoter", text: "Chaque image reçoit une classe, « au sol » ou « en vol », dans CVAT." },
        { icon: Cpu, title: "Entraîner", text: "Du plus petit YOLOv10 aux plus gros, par séries lancées la nuit." },
        { icon: ListChecks, title: "Sélectionner", text: "Les modèles sont classés sur leur perte de classification en validation." },
        { icon: Play, title: "Tester sur vidéo", text: "Chaque écart avec l'annotation est signalé, le jeu de données corrigé." },
      ]
    : [
        { icon: Film, title: "Sort the videos", text: "Hand-picked among the users' videos, then sorted by frame rate." },
        { icon: PencilLine, title: "Annotate", text: "Every frame gets a class, \"ground\" or \"flight\", in CVAT." },
        { icon: Cpu, title: "Train", text: "From the smallest YOLOv10 to the largest, in batches run overnight." },
        { icon: ListChecks, title: "Select", text: "Models are ranked on their classification loss on the validation set." },
        { icon: Play, title: "Test on video", text: "Every gap with the annotation is flagged, and the dataset corrected." },
      ];
}

/** What stayed with the team after the twelve weeks. */
function legacyTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Workflow,
          title: "Un seul script pour tout le cycle",
          text: "Téléchargement des annotations, mise au format YOLO, entraînement, évaluation guidée et test. Personne ne me l'avait demandé, et il m'a servi tout le stage.",
        },
        {
          icon: FileText,
          title: "Une documentation complète",
          text: "Celle du pipeline, pour qu'un nouveau modèle puisse être entraîné sans moi.",
        },
        {
          icon: BookOpen,
          title: "Un guide de 40 pages",
          text: "Monter une machine virtuelle avec GPU et y entraîner YOLO, pas à pas.",
        },
      ]
    : [
        {
          icon: Workflow,
          title: "One script for the whole cycle",
          text: "Downloading annotations, converting to YOLO format, training, guided evaluation and testing. Nobody had asked for it, and I used it throughout the internship.",
        },
        {
          icon: FileText,
          title: "Full documentation",
          text: "For the pipeline, so that a new model can be trained without me.",
        },
        {
          icon: BookOpen,
          title: "A 40-page guide",
          text: "Setting up a GPU virtual machine and training YOLO on it, step by step.",
        },
      ];
}

/**
 * Internship page for Ochy (/parcours/ochy): twelve weeks in 2024 on
 * foot-strike detection for running analysis.
 *
 * Every figure comes from the internship report (IMT Nord Europe, first year
 * of the engineering cycle). The page names no customer of the company and
 * no colleague, and shows nothing of the product.
 */
export function StageOchyPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backHref={pagePath("journey")}
      backLabel={fr ? "Retour au parcours" : "Back to background"}
      technicalHeading={t("project.under_the_hood")}
      aside={<StackCard title={fr ? "Stack technique" : "Tech stack"} groups={stack(fr)} />}
      eyebrow={fr ? "Stage · vision par ordinateur" : "Internship · computer vision"}
      title="Ochy"
      tags={["Python", "YOLOv10", "Ultralytics", "CVAT", "Google Cloud", "Git"]}
      tagline={
        fr
          ? "Douze semaines dans une startup rennaise qui analyse la foulée d'un coureur à partir d'une vidéo de smartphone. J'y ai entraîné un modèle qui reconnaît, image par image, si le pied est au sol ou en l'air, et construit le pipeline qui permet d'en entraîner d'autres."
          : "Twelve weeks at a start-up in Rennes that analyses a runner's stride from a smartphone video. I trained a model that tells, frame by frame, whether the foot is on the ground or in the air, and built the pipeline to train more of them."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Ingénieur IA stagiaire" },
              { label: "Période", value: "Mai à août 2024, 12 semaines" },
              { label: "Entreprise", value: "Ochy, startup de 9 personnes, Rennes" },
              { label: "Cadre", value: "IMT Nord Europe, 1re année du cycle ingénieur" },
            ]
          : [
              { label: "Role", value: "AI engineer intern" },
              { label: "Period", value: "May to August 2024, 12 weeks" },
              { label: "Company", value: "Ochy, a 9-person start-up, Rennes" },
              { label: "Framework", value: "IMT Nord Europe, 1st year of the engineering cycle" },
            ]
      }
      stats={
        fr
          ? [
              { value: "92 %", label: "de mAP, 15 points au-dessus de la méthode en place" },
              { value: "95 %+", label: "de précision pour les meilleurs modèles" },
              { value: "14 500", label: "images annotées à la fin du stage" },
              { value: "×40", label: "sur l'inférence, du CPU seul au GPU serverless" },
            ]
          : [
              { value: "92%", label: "mAP, 15 points above the method in place" },
              { value: "95%+", label: "accuracy for the best models" },
              { value: "14,500", label: "frames annotated by the end" },
              { value: "×40", label: "on inference, from a single CPU to a serverless GPU" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                lead: "Toute l'analyse d'Ochy part de deux instants, la pose du pied et son décollage : on en tire le temps de contact, le temps de vol et la cadence. Il fallait donc les trouver juste, quelle que soit la vidéo.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "Classer chaque image plutôt que suivre le coureur",
                lead: "Après une semaine d'état de l'art, une trentaine d'articles, j'ai posé le problème comme une classification image par image avec YOLOv10, sorti cette semaine-là. Un modèle existant et éprouvé plutôt qu'un modèle écrit de zéro, pour consacrer le temps aux données.",
                figure: (
                  <Sheet>
                    <StepLine steps={steps(true)} />
                  </Sheet>
                ),
              },
              {
                title: "Ce qui est resté à l'équipe",
                lead: "À mon départ, Ochy disposait d'un modèle qui distingue la pose du pied de la phase de vol, et surtout de quoi en entraîner d'autres rapidement.",
                figure: <TileGrid tiles={legacyTiles(true)} />,
              },
            ]
          : [
              {
                title: "The problem",
                lead: "All of Ochy's analysis starts from two instants, foot strike and toe-off: contact time, flight time and cadence are derived from them. So they had to be found right, whatever the video.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "Classify each frame instead of tracking the runner",
                lead: "After a week of literature review, about thirty papers, I framed the problem as frame-by-frame classification with YOLOv10, released that very week. An existing, proven model rather than one written from scratch, to spend the time on the data.",
                figure: (
                  <Sheet>
                    <StepLine steps={steps(false)} />
                  </Sheet>
                ),
              },
              {
                title: "What stayed with the team",
                lead: "When I left, Ochy had a model that tells foot strike from the flight phase and, above all, the means to train more of them quickly.",
                figure: <TileGrid tiles={legacyTiles(false)} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Database,
                title: "Les données avant le modèle",
                points: [
                  "CVAT plutôt que Roboflow : open source et installable sur les serveurs de l'entreprise.",
                  "Un guide d'annotation en anglais, avec les règles et les cas limites, pour un étudiant qui annotait à distance avec neuf heures de décalage.",
                  "Les vidéos à faible fréquence d'images d'abord, pour gagner en diversité avec le même nombre d'images.",
                ],
              },
              {
                icon: Cpu,
                title: "Entraîner à la bonne échelle",
                points: [
                  "Sur mon portable, le plus petit modèle demandait plusieurs heures pour un millier d'images. Sur une machine virtuelle avec GPU, quelques minutes.",
                  "Une file d'entraînements lue dans un fichier de commandes tournait la nuit, avec une recherche par grille sur les hyperparamètres.",
                  "Quand les plus gros modèles ont saturé la mémoire des deux premiers GPU, je suis passé à une machine qui en comptait huit.",
                ],
              },
              {
                icon: Gauge,
                title: "Mesurer la précision et la vitesse ensemble",
                points: [
                  "Chaque modèle est testé sur des vidéos choisies : précision et temps d'inférence sont enregistrés puis tracés l'un contre l'autre.",
                  "Les erreurs guidaient les données à ajouter. Sur tapis, par exemple, la phase de vol était détectée trop tôt.",
                  "Sur un seul CPU, l'inférence prenait environ une seconde par image. Sur GPU serverless, une cinquantaine d'images passent dans la même seconde : assez pour suivre en temps réel une vidéo à 30 images par seconde.",
                ],
              },
              {
                icon: Rewind,
                title: "Avec le recul",
                points: [
                  "J'ai abandonné la validation croisée après deux jours : l'arrêt anticipé suffisait à éviter le surapprentissage.",
                  "L'annotation devait se faire à deux, je l'ai surtout faite seul.",
                  "Le pipeline m'a pris du temps que le jeu de données aurait aussi mérité. C'est l'arbitrage que je regarderais de plus près aujourd'hui.",
                ],
              },
            ]
          : [
              {
                icon: Database,
                title: "Data before the model",
                points: [
                  "CVAT rather than Roboflow: open source, and it installs on the company's own servers.",
                  "An annotation guide in English, with the rules and the edge cases, for a student annotating remotely, nine hours away.",
                  "Low frame rate videos first, to gain diversity for the same number of frames.",
                ],
              },
              {
                icon: Cpu,
                title: "Training at the right scale",
                points: [
                  "On my laptop, the smallest model needed several hours for a thousand frames. On a GPU virtual machine, a few minutes.",
                  "A queue of trainings read from a command file ran overnight, with a grid search over the hyperparameters.",
                  "When the largest models filled the memory of the first two GPUs, I moved to a machine with eight.",
                ],
              },
              {
                icon: Gauge,
                title: "Measuring accuracy and speed together",
                points: [
                  "Every model is tested on chosen videos: accuracy and inference time are recorded, then plotted against each other.",
                  "The errors said which data to add. On a treadmill, for instance, the flight phase was detected too early.",
                  "On a single CPU, inference took about a second per frame. On a serverless GPU, about fifty frames go through in that same second: enough to follow a 30 FPS video in real time.",
                ],
              },
              {
                icon: Rewind,
                title: "In hindsight",
                points: [
                  "I dropped cross-validation after two days: early stopping was enough to avoid overfitting.",
                  "Annotation was meant to be shared between two people; I did most of it alone.",
                  "The pipeline took time the dataset also deserved. That is the trade-off I would look at more closely today.",
                ],
              },
            ]
      }
    />
  );
}
