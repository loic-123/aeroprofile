import {
  Activity,
  Ambulance,
  BadgeCheck,
  CalendarClock,
  CircleDashed,
  CodeXml,
  Coins,
  CornerUpRight,
  Cpu,
  Filter,
  FlaskConical,
  Frown,
  Gauge,
  GitCompareArrows,
  HandCoins,
  Info,
  Landmark,
  Layers,
  Map as MapIcon,
  MapPinned,
  Route,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  Trophy,
  Users,
  Vibrate,
  Waypoints,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { PavmapPrototype, PavmapReliability, PavmapSlides } from "../components/portfolio/PavmapFigures";
import { FigureNote, Sheet, StepLine, TileGrid, type PointCard, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { DataTable, Formula, SpecSheet, type Spec } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";

interface Props {
  onBack: () => void;
}

/** What a département knows of its roads today, and what it costs cyclists. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Route,
          big: true,
          title: "390\u00a0000\u00a0km",
          text: "de routes départementales en France, soit 386\u00a0885\u00a0km exactement.",
          chip: "SDES, 2024",
          chipTone: "muted",
        },
        {
          icon: CalendarClock,
          big: true,
          title: "3 ans",
          text: "environ, entre deux relevés d'un même tronçon par un véhicule équipé de lasers.",
          chip: "projet DVDC, Cerema",
          chipTone: "muted",
        },
        {
          icon: Coins,
          big: true,
          title: "76\u00a0€ / km",
          text: "environ, pour une campagne de relevés. Un département moyen gère 3\u00a0500\u00a0km.",
          chip: "projet DVDC, Cerema",
          chipTone: "muted",
        },
        {
          icon: Ambulance,
          big: true,
          title: "63\u00a0%",
          text: "des cyclistes gravement blessés le sont sans qu'aucun autre véhicule soit en cause.",
          chip: "ONISR, Cerema, 2024",
          chipTone: "muted",
        },
      ]
    : [
        {
          icon: Route,
          big: true,
          title: "390,000\u00a0km",
          text: "of secondary roads run by France's départements, 386,885\u00a0km to be exact.",
          chip: "SDES, 2024",
          chipTone: "muted",
        },
        {
          icon: CalendarClock,
          big: true,
          title: "3 years",
          text: "or so, between two surveys of the same stretch by a laser-equipped vehicle.",
          chip: "DVDC project, Cerema",
          chipTone: "muted",
        },
        {
          icon: Coins,
          big: true,
          title: "€76 / km",
          text: "or so, for one survey campaign. An average département runs 3,500\u00a0km.",
          chip: "DVDC project, Cerema",
          chipTone: "muted",
        },
        {
          icon: Ambulance,
          big: true,
          title: "63%",
          text: "of seriously injured cyclists are hurt with no other vehicle involved.",
          chip: "ONISR, Cerema, 2024",
          chipTone: "muted",
        },
      ];
}

/** The survey: 38 road cyclists, 4 to 8 December 2026. */
function surveyTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Frown,
          big: true,
          title: "74\u00a0%",
          text: "sont gênés par le mauvais état du revêtement pendant leurs sorties.",
        },
        {
          icon: MapPinned,
          big: true,
          title: "36 sur 38",
          text: "ne savent jamais, ou rarement, quelles routes sont dégradées dans une région qu'ils connaissent mal.",
        },
        {
          icon: TriangleAlert,
          big: true,
          title: "14",
          text: "ont chuté ou failli chuter à cause de la route en douze mois, et 22 y ont déjà abîmé leur matériel.",
        },
        {
          icon: BadgeCheck,
          big: true,
          title: "34 sur 38",
          text: "accepteraient que leur compteur mesure les vibrations, la plupart à condition de garder leur écran habituel.",
        },
      ]
    : [
        {
          icon: Frown,
          big: true,
          title: "74%",
          text: "are bothered by poor road surfaces during their rides.",
        },
        {
          icon: MapPinned,
          big: true,
          title: "36 of 38",
          text: "never or rarely know which roads are damaged in a region they do not know well.",
        },
        {
          icon: TriangleAlert,
          big: true,
          title: "14",
          text: "crashed or nearly crashed because of the road within twelve months, and 22 have already damaged equipment on it.",
        },
        {
          icon: BadgeCheck,
          big: true,
          title: "34 of 38",
          text: "would let their bike computer measure vibrations, most of them provided they keep their usual screen.",
        },
      ];
}

/** From the handlebar to the map. */
function solutionSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: Activity, title: "Mesurer", text: "Le compteur lit les secousses 25 fois par seconde, avec la position GPS." },
        { icon: Cpu, title: "Résumer", text: "Il calcule lui-même un niveau de vibration et compte les chocs, chaque seconde." },
        { icon: Gauge, title: "Corriger", text: "On vibre plus quand on roule vite\u00a0: la mesure est ramenée à vitesse égale." },
        { icon: Layers, title: "Regrouper", text: "Les sorties de tous les cyclistes sont réunies, tronçon de route par tronçon." },
        {
          icon: MapIcon,
          title: "Restituer",
          text: "Une carte pour les cyclistes, une liste de tronçons à traiter pour le département.",
          tone: "accent",
        },
      ]
    : [
        { icon: Activity, title: "Measure", text: "The bike computer reads the jolts 25 times a second, with the GPS position." },
        { icon: Cpu, title: "Summarise", text: "It works out a vibration level and counts the shocks by itself, every second." },
        { icon: Gauge, title: "Correct", text: "A bike shakes more at speed: the measurement is brought back to equal speed." },
        { icon: Layers, title: "Group", text: "The rides of all cyclists are put together, road segment by road segment." },
        {
          icon: MapIcon,
          title: "Deliver",
          text: "A map for cyclists, a list of segments to treat for the département.",
          tone: "accent",
        },
      ];
}

/** A cyclist steers round potholes: the two layers of the map. */
function layerTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Vibrate,
          title: "Couche 1\u00a0: les vibrations subies",
          text: "Les secousses et les chocs que le compteur mesure quand le vélo passe sur le défaut.",
          chip: "dans le prototype",
        },
        {
          icon: CornerUpRight,
          title: "Couche 2\u00a0: les obstacles évités",
          text: "Un trou contourné ne secoue personne. En revanche, quand plusieurs cyclistes s'écartent ou freinent au même endroit, cet écart devient lui-même un signal.",
          chip: "dans le dossier, pas encore dans le prototype",
          chipTone: "muted",
        },
      ]
    : [
        {
          icon: Vibrate,
          title: "Layer 1: the vibrations felt",
          text: "The jolts and shocks the bike computer measures when the bike rides over the defect.",
          chip: "in the prototype",
        },
        {
          icon: CornerUpRight,
          title: "Layer 2: the obstacles avoided",
          text: "A pothole that is steered round shakes nobody. But when several cyclists swerve or brake at the same spot, that swerve becomes a signal in itself.",
          chip: "in the proposal, not yet in the prototype",
          chipTone: "muted",
        },
      ];
}

/** Who pays, and how much we think they would. */
function priceTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Users,
          big: true,
          title: "0\u00a0€",
          text: "pour le cycliste. La carte est la contrepartie des mesures qu'il fournit.",
        },
        {
          icon: HandCoins,
          big: true,
          title: "5 à 10\u00a0€",
          text: "par kilomètre et par an pour un département, en complément de l'auscultation, qui lui revient à 25\u00a0€ environ.",
        },
        {
          icon: Landmark,
          big: true,
          title: "15 à 35\u00a0k€",
          text: "par an pour un département moyen, avec la carte trimestrielle et la liste des tronçons à inspecter en priorité.",
        },
      ]
    : [
        {
          icon: Users,
          big: true,
          title: "€0",
          text: "for the cyclist. The map is what they get in return for the measurements they provide.",
        },
        {
          icon: HandCoins,
          big: true,
          title: "€5 to €10",
          text: "per kilometre per year for a département, on top of the laser survey, which costs it about €25.",
        },
        {
          icon: Landmark,
          big: true,
          title: "€15k to €35k",
          text: "a year for an average département, with the quarterly map and the list of segments to inspect first.",
        },
      ];
}

/** The chain of the prototype. */
function chainSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: Smartphone,
          label: "Garmin Edge",
          title: "L'appli sur le compteur",
          text: "Elle enregistre la sortie comme d'habitude et y ajoute six valeurs de vibration par seconde.",
        },
        {
          icon: CodeXml,
          label: "Python",
          title: "Le programme d'analyse",
          text: "Il lit le fichier de la sortie, le nettoie, rattache chaque mesure à une route et note chaque tronçon.",
        },
        {
          icon: MapIcon,
          label: "Web",
          title: "La carte publique",
          text: "Des tronçons verts, orange ou rouges, chacun avec la confiance du classement.",
          tone: "accent",
        },
      ]
    : [
        {
          icon: Smartphone,
          label: "Garmin Edge",
          title: "The app on the bike computer",
          text: "It records the ride as usual and adds six vibration values per second to it.",
        },
        {
          icon: CodeXml,
          label: "Python",
          title: "The analysis program",
          text: "It reads the ride file, cleans it, ties each measurement to a road and rates each segment.",
        },
        {
          icon: MapIcon,
          label: "Web",
          title: "The public map",
          text: "Green, orange or red segments, each with the confidence of its classification.",
          tone: "accent",
        },
      ];
}

/** What is proven, on what, and what is not yet. */
function proofTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: BadgeCheck,
          title: "Vérifié sur un vrai compteur",
          text: "Sur mon Edge 530, l'accéléromètre livre bien 25 mesures par seconde, et les six valeurs se retrouvent dans le fichier exporté de Garmin Connect.",
          chip: "19 déc. 2026, compteur posé",
        },
        {
          icon: FlaskConical,
          title: "Vérifié sur des sorties simulées",
          text: "Le programme retrouve l'état de routes simulées, connu d'avance, et donne presque la même note à deux passages sur un même tronçon.",
          chip: "10 sorties simulées",
        },
        {
          icon: CircleDashed,
          title: "Pas encore fait",
          text: "Aucune sortie réelle n'est encore passée dans la chaîne. C'est l'étape suivante, avec des tronçons étiquetés à la main.",
          chip: "à venir",
          chipTone: "muted",
        },
      ]
    : [
        {
          icon: BadgeCheck,
          title: "Checked on a real bike computer",
          text: "On my Edge 530, the accelerometer does deliver 25 readings a second, and the six values are still in the file exported from Garmin Connect.",
          chip: "19 Dec. 2026, device at rest",
        },
        {
          icon: FlaskConical,
          title: "Checked on simulated rides",
          text: "The program recovers the state of simulated roads, known in advance, and gives almost the same rating to two passes over one segment.",
          chip: "10 simulated rides",
        },
        {
          icon: CircleDashed,
          title: "Not done yet",
          text: "No real ride has gone through the chain yet. That is the next step, with segments labelled by hand.",
          chip: "to come",
          chipTone: "muted",
        },
      ];
}

/** Who did what, and where the project stands. */
function teamTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Users,
          title: "Un travail collectif",
          text: "Le sondage, le rapport écrit, le modèle économique et la présentation.",
        },
        {
          icon: CodeXml,
          title: "Ma part\u00a0: l'idée et la technique",
          text: "L'idée de départ, née de mes sorties sur ces départementales, l'étude de faisabilité sur les compteurs Garmin, puis le prototype\u00a0: l'appli, le programme d'analyse et la carte.",
        },
        {
          icon: Trophy,
          title: "Finaliste",
          text: "Le projet est retenu pour la finale du concours, en février 2027, devant le jury d'A.S.O.",
        },
      ]
    : [
        {
          icon: Users,
          title: "Collective work",
          text: "The survey, the written report, the business model and the presentation.",
        },
        {
          icon: CodeXml,
          title: "My part: the idea and the engineering",
          text: "The original idea, born of my own rides on these roads, the feasibility study on Garmin bike computers, then the prototype: the app, the analysis program and the map.",
        },
        {
          icon: Trophy,
          title: "Finalist",
          text: "The project has been selected for the contest's final, in February 2027, in front of the A.S.O. jury.",
        },
      ];
}

/** The six values written every second in the ride file. */
function fieldSpecs(fr: boolean): Spec[] {
  return fr
    ? [
        { label: "Vibration moyenne", value: "Moyenne quadratique des secousses de la seconde, une fois la gravité retirée, en millièmes de g." },
        { label: "Pic", value: "La plus forte secousse de la seconde." },
        { label: "Dispersion", value: "Écart type des secousses\u00a0: une route granuleuse et une route à trous n'ont pas la même." },
        { label: "Composante verticale", value: "La part des secousses alignée sur la gravité." },
        { label: "Chocs", value: "Nombre de fois où la secousse franchit 1,5\u00a0g." },
        { label: "Échantillons", value: "Nombre de mesures reçues dans la seconde, pour écarter ensuite les secondes incomplètes." },
      ]
    : [
        { label: "Mean vibration", value: "Root mean square of the second's jolts, once gravity is removed, in thousandths of g." },
        { label: "Peak", value: "The strongest jolt of the second." },
        { label: "Spread", value: "Standard deviation of the jolts: a grainy road and a potholed one do not have the same." },
        { label: "Vertical component", value: "The share of the jolts aligned with gravity." },
        { label: "Shocks", value: "Number of times the jolt crosses 1.5\u00a0g." },
        { label: "Samples", value: "Number of readings received in the second, to discard incomplete seconds later." },
      ];
}

function hoodCards(fr: boolean): PointCard[] {
  return fr
    ? [
        {
          icon: Smartphone,
          title: "Une appli Garmin complète, en Monkey C",
          points: [
            "D'après la documentation de Garmin, la lecture rapide de l'accéléromètre fait planter un simple champ de données\u00a0: il faut une appli qui remplace l'écran d'enregistrement.",
            "Elle affiche donc aussi la vitesse, la distance, la puissance, le cardio et la cadence, pour que le cycliste garde ses chiffres.",
            "L'affichage est clair le jour et sombre la nuit, d'après le soleil à la position du GPS.",
            "Installée sans câble sur un Edge 530, par une version bêta du store Connect IQ. L'Edge 540 est ajouté, vérifié au simulateur seulement.",
          ],
        },
        {
          icon: GitCompareArrows,
          title: "Le même calcul en deux langages",
          points: [
            "L'algorithme de vibration existe en Monkey C sur le compteur et en Python dans le programme d'analyse.",
            "Les deux versions sont vérifiées sur les mêmes vecteurs de test.",
            "Un téléphone fixé au guidon peut ainsi donner des indicateurs comparables, comme solution de secours.",
          ],
        },
        {
          icon: Waypoints,
          title: "Des tronçons stables, ancrés sur OpenStreetMap",
          points: [
            "Chaque route est découpée en tronçons d'environ 75\u00a0m, dont l'identifiant ne change pas d'une sortie à l'autre.",
            "Une mesure est rattachée au tronçon le plus proche, à 15\u00a0m au plus, si son axe est cohérent avec le cap du cycliste.",
            "Le sens de passage est conservé, ce qui permet de comparer deux passages.",
          ],
        },
        {
          icon: Filter,
          title: "Ce qui est écarté avant de noter",
          points: [
            "Les mesures sous 8\u00a0km/h, les redémarrages, les freinages forts et les virages serrés\u00a0: le vélo y vibre pour d'autres raisons que la route.",
            "Les secondes où le capteur a livré moins de 15 mesures.",
          ],
        },
        {
          icon: ShieldCheck,
          title: "La vie privée d'abord",
          points: [
            "Tout ce qui se trouve à moins de 200\u00a0m du départ ou de l'arrivée est retiré, car une trace GPS révèle un domicile.",
            "La carte ne publie que des tronçons agrégés, jamais une trace.",
            "Les mesures brutes du capteur ne quittent pas le compteur, et les fichiers des sorties restent hors du dépôt de code.",
          ],
        },
        {
          icon: FlaskConical,
          title: "Une fiabilité mesurée sans se faciliter la tâche",
          points: [
            "L'exactitude est calculée sur des routes entières mises de côté, car deux tronçons voisins se ressemblent.",
            "La répétabilité compare deux passages sur le même tronçon, dans le même sens.",
            "32 tests automatiques côté Python, et ceux de l'appli dans le simulateur de Garmin.",
          ],
        },
        {
          icon: TriangleAlert,
          title: "Limites connues",
          points: [
            "Un seul cycliste et un seul vélo\u00a0: l'effet des pneus, de leur pression et du poids n'est pas mesuré.",
            "À 25 mesures par seconde, les vibrations les plus rapides échappent au capteur.",
            "Le seuil de choc et le filtre de gravité sont des valeurs de départ, à régler sur les premières sorties réelles.",
          ],
        },
      ]
    : [
        {
          icon: Smartphone,
          title: "A full Garmin app, in Monkey C",
          points: [
            "According to Garmin's documentation, fast accelerometer reading crashes a plain data field: it takes an app that replaces the recording screen.",
            "So it also displays speed, distance, power, heart rate and cadence, for the cyclist to keep their numbers.",
            "The display is light by day and dark by night, from the sun at the GPS position.",
            "Installed without a cable on an Edge 530, through a beta version on the Connect IQ store. The Edge 540 is added, checked in the simulator only.",
          ],
        },
        {
          icon: GitCompareArrows,
          title: "The same computation in two languages",
          points: [
            "The vibration algorithm exists in Monkey C on the bike computer and in Python in the analysis program.",
            "Both versions are checked against the same test vectors.",
            "A phone mounted on the handlebar can therefore give comparable indicators, as a fallback.",
          ],
        },
        {
          icon: Waypoints,
          title: "Stable segments, anchored on OpenStreetMap",
          points: [
            "Each road is cut into segments of about 75\u00a0m, whose identifier does not change from one ride to the next.",
            "A measurement is tied to the nearest segment, within 15\u00a0m, if its axis is consistent with the cyclist's heading.",
            "The direction of travel is kept, which makes it possible to compare two passes.",
          ],
        },
        {
          icon: Filter,
          title: "What is discarded before rating",
          points: [
            "Measurements below 8\u00a0km/h, restarts, hard braking and tight bends: there the bike shakes for reasons other than the road.",
            "Seconds in which the sensor delivered fewer than 15 readings.",
          ],
        },
        {
          icon: ShieldCheck,
          title: "Privacy first",
          points: [
            "Everything within 200\u00a0m of the start or the finish is removed, since a GPS track gives a home away.",
            "The map publishes aggregated segments only, never a track.",
            "The sensor's raw readings do not leave the bike computer, and ride files stay out of the code repository.",
          ],
        },
        {
          icon: FlaskConical,
          title: "Reliability measured the hard way",
          points: [
            "Accuracy is computed on whole roads set aside, because two neighbouring segments look alike.",
            "Repeatability compares two passes over the same segment, in the same direction.",
            "32 automated tests on the Python side, plus those of the app in Garmin's simulator.",
          ],
        },
        {
          icon: TriangleAlert,
          title: "Known limits",
          points: [
            "One cyclist and one bike: the effect of tyres, their pressure and weight is not measured.",
            "At 25 readings a second, the fastest vibrations escape the sensor.",
            "The shock threshold and the gravity filter are starting values, to be tuned on the first real rides.",
          ],
        },
      ];
}

/**
 * Dedicated project page for PavMap (/projets/pavmap): a map of the condition
 * of secondary roads, measured from the vibrations a cyclist's Garmin bike
 * computer records. Project of a team of five HEC Paris students for the
 * Maillot Jaune des Étudiants contest (A.S.O. x LCL), finalist; the idea is Loïc's, and he did
 * the technical feasibility and built the prototype. Public map, private repository.
 *
 * The page must keep saying plainly that the map is made of simulated rides
 * and that no real ride has gone through the chain yet, until that changes in
 * the PavMap repository. The figures of the reliability block come from
 * pavmapMetrics.json: copy it again when the map is regenerated. The team's
 * names and the full report are not published.
 */
export function ProjectPavmapPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      technicalLead={
        fr
          ? "Ce que le compteur calcule, comment l'effet de la vitesse est retiré, et ce que valent les chiffres de la carte."
          : "What the bike computer computes, how the effect of speed is removed, and what the map's figures are worth."
      }
      appCtaLabel={fr ? "Ouvrir la carte de démonstration" : "Open the demo map"}
      appUrl="https://pavmap.vercel.app/"
      eyebrow={fr ? "Projet · concours Maillot Jaune des Étudiants" : "Project · Maillot Jaune des Étudiants contest"}
      title="PavMap"
      tags={["Monkey C", "Garmin Connect IQ", "Python", "pandas", "scikit-learn", "OpenStreetMap", "Leaflet", "FIT"]}
      tagline={
        fr
          ? "La carte de l'état des routes départementales, mesurée par les vibrations que le compteur d'un cycliste enregistre pendant ses sorties."
          : "A map of the condition of France's secondary roads, measured from the vibrations a cyclist's bike computer records during rides."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Idée d'origine, faisabilité technique et prototype de bout en bout" },
              { label: "Période", value: "Décembre 2026, en équipe de 5" },
              { label: "Contexte", value: "Concours Maillot Jaune des Étudiants 2026-2027 (A.S.O. × LCL), équipe HEC Paris" },
              { label: "État", value: "Finaliste. Carte en ligne sur des sorties simulées" },
            ]
          : [
              { label: "Role", value: "Original idea, technical feasibility and end-to-end prototype" },
              { label: "Period", value: "December 2026, team of 5" },
              { label: "Context", value: "Maillot Jaune des Étudiants 2026-2027 contest (A.S.O. × LCL), HEC Paris team" },
              { label: "Status", value: "Finalist. Map online on simulated rides" },
            ]
      }
      stats={
        fr
          ? [
              { value: "Finaliste", label: "du concours d'A.S.O., l'organisateur du Tour de France" },
              { value: "38", label: "cyclistes sur route interrogés" },
              { value: "25 Hz", label: "lecture de l'accéléromètre, vérifiée sur un vrai Garmin Edge 530" },
              { value: "75\u00a0m", label: "longueur des tronçons de route notés" },
            ]
          : [
              { value: "Finalist", label: "of the contest run by A.S.O., the Tour de France organiser" },
              { value: "38", label: "road cyclists surveyed" },
              { value: "25 Hz", label: "accelerometer reading, checked on a real Garmin Edge 530" },
              { value: "75\u00a0m", label: "length of the road segments rated" },
            ]
      }
      shots={[
        {
          src: "/portfolio/pavmap/carte.webp",
          alt: fr
            ? "La carte PavMap : autour de Chevreuse, des routes découpées en tronçons verts, orange et rouges selon l'état du revêtement, avec un panneau de chiffres et de méthode."
            : "The PavMap map: around Chevreuse, roads cut into green, orange and red segments by surface condition, with a panel of figures and method.",
          width: 1600,
          height: 1000,
          caption: fr
            ? "La carte de démonstration. Elle est construite sur des sorties simulées dans la vallée de Chevreuse, et son bandeau le dit."
            : "The demo map. It is built on simulated rides in the Chevreuse valley, and its banner says so.",
        },
      ]}
      overview={
        fr
          ? [
              {
                title: "L'état d'une départementale n'est relevé que tous les trois ans",
                lead: "Un département fait contrôler ses routes par un véhicule équipé de lasers, à peu près tous les trois ans. Entre deux passages, personne ne sait où le revêtement se dégrade, et le cycliste le découvre en roulant dessus.",
                figure: (
                  <>
                    <TileGrid tiles={problemTiles(true)} columns={4} />
                    <FigureNote icon={Info}>
                      Aucune source ne chiffre la part des chutes due à la chaussée. Le dossier s'appuie donc sur les
                      blessés graves, le confort et le manque d'information, et non sur un lien prouvé entre le
                      revêtement et les accidents.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "38 cyclistes confirment le besoin",
                lead: "Avant d'écrire le dossier, nous avons interrogé 38 cyclistes sur route, du 4 au 8 décembre 2026, par des groupes de clubs et par Strava. Presque tous roulent sur des départementales, et 37 enregistrent déjà leurs sorties avec un compteur ou une montre.",
                figure: (
                  <>
                    <TileGrid tiles={surveyTiles(true)} columns={4} />
                    <FigureNote icon={Info}>
                      L'échantillon est petit et surtout francilien&nbsp;: ces chiffres donnent une tendance, qu'il
                      faudra confirmer à plus grande échelle.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Chaque sortie devient un relevé de la route",
                lead: "Le compteur fixé au cintre contient déjà un accéléromètre, le capteur qui mesure les secousses, et un GPS. PavMap s'en sert pendant que le cycliste roule, sans rien lui demander, puis réunit les mesures de tous pour en tirer une carte.",
                figure: (
                  <div className="space-y-4">
                    <Sheet>
                      <StepLine steps={solutionSteps(true)} />
                    </Sheet>
                    <TileGrid tiles={layerTiles(true)} columns={2} />
                  </div>
                ),
              },
              {
                title: "Gratuit pour les cyclistes, payé par les collectivités",
                lead: "Les cyclistes fournissent les mesures et consultent la carte gratuitement. Les données, regroupées par tronçon et anonymes, sont ensuite vendues à ceux qui entretiennent les routes, en premier lieu les départements. D'autres mesurent déjà les villes, mais personne ne mesure les routes qui les relient.",
                figure: (
                  <div className="space-y-4">
                    <DataTable
                      head={["Acteur", "Ce qui est mesuré", "Avec quoi", "Où"]}
                      minWidth={720}
                      strong={4}
                      rows={[
                        ["Auscultation classique", "L'état de la chaussée, la référence des ingénieurs", "Un véhicule équipé de lasers", "Tout le réseau, tous les 3 ans environ"],
                        ["vialytics", "Les dégradations visibles", "Une caméra de téléphone sur les véhicules municipaux", "Les communes clientes"],
                        ["Geovelo", "Le confort à vélo", "Les vibrations du téléphone", "Les villes clientes"],
                        ["Strava Metro", "La fréquentation, pas l'état de la route", "Les traces GPS", "Partout"],
                        ["PavMap", "L'état de la route vu par le cycliste", "Le compteur fixé au cintre", "Les départementales, en continu"],
                      ]}
                      caption="D'après les sites et la communication de ces acteurs, et le projet DVDC (Cerema)."
                    />
                    <TileGrid tiles={priceTiles(true)} />
                    <FigureNote icon={Info}>
                      Ces prix sont nos estimations, établies par comparaison avec l'auscultation, vialytics et Geovelo.
                      Ils restent à confronter aux collectivités.
                    </FigureNote>
                  </div>
                ),
              },
              {
                title: "Un rapport et un pitch, remis au jury",
                lead: "L'équipe a remis à A.S.O. un rapport de huit pages et une présentation. Voici trois de ses slides.",
                figure: <PavmapSlides fr />,
              },
              {
                title: "Du dossier au prototype\u00a0: la chaîne tourne de bout en bout",
                lead: "Un jury demande toujours si la mesure fonctionne. J'ai donc construit la chaîne complète\u00a0: une appli pour compteur Garmin, un programme qui note chaque tronçon et une carte publique. Pour l'instant, la carte est faite de sorties simulées, et elle l'annonce elle-même.",
                figure: (
                  <div className="space-y-6">
                    <Sheet>
                      <StepLine steps={chainSteps(true)} />
                    </Sheet>
                    <PavmapPrototype fr />
                    <TileGrid tiles={proofTiles(true)} />
                  </div>
                ),
              },
              {
                title: "Un travail d'équipe, et ma part",
                lead: "PavMap est le projet d'une équipe de cinq étudiants d'HEC Paris, sur le thème «\u00a0Entreprendre et innover pour le cyclisme\u00a0».",
                figure: <TileGrid tiles={teamTiles(true)} />,
              },
            ]
          : [
              {
                title: "The state of a secondary road is surveyed only every three years",
                lead: "A French département has its roads checked by a laser-equipped vehicle roughly every three years. Between two surveys, nobody knows where the surface is breaking up, and the cyclist finds out by riding over it.",
                figure: (
                  <>
                    <TileGrid tiles={problemTiles(false)} columns={4} />
                    <FigureNote icon={Info}>
                      No source puts a figure on the share of crashes caused by the road surface. The proposal therefore
                      rests on serious injuries, comfort and the lack of information, not on a proven link between the
                      surface and accidents.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "38 cyclists confirm the need",
                lead: "Before writing the proposal, we surveyed 38 road cyclists, from 4 to 8 December 2026, through club groups and Strava. Almost all of them ride on secondary roads, and 37 already record their rides with a bike computer or a watch.",
                figure: (
                  <>
                    <TileGrid tiles={surveyTiles(false)} columns={4} />
                    <FigureNote icon={Info}>
                      The sample is small and mostly from the Paris region: these figures show a trend, to be confirmed
                      on a larger scale.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Every ride becomes a survey of the road",
                lead: "The bike computer on the handlebar already holds an accelerometer, the sensor that measures jolts, and a GPS. PavMap uses them while the cyclist rides, without asking anything of them, then puts everyone's measurements together to draw a map.",
                figure: (
                  <div className="space-y-4">
                    <Sheet>
                      <StepLine steps={solutionSteps(false)} />
                    </Sheet>
                    <TileGrid tiles={layerTiles(false)} columns={2} />
                  </div>
                ),
              },
              {
                title: "Free for cyclists, paid for by local authorities",
                lead: "Cyclists provide the measurements and use the map for free. The data, grouped by segment and anonymous, is then sold to those who maintain the roads, the départements first. Others already measure cities, but nobody measures the roads between them.",
                figure: (
                  <div className="space-y-4">
                    <DataTable
                      head={["Player", "What is measured", "With what", "Where"]}
                      minWidth={720}
                      strong={4}
                      rows={[
                        ["Conventional road survey", "The state of the pavement, the engineers' reference", "A laser-equipped vehicle", "The whole network, every 3 years or so"],
                        ["vialytics", "Visible damage", "A phone camera on municipal vehicles", "Client towns"],
                        ["Geovelo", "Cycling comfort", "The phone's vibrations", "Client cities"],
                        ["Strava Metro", "Traffic, not the state of the road", "GPS tracks", "Everywhere"],
                        ["PavMap", "The state of the road as the cyclist feels it", "The bike computer on the handlebar", "Secondary roads, continuously"],
                      ]}
                      caption="From these players' websites and communication, and the DVDC project (Cerema)."
                    />
                    <TileGrid tiles={priceTiles(false)} />
                    <FigureNote icon={Info}>
                      These prices are our own estimates, set by comparison with laser surveys, vialytics and Geovelo.
                      They still have to be tested with local authorities.
                    </FigureNote>
                  </div>
                ),
              },
              {
                title: "A report and a pitch, handed to the jury",
                lead: "The team sent A.S.O. an eight-page report and a presentation. Here are three of its slides, in French.",
                figure: <PavmapSlides fr={false} />,
              },
              {
                title: "From the proposal to the prototype: the chain runs end to end",
                lead: "A jury always asks whether the measurement works. So I built the whole chain: an app for Garmin bike computers, a program that rates each segment and a public map. For now the map is made of simulated rides, and it says so itself.",
                figure: (
                  <div className="space-y-6">
                    <Sheet>
                      <StepLine steps={chainSteps(false)} />
                    </Sheet>
                    <PavmapPrototype fr={false} />
                    <TileGrid tiles={proofTiles(false)} />
                  </div>
                ),
              },
              {
                title: "A team project, and my part",
                lead: "PavMap is the project of a team of five HEC Paris students, on the theme \"Entrepreneurship and innovation for cycling\".",
                figure: <TileGrid tiles={teamTiles(false)} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Six valeurs par seconde, calculées sur le compteur",
                lead: "Le fichier d'une sortie n'accepte qu'une valeur par seconde et par champ, alors que le capteur en produit 25. Le compteur résume donc chaque seconde lui-même, et les mesures brutes ne sont jamais stockées.",
                figure: (
                  <>
                    <SpecSheet specs={fieldSpecs(true)} />
                    <FigureNote icon={Info}>
                      Le support de guidon change d'un vélo à l'autre, donc aucun axe du capteur n'est supposé vertical.
                      Un filtre lent suit la direction de la gravité, puis la retire, et le calcul porte sur ce qui reste.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Séparer l'effet de la route de celui de la vitesse",
                lead: "Un vélo vibre plus quand il roule vite, même sur une bonne route. Chaque mesure est donc comparée à la vibration attendue à la même vitesse, et c'est cet écart qui sert d'indice.",
                figure: (
                  <>
                    <Formula
                      terms={[
                        { symbol: "v", text: "la vitesse du cycliste" },
                        { symbol: "a", text: "le niveau de vibration de référence" },
                        { symbol: "b", text: "l'exposant, estimé à l'intérieur de chaque tronçon" },
                        { symbol: "indice", text: "0 pour une vibration typique à cette vitesse, 0,69 pour une vibration deux fois plus forte" },
                      ]}
                    >
                      <span className="block">
                        vibration attendue = <i>a</i> × <i>v</i>
                        <sup>
                          <i>b</i>
                        </sup>
                      </span>
                      <span className="mt-3 block">indice = log (vibration mesurée / vibration attendue)</span>
                    </Formula>
                    <FigureNote icon={Info}>
                      On roule moins vite sur une route abîmée. Un ajustement fait sur toutes les routes à la fois
                      confondrait donc les deux effets&nbsp;: l'exposant est estimé en comparant, sur un même tronçon,
                      des passages à des vitesses différentes.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Classer chaque tronçon, et dire à quel point s'y fier",
                lead: "Une régression logistique, un modèle simple dont on peut lire les poids, classe chaque tronçon en bon, moyen ou mauvais à partir de quatre indicateurs\u00a0: la médiane et le 90e centile de l'indice, le pic et le nombre de chocs aux 100\u00a0m. Deux mesures disent ensuite ce que vaut la carte.",
                figure: (
                  <>
                    <PavmapReliability fr />
                    <FigureNote icon={TriangleAlert}>
                      Ces chiffres viennent de dix sorties simulées, dont les étiquettes sont simulées elles aussi. Ils
                      montrent que la chaîne retrouve un état de route connu d'avance, pas ce qu'elle vaut sur de vraies
                      routes.
                    </FigureNote>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Six values per second, computed on the bike computer",
                lead: "A ride file accepts only one value per second and per field, while the sensor produces 25. So the bike computer summarises each second by itself, and the raw readings are never stored.",
                figure: (
                  <>
                    <SpecSheet specs={fieldSpecs(false)} />
                    <FigureNote icon={Info}>
                      The handlebar mount changes from one bike to the next, so no axis of the sensor is assumed to be
                      vertical. A slow filter tracks the direction of gravity, then removes it, and the computation
                      runs on what is left.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Telling the effect of the road from that of speed",
                lead: "A bike shakes more at speed, even on a good road. Each measurement is therefore compared with the vibration expected at the same speed, and that gap is the index.",
                figure: (
                  <>
                    <Formula
                      terms={[
                        { symbol: "v", text: "the cyclist's speed" },
                        { symbol: "a", text: "the reference vibration level" },
                        { symbol: "b", text: "the exponent, estimated within each segment" },
                        { symbol: "index", text: "0 for a typical vibration at that speed, 0.69 for one twice as strong" },
                      ]}
                    >
                      <span className="block">
                        expected vibration = <i>a</i> × <i>v</i>
                        <sup>
                          <i>b</i>
                        </sup>
                      </span>
                      <span className="mt-3 block">index = log (measured vibration / expected vibration)</span>
                    </Formula>
                    <FigureNote icon={Info}>
                      People ride more slowly on a damaged road. A fit made on all roads at once would therefore mix up
                      the two effects: the exponent is estimated by comparing, on one segment, passes at different
                      speeds.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Rating each segment, and saying how far to trust it",
                lead: "A logistic regression, a simple model whose weights can be read, rates each segment good, fair or poor from four indicators: the median and the 90th percentile of the index, the peak and the number of shocks per 100\u00a0m. Two measures then say what the map is worth.",
                figure: (
                  <>
                    <PavmapReliability fr={false} />
                    <FigureNote icon={TriangleAlert}>
                      These figures come from ten simulated rides, whose labels are simulated too. They show that the
                      chain recovers a road state known in advance, not what it is worth on real roads.
                    </FigureNote>
                  </>
                ),
              },
            ]
      }
      hood={hoodCards(fr)}
    />
  );
}
