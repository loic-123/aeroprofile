import { Legend, LoopVideo, MediaFigure } from "./ProjectMedia";
import rollout from "./fluidRollout.json";

/**
 * Figures of the fluid page. Nothing here is an illustration: the pictures and
 * the loops are drawn from the course's simulation and from the predictions of
 * the saved FNO, run again in December 2026. They keep their dark ground in
 * both themes.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";
const DIR = "/portfolio/fluide";

const CYAN = "#22d3ee";
const VIOLET = "#9489e5";

/** Dye carried by the simulated flow: where the whirls come from. */
export function TracerFigure({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 400}
      legend={
        <Legend
          items={[
            { color: CYAN, text: fr ? "colorant versé au-dessus du cylindre" : "dye poured above the cylinder" },
            { color: VIOLET, text: fr ? "colorant versé au-dessous" : "dye poured below it" },
          ]}
        />
      }
      caption={
        fr
          ? "Le fluide entre à gauche et sort à droite. Le disque est le cylindre, vu en coupe. Deux colorants virtuels sont versés dans l'écoulement calculé par le simulateur du cours\u00a0: ils ne font que suivre le courant. La boucle montre un cycle de tourbillons."
          : "The fluid enters on the left and leaves on the right. The disc is the cylinder, seen in cross-section. Two virtual dyes are poured into the flow computed by the course's simulator: they only follow the current. The loop shows one cycle of whirls."
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/tracers.mp4`}
        poster={`${DIR}/tracers.webp`}
        width={1600}
        height={400}
        label={
          fr
            ? "Deux colorants contournent le cylindre puis s'enroulent en tourbillons, une fois en haut, une fois en bas."
            : "Two dyes flow around the cylinder, then roll up into whirls, once above, once below."
        }
      />
    </MediaFigure>
  );
}

/** The simulator, the network, and what separates them, moving together. */
export function FlowCompare({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 1248}
      legend={
        <Legend
          items={[
            { color: CYAN, text: fr ? "le fluide monte" : "the fluid moves up" },
            { color: VIOLET, text: fr ? "le fluide descend" : "the fluid moves down" },
          ]}
        />
      }
      caption={
        fr
          ? "Vitesse verticale sur les données de test. La bande du milieu montre toujours le dixième et dernier instant prédit. Dans celle du bas, la couleur dit dans quel sens le réseau se trompe."
          : "Vertical velocity on the test data. The middle strip always shows the tenth and last predicted instant. In the bottom one, the colour shows which way the network is wrong."
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/compare.mp4`}
        poster={`${DIR}/compare.webp`}
        width={1600}
        height={1248}
        label={
          fr
            ? "Trois bandes animées\u00a0: l'écoulement du simulateur, celui prédit par le réseau, presque identique, et leur différence, faible et dispersée derrière le cylindre."
            : "Three moving strips: the simulator's flow, the one predicted by the network, almost identical, and their difference, small and scattered behind the cylinder."
        }
        labels={
          fr
            ? [
                { top: 0, text: "Le simulateur" },
                { top: 33.97, text: "Mon réseau, dix instants à l'avance" },
                { top: 67.95, text: "La différence, vingt fois amplifiée" },
              ]
            : [
                { top: 0, text: "The simulator" },
                { top: 33.97, text: "My network, ten instants ahead" },
                { top: 67.95, text: "The difference, magnified twenty times" },
              ]
        }
      />
    </MediaFigure>
  );
}

const ROLLOUT = {
  fr: {
    sim: "le simulateur",
    net: "le réseau, nourri de ses propres prédictions",
    probe: "Vitesse verticale en un point, derrière le cylindre",
    error: "Erreur relative sur tout l'écoulement",
    axis: "instants prédits",
    probeLabel: "Les deux courbes oscillent au même rythme et se superposent sur presque toute la durée.",
    errorLabel: "L'erreur reste proche de 0,5 % pendant 200 instants, puis monte jusqu'à 4,3 % au 490e.",
    caption:
      "Essai refait en décembre 2026 avec le réseau sauvegardé, sur les données de test. Le premier graphique va de -1 à 1, dans l'unité de vitesse de la simulation.",
  },
  en: {
    sim: "the simulator",
    net: "the network, fed with its own predictions",
    probe: "Vertical velocity at one point behind the cylinder",
    error: "Relative error over the whole flow",
    axis: "predicted instants",
    probeLabel: "The two curves oscillate at the same rhythm and overlap over almost the whole run.",
    errorLabel: "The error stays close to 0.5% for 200 instants, then rises to 4.3% at the 490th.",
    caption:
      "Run again in December 2026 with the saved network, on the test data. The first chart goes from -1 to 1, in the simulation's unit of velocity.",
  },
};

const TICKS = [0, 100, 200, 300, 400, 490];

function RolloutPlot({ fr, kind, width, className }: { fr: boolean; kind: "probe" | "error"; width: number; className: string }) {
  const c = ROLLOUT[fr ? "fr" : "en"];
  const height = kind === "probe" ? 190 : 170;
  const left = 34;
  const right = width - 12;
  const top = 12;
  const bottom = height - 40;
  const [low, high, marks] = kind === "probe" ? [-1, 1, [-1, 0, 1]] : [0, 5, [0, 2, 4]];
  const x = (t: number) => left + (t / 490) * (right - left);
  const y = (v: number) => bottom - ((v - low) / (high - low)) * (bottom - top);
  const path = (values: number[], at: (i: number) => number) =>
    values.map((v, i) => `${i ? "L" : "M"}${x(at(i)).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const text = { fontSize: 12, fill: "rgb(var(--c-muted))" };
  const ticks = width < 400 ? TICKS.filter((t) => t !== 100 && t !== 300) : TICKS;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="img" aria-label={kind === "probe" ? c.probeLabel : c.errorLabel}>
      {marks.map((m) => (
        <g key={m}>
          <line x1={left} x2={right} y1={y(m)} y2={y(m)} stroke="rgb(var(--c-border))" />
          <text x={left - 8} y={y(m) + 4} textAnchor="end" {...text}>
            {String(m).replace("-", "\u2212")}
            {kind === "error" && m > 0 ? (fr ? "\u00a0%" : "%") : ""}
          </text>
        </g>
      ))}
      {kind === "probe" ? (
        <>
          <path d={path(rollout.sim, (i) => i * 3 + 1)} fill="none" stroke="rgb(var(--c-muted))" strokeWidth={5} strokeOpacity={0.45} strokeLinejoin="round" />
          <path d={path(rollout.net, (i) => i * 3 + 1)} fill="none" stroke="rgb(var(--c-primary))" strokeWidth={1.8} strokeLinejoin="round" />
        </>
      ) : (
        <path d={path(rollout.error, (i) => (i + 1) * 10)} fill="none" stroke="rgb(var(--c-primary))" strokeWidth={2.5} strokeLinejoin="round" />
      )}
      {ticks.map((t) => (
        <text key={t} x={x(t)} y={bottom + 18} textAnchor={t === 490 ? "end" : "middle"} {...text}>
          {t}
        </text>
      ))}
      <text x={(left + right) / 2} y={height - 5} textAnchor="middle" {...text}>
        {c.axis}
      </text>
    </svg>
  );
}

/** The network left alone: each prediction becomes its next input. */
export function RolloutCharts({ fr }: { fr: boolean }) {
  const c = ROLLOUT[fr ? "fr" : "en"];
  return (
    <figure className="m-0">
      <div className={`${FRAME} px-5 py-6 md:px-8 md:py-7`}>
        <ul className="mb-6 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-strong">
          <li className="flex items-center gap-2.5">
            <span aria-hidden className="h-0 w-6 shrink-0 border-t-[5px] border-muted/50" />
            {c.sim}
          </li>
          <li className="flex items-center gap-2.5">
            <span aria-hidden className="h-0 w-6 shrink-0 border-t-2 border-primary" />
            {c.net}
          </li>
        </ul>
        {(["probe", "error"] as const).map((kind) => (
          <div key={kind} className={kind === "error" ? "mt-7" : ""}>
            <p className="mb-3 text-[15px] font-semibold text-text">{c[kind]}</p>
            <RolloutPlot fr={fr} kind={kind} width={330} className="block h-auto w-full sm:hidden" />
            <RolloutPlot fr={fr} kind={kind} width={1000} className="hidden h-auto w-full sm:block" />
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

/** Grid, mesh, waves: the same instant held in three ways. */
export function ThreeWays({ fr }: { fr: boolean }) {
  const ways = fr
    ? [
        {
          src: "way-grid",
          title: "Une grille",
          text: "L'écoulement devient une image de 80 pixels sur 320, que le réseau lit comme une photo. C'est pratique, mais il faut convertir les données à l'aller et au retour, et le bord rond du cylindre se transforme en escalier.",
          model: "U-Net · 38,6 millions de paramètres",
          task: "Prédit l'instant suivant",
          alt: "L'écoulement autour du cylindre découpé en petits carrés.",
        },
        {
          src: "way-mesh",
          title: "Un maillage",
          text: "Le réseau garde les 2\u00a0051 points du simulateur, plus serrés près du cylindre, là où tout se joue. Chaque point échange avec ses voisins, dix fois de suite, pour savoir ce qui arrive vers lui.",
          model: "MeshGraphNet · 1,6 million de paramètres",
          task: "Prédit l'instant suivant",
          alt: "Le même écoulement sur un maillage de triangles, plus fin autour du cylindre.",
        },
        {
          src: "way-waves",
          title: "Des ondes",
          text: "L'écoulement est décrit comme une somme d'ondes, des plus larges aux plus fines. Avec les 24 plus fortes seulement, on reconnaît déjà l'alternance des tourbillons.",
          model: "FNO · 70,8 millions de paramètres",
          task: "Prédit les dix instants suivants d'un coup",
          alt: "Le même écoulement reconstruit avec quelques ondes larges : les contours sont flous mais l'alternance est visible.",
        },
      ]
    : [
        {
          src: "way-grid",
          title: "A grid",
          text: "The flow becomes an image of 80 by 320 pixels, which the network reads like a photo. It is convenient, but the data has to be converted there and back, and the round edge of the cylinder turns into a staircase.",
          model: "U-Net · 38.6 million parameters",
          task: "Predicts the next instant",
          alt: "The flow around the cylinder cut into small squares.",
        },
        {
          src: "way-mesh",
          title: "A mesh",
          text: "The network keeps the simulator's 2,051 points, packed closer near the cylinder, where everything is decided. Each point exchanges with its neighbours, ten times in a row, to learn what is coming its way.",
          model: "MeshGraphNet · 1.6 million parameters",
          task: "Predicts the next instant",
          alt: "The same flow on a mesh of triangles, finer around the cylinder.",
        },
        {
          src: "way-waves",
          title: "Waves",
          text: "The flow is described as a sum of waves, from the broadest to the finest. With only the 24 strongest, the alternating whirls can already be recognised.",
          model: "FNO · 70.8 million parameters",
          task: "Predicts the next ten instants at once",
          alt: "The same flow rebuilt from a few broad waves: the edges are blurred but the alternation is visible.",
        },
      ];
  return (
    <ul className="grid gap-3 md:gap-4 lg:grid-cols-3">
      {ways.map((w) => (
        <li key={w.src} className={`${FRAME} flex flex-col overflow-hidden`}>
          <img src={`${DIR}/${w.src}.webp`} alt={w.alt} width={960} height={720} loading="lazy" className="block h-auto w-full" />
          <div className="flex flex-1 flex-col px-6 py-6">
            <p className="text-[17px] font-semibold text-text">{w.title}</p>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-strong">{w.text}</p>
            <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-text">{w.task}</p>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted">{w.model}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
