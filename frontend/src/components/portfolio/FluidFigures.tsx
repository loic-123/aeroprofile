import type { ReactNode } from "react";

/**
 * Figures of the fluid page. The pictures are not illustrations: they are
 * drawn from the course's simulation and from the FNO's own predictions
 * (vertical velocity, cyan where the fluid goes up, violet where it goes
 * down). They keep their dark ground in both themes.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";
const DIR = "/portfolio/fluide";

const UP = "bg-[#22d3ee]";
const DOWN = "bg-[#9489e5]";

function Legend({ fr }: { fr: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-strong">
      <li className="flex items-center gap-2.5">
        <span aria-hidden className={`h-3 w-3 rounded-full ${UP}`} />
        {fr ? "le fluide monte" : "the fluid moves up"}
      </li>
      <li className="flex items-center gap-2.5">
        <span aria-hidden className={`h-3 w-3 rounded-full ${DOWN}`} />
        {fr ? "le fluide descend" : "the fluid moves down"}
      </li>
    </ul>
  );
}

function Strip({ src, alt, children }: { src: string; alt: string; children?: ReactNode }) {
  return (
    <div>
      {children}
      <img src={`${DIR}/${src}.webp`} alt={alt} width={1600} height={400} loading="lazy" className="block h-auto w-full rounded-xl" />
    </div>
  );
}

/** The whole channel at one instant. */
export function FlowFigure({ fr }: { fr: boolean }) {
  return (
    <figure className="m-0">
      <div className={`${FRAME} space-y-5 p-4 md:p-6`}>
        <Strip
          src="flow"
          alt={
            fr
              ? "Le canal vu de côté : derrière le cylindre, les zones où le fluide monte et celles où il descend se suivent."
              : "The channel seen from the side: behind the cylinder, areas where the fluid moves up and down follow one another."
          }
        />
        <Legend fr={fr} />
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Un instant de la simulation fournie par le cours. Le fluide entre à gauche et sort à droite. Le disque est le cylindre, vu en coupe."
          : "One instant of the simulation supplied by the course. The fluid enters on the left and leaves on the right. The disc is the cylinder, seen in cross-section."}
      </figcaption>
    </figure>
  );
}

/** The simulator, the network, and what separates them. */
export function FlowCompare({ fr }: { fr: boolean }) {
  const rows = fr
    ? [
        { src: "flow", name: "Le simulateur", note: "ce qui s'est vraiment passé", alt: "Écoulement calculé par le simulateur." },
        { src: "flow-fno", name: "Mon réseau", note: "prédit dix instants à l'avance", alt: "Le même instant prédit par le réseau, presque identique." },
        { src: "flow-gap", name: "La différence", note: "couleurs vingt fois plus fortes", alt: "Différence entre les deux images, faible et dispersée, surtout derrière le cylindre." },
      ]
    : [
        { src: "flow", name: "The simulator", note: "what really happened", alt: "Flow computed by the simulator." },
        { src: "flow-fno", name: "My network", note: "predicted ten instants ahead", alt: "The same instant predicted by the network, almost identical." },
        { src: "flow-gap", name: "The difference", note: "colours twenty times stronger", alt: "Difference between the two pictures, small and scattered, mostly behind the cylinder." },
      ];
  return (
    <figure className="m-0">
      <div className={`${FRAME} space-y-6 p-4 md:p-6`}>
        {rows.map((r) => (
          <Strip key={r.name} src={r.src} alt={r.alt}>
            <p className="mb-2.5 text-[15px] font-semibold text-text">
              {r.name}
              <span className="ml-2.5 text-sm font-normal text-muted-strong">{r.note}</span>
            </p>
          </Strip>
        ))}
        <Legend fr={fr} />
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Vitesse verticale au dixième et dernier instant prédit, sur une séquence du jeu de test. Dans la troisième image, la couleur dit dans quel sens le réseau se trompe."
          : "Vertical velocity at the tenth and last predicted instant, on one sequence of the test set. In the third picture, the colour shows which way the network is wrong."}
      </figcaption>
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
