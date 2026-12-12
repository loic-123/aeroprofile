import {
  Crop,
  FlaskConical,
  GraduationCap,
  Info,
  Puzzle,
  RotateCw,
  Ruler,
  ScanSearch,
  Scale,
  Sigma,
  Target,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import {
  FigureNote,
  Sheet,
  StepLine,
  TileGrid,
  type StepItem,
  type Tile,
} from "../components/portfolio/ProjectBlocks";
import {
  DeltaBars,
  GainRows,
  StackCard,
  type DeltaRow,
  type GainRow,
  type StackGroup,
} from "../components/portfolio/StageBlocks";
import { PAGE_PATH } from "../components/portfolio/routes";

interface Props {
  onBack: () => void;
}

function stack(fr: boolean): StackGroup[] {
  return fr
    ? [
        { label: "Enseignants", items: ["DINOv2 ViT-L/14", "DINOv3 ViT-L/16", "DINOv3 ViT-H+/16"] },
        { label: "Détecteurs", items: ["DINO (ResNet-50)", "Faster R-CNN", "YOLO11", "RT-DETR", "RF-DETR"] },
        {
          label: "Bibliothèques",
          items: ["PyTorch", "PyTorch Lightning", "torchvision", "Ultralytics", "timm", "Transformers", "pycocotools"],
        },
        { label: "Calcul", items: ["Cluster GPU interne", "uv"] },
      ]
    : [
        { label: "Teachers", items: ["DINOv2 ViT-L/14", "DINOv3 ViT-L/16", "DINOv3 ViT-H+/16"] },
        { label: "Detectors", items: ["DINO (ResNet-50)", "Faster R-CNN", "YOLO11", "RT-DETR", "RF-DETR"] },
        {
          label: "Libraries",
          items: ["PyTorch", "PyTorch Lightning", "torchvision", "Ultralytics", "timm", "Transformers", "pycocotools"],
        },
        { label: "Compute", items: ["In-house GPU cluster", "uv"] },
      ];
}

/** The method, in the order a training step runs it. */
function methodSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: ScanSearch, title: "Le détecteur prédit", text: "L'élève, compact, propose des boîtes sur l'image.", label: "élève" },
        { icon: Crop, title: "On découpe ses boîtes", text: "Chaque prédiction devient une petite image.", label: "élève" },
        {
          icon: GraduationCap,
          title: "L'enseignant les classe",
          text: "Un modèle de fondation gelé dit ce qu'il voit dans chaque découpe.",
          label: "enseignant",
          tone: "accent",
        },
        {
          icon: Sigma,
          title: "On rapproche les deux avis",
          text: "Une loss de corrélation de Pearson aligne les scores de l'élève sur ceux de l'enseignant.",
          label: "loss",
        },
      ]
    : [
        { icon: ScanSearch, title: "The detector predicts", text: "The compact student proposes boxes on the image.", label: "student" },
        { icon: Crop, title: "Its boxes are cropped", text: "Each prediction becomes a small image.", label: "student" },
        {
          icon: GraduationCap,
          title: "The teacher classifies them",
          text: "A frozen foundation model says what it sees in each crop.",
          label: "teacher",
          tone: "accent",
        },
        {
          icon: Sigma,
          title: "The two views are brought together",
          text: "A Pearson correlation loss aligns the student's scores with the teacher's.",
          label: "loss",
        },
      ];
}

/** What came before any new result: reproducing, and checking the data. */
function groundworkTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Target,
          title: "21,26 %",
          big: true,
          text: "de mAP en reproduisant la méthode sur COCO avec 2 % des annotations, pour 21,29 ± 0,33 dans l'article.",
          chip: "Reproduction",
        },
        {
          icon: RotateCw,
          title: "27 %",
          big: true,
          text: "des images d'un jeu de données avaient une orientation ignorée à l'export : leurs boîtes étaient tournées de 90°. J'ai écrit la correction et relancé toutes les expériences.",
          chip: "Données",
        },
        {
          icon: Zap,
          title: "0,037 %",
          big: true,
          text: "de mAP sur les deux premiers entraînements : la précision mixte ne convenait pas à ce détecteur. Le passage en précision simple a réglé le problème.",
          chip: "Entraînement",
        },
      ]
    : [
        {
          icon: Target,
          title: "21.26%",
          big: true,
          text: "mAP when reproducing the method on COCO with 2% of the annotations, against 21.29 ± 0.33 in the paper.",
          chip: "Reproduction",
        },
        {
          icon: RotateCw,
          title: "27%",
          big: true,
          text: "of the images in one dataset had an orientation ignored at export: their boxes were rotated by 90°. I wrote the fix and reran every experiment.",
          chip: "Data",
        },
        {
          icon: Zap,
          title: "0.037%",
          big: true,
          text: "mAP on the first two training runs: mixed precision did not suit this detector. Switching to full precision solved it.",
          chip: "Training",
        },
      ];
}

/** mAP50 on validation, DINO detector: baseline, then distilled. */
function budgetRows(fr: boolean): GainRow[] {
  const pts = (n: string) => (fr ? `+${n} pts` : `+${n.replace(",", ".")} pts`);
  return [
    { label: fr ? "100 images annotées" : "100 annotated images", base: 11.94, value: 13.14, gain: pts("1,2") },
    { label: fr ? "500 images annotées" : "500 annotated images", base: 44.14, value: 49.4, gain: pts("5,3") },
    { label: fr ? "1 000 images annotées" : "1,000 annotated images", base: 63.08, value: 69.47, gain: pts("6,4"), strong: true },
    { label: fr ? "Jeu complet" : "Full dataset", base: 77.88, value: 80.13, gain: pts("2,3") },
  ];
}

/** Change in mAP50 on validation with the same teacher, by detector. */
function architectureRows(fr: boolean): DeltaRow[] {
  const query = fr ? "à requêtes" : "query-based";
  const hybrid = fr ? "transformer hybride" : "hybrid transformer";
  const grid = fr ? "à grille d'ancres" : "anchor grid";
  return [
    { label: "DINO (ResNet-50)", note: query, delta: 2.2 },
    { label: "Faster R-CNN", note: fr ? "à propositions de régions" : "region proposals", delta: 1.1 },
    { label: "YOLO11L", note: grid, delta: 0 },
    { label: "RT-DETR-L", note: hybrid, delta: -0.1 },
    { label: "YOLO11s", note: grid, delta: -0.6 },
    { label: "RT-DETR-X", note: hybrid, delta: -1.1 },
    { label: "RF-DETR Large", note: `${query}, ViT`, delta: -1.5 },
    { label: "RF-DETR Small", note: `${query}, ViT`, delta: -1.9 },
    { label: "RF-DETR Medium", note: `${query}, ViT`, delta: -2.3 },
  ];
}

/**
 * Internship page for Safran Aircraft Engines (/parcours/safran): the
 * final-year internship of the Imperial MSc, at the Datalab, in 2026.
 *
 * CONFIDENTIALITY. Everything here comes from the PUBLIC version of the
 * report (classified C1), never from the confidential one. On top of that
 * the page leaves out what the C1 note itself says is withheld: what the
 * datasets show and their class names, any image count or resolution of an
 * in-house dataset, the names of in-house tools and platforms, the people,
 * and the score of the team's existing solution. The scores quoted are those
 * of a published method on detectors that are all public. Do not add a
 * figure that is not in the C1 report.
 */
export function StageSafranPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");
  const pct = (n: number) => `${n.toFixed(1).replace(".", fr ? "," : ".")}${fr ? " %" : "%"}`;
  const pts = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(1).replace(".", fr ? "," : ".")}`;

  return (
    <ProjectPage
      onBack={onBack}
      backHref={PAGE_PATH.journey}
      backLabel={fr ? "Retour au parcours" : "Back to background"}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "D'après la version publique du rapport, classée C1" : "From the public version of the report, classified C1"}
      aside={<StackCard title={fr ? "Stack technique" : "Tech stack"} groups={stack(fr)} />}
      eyebrow={fr ? "Stage de fin d'études · vision par ordinateur" : "Final-year internship · computer vision"}
      title="Safran Aircraft Engines"
      tags={["PyTorch", "PyTorch Lightning", "DINOv2", "DINOv3", "YOLO11", "RF-DETR", "RT-DETR", "Faster R-CNN"]}
      tagline={
        fr
          ? "Dix-sept semaines au Datalab, sur les outils d'aide à l'inspection. La question posée : un modèle de fondation peut-il enseigner à un détecteur compact, sans une annotation de plus ? La réponse est oui quand les annotations manquent, et elle dépend de l'architecture du détecteur."
          : "Seventeen weeks at the Datalab, on inspection-support tools. The question: can a foundation model teach a compact detector without a single extra annotation? The answer is yes when annotations are scarce, and it depends on the detector's architecture."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Data Scientist stagiaire" },
              { label: "Période", value: "Mai à août 2026, 17 semaines" },
              { label: "Entreprise", value: "Safran Aircraft Engines, Datalab, Villaroche" },
              { label: "Cadre", value: "Stage de fin d'études du MSc d'Imperial College London" },
            ]
          : [
              { label: "Role", value: "Data Scientist intern" },
              { label: "Period", value: "May to August 2026, 17 weeks" },
              { label: "Company", value: "Safran Aircraft Engines, Datalab, Villaroche" },
              { label: "Framework", value: "Final-year internship of the Imperial College London MSc" },
            ]
      }
      stats={
        fr
          ? [
              { value: "110+", label: "expériences menées et comparées" },
              { value: "9", label: "détecteurs, de 4 familles d'architectures" },
              { value: "+6,4 pts", label: "de mAP50 quand il n'y a que 1 000 images annotées" },
            ]
          : [
              { value: "110+", label: "experiments run and compared" },
              { value: "9", label: "detectors, from 4 architecture families" },
              { value: "+6.4 pts", label: "mAP50 when only 1,000 images are annotated" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le problème : des annotations rares",
                lead: "Un détecteur d'inspection apprend sur des images annotées, et seuls des inspecteurs qualifiés peuvent les annoter. Une méthode publiée en 2025 propose de s'en passer en partie : un modèle de fondation, gelé, enseigne au détecteur pendant l'entraînement.",
                figure: (
                  <Sheet caption="Distillation « cross-task », d'après Hémadou (ICCV Workshops 2025). Ma mission : la reproduire, la valider sur des données d'inspection et l'étendre à d'autres détecteurs.">
                    <StepLine steps={methodSteps(true)} />
                  </Sheet>
                ),
              },
              {
                title: "Reproduire d'abord, et vérifier les données",
                lead: "Avant de chercher un gain, il fallait pouvoir faire confiance aux mesures. J'ai donc reproduit le résultat publié, puis contrôlé les données et l'entraînement, ce qui a fait apparaître deux problèmes.",
                figure: <TileGrid tiles={groundworkTiles(true)} />,
              },
              {
                title: "La distillation aide quand les annotations manquent",
                lead: "Le gain culmine autour de 1 000 images annotées, puis il se réduit quand le détecteur a déjà beaucoup d'exemples. C'est une technique d'économie de données, pas un amplificateur universel.",
                figure: (
                  <>
                    <GainRows
                      rows={budgetRows(true)}
                      baseLabel="Sans distillation"
                      valueLabel="Avec distillation"
                      format={pct}
                    />
                    <FigureNote icon={Info}>
                      mAP50 en validation, détecteur DINO. Même tendance avec la durée d'entraînement : +2,8 points à 50 époques, +0,6 à 150, puis −1,1 à 300.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Elle ne se transpose pas d'une architecture à l'autre",
                lead: "J'ai porté la méthode sur quatre familles de détecteurs. Elle aide deux d'entre elles, laisse YOLO11 inchangé et dégrade RF-DETR, sans exception sur vingt et un essais.",
                figure: (
                  <>
                    <DeltaBars rows={architectureRows(true)} format={pts} />
                    <FigureNote icon={Info}>
                      Écart de mAP50 en validation, en points, avec le même enseignant. Le meilleur détecteur au final est pourtant RF-DETR Large sans distillation, à 85,4 % d'AP50 en test : une méthode qui améliore un détecteur n'est pas celle qui donne le meilleur détecteur.
                    </FigureNote>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The problem: annotations are scarce",
                lead: "An inspection detector learns from annotated images, and only qualified inspectors can annotate them. A method published in 2025 offers to do with fewer: a frozen foundation model teaches the detector during training.",
                figure: (
                  <Sheet caption="Cross-task distillation, after Hémadou (ICCV Workshops 2025). My task: reproduce it, validate it on inspection data and extend it to other detectors.">
                    <StepLine steps={methodSteps(false)} />
                  </Sheet>
                ),
              },
              {
                title: "Reproduce first, and check the data",
                lead: "Before looking for a gain, the measurements had to be trustworthy. So I reproduced the published result, then checked the data and the training, which brought two problems to light.",
                figure: <TileGrid tiles={groundworkTiles(false)} />,
              },
              {
                title: "Distillation helps when annotations are scarce",
                lead: "The gain peaks around 1,000 annotated images, then shrinks once the detector already has plenty of examples. It is a data-efficiency technique, not a universal amplifier.",
                figure: (
                  <>
                    <GainRows
                      rows={budgetRows(false)}
                      baseLabel="Without distillation"
                      valueLabel="With distillation"
                      format={pct}
                    />
                    <FigureNote icon={Info}>
                      mAP50 on validation, DINO detector. Same trend with training length: +2.8 points at 50 epochs, +0.6 at 150, then −1.1 at 300.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "It does not carry over from one architecture to another",
                lead: "I ported the method to four families of detectors. It helps two of them, leaves YOLO11 unchanged and degrades RF-DETR, without exception across twenty-one runs.",
                figure: (
                  <>
                    <DeltaBars rows={architectureRows(false)} format={pts} />
                    <FigureNote icon={Info}>
                      Change in mAP50 on validation, in points, with the same teacher. Yet the best detector in the end is RF-DETR Large without distillation, at 85.4% AP50 on the test set: a method that improves a detector is not the one that gives the best detector.
                    </FigureNote>
                  </>
                ),
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Puzzle,
                title: "Brancher la même loss sur quatre familles de détecteurs",
                points: [
                  "YOLO11 : décoder les boîtes à partir de leur distribution avant de pouvoir les découper.",
                  "Faster R-CNN : trois points d'accroche dans le modèle pour récupérer les prédictions en cours d'entraînement.",
                  "RF-DETR et RT-DETR : modifier une méthode du modèle à l'exécution, et écarter les requêtes de débruitage.",
                ],
              },
              {
                icon: Ruler,
                title: "Une seule règle de mesure pour tous",
                points: [
                  "Toutes les métriques passent par pycocotools : l'évaluateur de YOLO donnait environ 3 points de plus.",
                  "Selon l'évaluateur, un même essai passait de +0,13 à −0,60 point.",
                  "mAP50 plutôt qu'un mAP strict : en inspection, trouver le défaut compte plus que le cadrer au pixel près.",
                ],
              },
              {
                icon: FlaskConical,
                title: "Un banc d'essai qui tient la charge",
                points: [
                  "Le découpage des boîtes est réécrit en une opération sur tenseurs, sur GPU, avec le cas des boîtes dégénérées.",
                  "Un cycle complet coûte environ 24 heures de GPU : chaque essai devait donc être reproductible du premier coup.",
                  "Un jeu de test tenu à l'écart, et une analyse des détections manquées avec un test statistique.",
                ],
              },
              {
                icon: Scale,
                title: "Les limites, écrites dans le rapport",
                points: [
                  "Une seule graine par essai : les écarts de moins d'un point ne se distinguent pas du bruit.",
                  "Pas d'essai de contrôle à durée égale sans distillation : le gain mesuré est une borne haute.",
                  "Sur un second jeu de données, la distillation apporte au mieux 1,1 point, quand ajouter des données en apporte 12,9.",
                ],
              },
            ]
          : [
              {
                icon: Puzzle,
                title: "Plugging the same loss into four families of detectors",
                points: [
                  "YOLO11: decode the boxes from their distribution before they can be cropped.",
                  "Faster R-CNN: three hooks in the model to collect predictions during training.",
                  "RF-DETR and RT-DETR: patch a method of the model at run time, and set the denoising queries aside.",
                ],
              },
              {
                icon: Ruler,
                title: "One measuring rule for all",
                points: [
                  "Every metric goes through pycocotools: YOLO's own evaluator read about 3 points higher.",
                  "Depending on the evaluator, the same run went from +0.13 to −0.60 point.",
                  "mAP50 rather than a strict mAP: in inspection, finding the defect matters more than framing it to the pixel.",
                ],
              },
              {
                icon: FlaskConical,
                title: "A test bench that takes the load",
                points: [
                  "Box cropping is rewritten as a single tensor operation on GPU, degenerate boxes included.",
                  "A full cycle costs about 24 GPU-hours, so every run had to be reproducible the first time.",
                  "A held-out test set, and an analysis of missed detections with a statistical test.",
                ],
              },
              {
                icon: Scale,
                title: "The limits, as written in the report",
                points: [
                  "One seed per run: differences under one point cannot be told from noise.",
                  "No control run of equal length without distillation: the measured gain is an upper bound.",
                  "On a second dataset, distillation brings 1.1 points at best, where adding data brings 12.9.",
                ],
              },
            ]
      }
    />
  );
}
