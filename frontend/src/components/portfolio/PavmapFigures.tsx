import { Picture } from "./ProjectMedia";
import { ShareBars } from "./ResearchFigures";
import metrics from "./pavmapMetrics.json";

/**
 * Figures of the PavMap page. The captures are the real ones: the public map
 * (pavmap.vercel.app), the app in Garmin's simulator, three slides of the
 * team's deck. The chart is drawn from the map's own reliability file
 * (pavmapMetrics.json, copied from the PavMap repository): simulated rides,
 * and the page says so wherever a figure from it is shown.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";
const CAPTION = "mt-3 text-[13px] leading-relaxed text-muted";
const DIR = "/portfolio/pavmap";

// ── The prototype, as it is ────────────────────────────────────────────────

/** The training page of the app, captured in Garmin's simulator in its two
 *  displays. The gauge reads a different sample value in each capture. */
const EDGE_SCREENS = [
  { file: "edge-entrainement-clair.webp", only: "light-only", gauge: "648 mg" },
  { file: "edge-entrainement-sombre.webp", only: "dark-only", gauge: "323 mg" },
];

/** The two ends of the chain: the app on the bike computer, the public map. */
export function PavmapPrototype({ fr }: { fr: boolean }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
      <figure className="mx-auto my-0 w-full max-w-[13rem] lg:max-w-none">
        {/* The app has a light and a dark display. The page shows the one that
            matches its own palette: the HTML holds both captures and the CSS
            displays one (.light-only and .dark-only in index.css). */}
        {EDGE_SCREENS.map((screen) => (
          <img
            key={screen.file}
            src={`${DIR}/${screen.file}`}
            alt={
              fr
                ? `L'écran de l'appli PavMap sur un compteur Garmin Edge 530 : puissance, cardio, vitesse, cadence, distance et durée, puis une jauge de vibration à ${screen.gauge}.`
                : `The PavMap app screen on a Garmin Edge 530 bike computer: power, heart rate, speed, cadence, distance and time, then a vibration gauge at ${screen.gauge}.`
            }
            width={318}
            height={516}
            loading="lazy"
            decoding="async"
            className={`${screen.only} h-auto w-full`}
          />
        ))}
        <figcaption className={CAPTION}>
          {fr
            ? "L'appli dans le simulateur de Garmin, avec des valeurs d'exemple. Le cycliste garde ses données habituelles, et la jauge du bas suit la vibration en direct."
            : "The app in Garmin's simulator, with sample values. The rider keeps the usual data, and the gauge at the bottom follows the vibration live."}
        </figcaption>
      </figure>
      <Picture
        src={`${DIR}/carte-troncon.webp`}
        alt={
          fr
            ? "La carte PavMap : des tronçons de route verts, orange et rouges autour de Chevreuse, et la fiche d'un tronçon classé mauvais avec sa confiance, sa vibration moyenne et son nombre de passages."
            : "The PavMap map: green, orange and red road segments around Chevreuse, and the card of a segment rated poor with its confidence, mean vibration and number of passes."
        }
        width={1600}
        height={1000}
        zoom={fr ? "Ouvrir la capture en grand" : "Open the capture at full size"}
        caption={
          fr
            ? "La carte en ligne, en français. Un clic sur un tronçon donne sa note, la confiance du classement et les mesures qui l'expliquent. Les sorties sont simulées, et le bandeau jaune le dit."
            : "The public map, in French. Clicking a segment gives its rating, the confidence of the classification and the measurements behind it. The rides are simulated, and the yellow banner says so."
        }
      />
    </div>
  );
}

// ── The file handed to the jury ────────────────────────────────────────────

/** Three slides of the team's deck. The cover is left out: it carries names. */
export function PavmapSlides({ fr }: { fr: boolean }) {
  const zoom = fr ? "Ouvrir la slide en grand" : "Open the slide at full size";
  const slides = fr
    ? [
        {
          src: "slide-probleme",
          alt: "Slide : sur près de 390 000 km de départementales, l'état de la route n'est connu qu'une fois tous les trois ans.",
          caption: "Le problème, côté collectivités.",
        },
        {
          src: "slide-sondage",
          alt: "Slide : les quatre chiffres du sondage mené auprès de 38 cyclistes sur route.",
          caption: "Le besoin, vu par les cyclistes.",
        },
        {
          src: "slide-etapes",
          alt: "Slide : du compteur à la carte en cinq étapes, mesurer, résumer, corriger, regrouper, restituer.",
          caption: "Le fonctionnement, en cinq étapes.",
        },
      ]
    : [
        {
          src: "slide-probleme",
          alt: "Slide: across nearly 390,000 km of secondary roads, the state of a road is known only once every three years.",
          caption: "The problem, for local authorities.",
        },
        {
          src: "slide-sondage",
          alt: "Slide: the four figures of the survey of 38 road cyclists.",
          caption: "The need, as cyclists see it.",
        },
        {
          src: "slide-etapes",
          alt: "Slide: from the bike computer to the map in five steps, measure, summarise, correct, group, deliver.",
          caption: "How it works, in five steps.",
        },
      ];
  return (
    <div className="grid gap-5 md:grid-cols-3 md:gap-6">
      {slides.map((s) => (
        <Picture key={s.src} src={`${DIR}/${s.src}.webp`} alt={s.alt} width={1600} height={900} zoom={zoom} caption={s.caption} />
      ))}
    </div>
  );
}

// ── Reliability, on the simulated rides ────────────────────────────────────

const LOW = -0.8;
const HIGH = 1.1;

/** Each segment ridden twice the same way: its index at one pass against the other. */
function RepeatScatter({ fr }: { fr: boolean }) {
  const size = 340;
  const left = 30;
  const right = size - 10;
  const top = 10;
  const bottom = size - 34;
  const x = (v: number) => left + ((v - LOW) / (HIGH - LOW)) * (right - left);
  const y = (v: number) => bottom - ((v - LOW) / (HIGH - LOW)) * (bottom - top);
  const text = { fontSize: 12, fill: "rgb(var(--c-muted))" };
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto block h-auto w-full max-w-[26rem]"
      role="img"
      aria-label={
        fr
          ? "Nuage de points : l'indice de vibration d'un tronçon au premier passage contre le second. Les points suivent la diagonale."
          : "Scatter plot: the vibration index of a segment at the first pass against the second. The points follow the diagonal."
      }
    >
      <rect x={left} y={top} width={right - left} height={bottom - top} fill="none" stroke="rgb(var(--c-border))" />
      <line x1={x(0)} x2={x(0)} y1={top} y2={bottom} stroke="rgb(var(--c-border))" />
      <line x1={left} x2={right} y1={y(0)} y2={y(0)} stroke="rgb(var(--c-border))" />
      <line x1={x(LOW)} y1={y(LOW)} x2={x(HIGH)} y2={y(HIGH)} stroke="rgb(var(--c-muted))" strokeDasharray="4 5" />
      {metrics.pairs.map(([a, b], i) => (
        <circle key={i} cx={x(a).toFixed(1)} cy={y(b).toFixed(1)} r={2.6} fill="rgb(var(--c-primary))" fillOpacity={0.55} />
      ))}
      <text x={left} y={bottom + 16} {...text}>
        {fr ? "plus lisse" : "smoother"}
      </text>
      <text x={right} y={bottom + 16} textAnchor="end" {...text}>
        {fr ? "plus rugueux" : "rougher"}
      </text>
      <text x={(left + right) / 2} y={size - 4} textAnchor="middle" {...text}>
        {fr ? "passage 1" : "pass 1"}
      </text>
      <text x={12} y={(top + bottom) / 2} textAnchor="middle" transform={`rotate(-90 12 ${(top + bottom) / 2})`} {...text}>
        {fr ? "passage 2" : "pass 2"}
      </text>
    </svg>
  );
}

/** The two measures that say how far the map can be trusted. */
export function PavmapReliability({ fr }: { fr: boolean }) {
  const number = (n: number, digits = 2) => n.toFixed(digits).replace(".", fr ? "," : ".");
  const percent = (n: number) => `${Math.round(n)}${fr ? "\u00a0%" : "%"}`;
  const count = (n: number) => n.toLocaleString(fr ? "fr-FR" : "en-GB");
  const [low, high] = metrics.balanced_accuracy_ci;
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      <figure className="m-0">
        <div className={`${FRAME} px-5 py-6 md:px-8 md:py-7`}>
          <p className="text-[15px] font-semibold text-text">{fr ? "Répétabilité" : "Repeatability"}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-strong">
            {fr
              ? "La même route, parcourue deux fois dans le même sens, doit recevoir la même note."
              : "The same road, ridden twice in the same direction, should get the same rating."}
          </p>
          <p className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-5xl tracking-tight text-text">{number(metrics.pearson)}</span>
            <span className="text-sm leading-snug text-muted-strong">
              {fr
                ? `corrélation entre deux passages, sur ${count(metrics.n_pairs)} comparaisons`
                : `correlation between two passes, over ${count(metrics.n_pairs)} comparisons`}
            </span>
          </p>
          <div className="mt-5">
            <RepeatScatter fr={fr} />
          </div>
        </div>
        <figcaption className={CAPTION}>
          {fr
            ? `Chaque point est un tronçon parcouru deux fois, placé selon son indice de vibration à chaque passage. ${metrics.pairs.length} points affichés. Sur la diagonale, les deux passages donnent la même mesure.`
            : `Each point is a segment ridden twice, placed by its vibration index at each pass. ${metrics.pairs.length} points shown. On the diagonal, both passes give the same measurement.`}
        </figcaption>
      </figure>
      <figure className="m-0">
        <div className={`${FRAME} px-5 pb-2 pt-6 md:px-8 md:pt-7`}>
          <p className="text-[15px] font-semibold text-text">{fr ? "Exactitude du classement" : "Accuracy of the classification"}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-strong">
            {fr
              ? `Bon, moyen ou mauvais : le modèle est comparé à ${metrics.n_labels} tronçons étiquetés, sur ${metrics.n_groups} routes. Il est toujours testé sur des routes entières qu'il n'a pas vues.`
              : `Good, fair or poor: the model is compared with ${metrics.n_labels} labelled segments, on ${metrics.n_groups} roads. It is always tested on whole roads it has not seen.`}
          </p>
        </div>
        <div className="mt-3">
          <ShareBars
            format={percent}
            rows={[
              {
                label: fr ? "Modèle PavMap" : "PavMap model",
                note: fr
                  ? `régression logistique, intervalle à 90\u00a0% de ${percent(100 * low)} à ${percent(100 * high)}`
                  : `logistic regression, 90% interval from ${percent(100 * low)} to ${percent(100 * high)}`,
                value: 100 * metrics.balanced_accuracy,
              },
              {
                label: fr ? "Deux seuils, sans apprentissage" : "Two thresholds, no learning",
                note: fr ? "la méthode de base" : "the baseline method",
                value: 100 * metrics.baseline_balanced_accuracy,
              },
              {
                label: fr ? "Toujours la classe la plus fréquente" : "Always the most frequent class",
                note: fr ? "le minimum à dépasser" : "the minimum to beat",
                value: 100 * metrics.majority_accuracy,
              },
            ]}
          />
        </div>
        <figcaption className={CAPTION}>
          {fr
            ? "Exactitude équilibrée pour les deux premières lignes : la moyenne des taux de bonne réponse de chaque classe, pour qu'une classe fréquente ne masque pas les erreurs sur les autres."
            : "Balanced accuracy for the first two rows: the mean of each class's rate of right answers, so that a frequent class does not hide the errors on the others."}
        </figcaption>
      </figure>
    </div>
  );
}
