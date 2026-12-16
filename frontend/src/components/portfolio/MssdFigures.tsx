import type { L } from "./lang";
import { Legend, LoopVideo, MediaFigure } from "./ProjectMedia";

/**
 * Figures of the MSSD page. The loops replay real trials of the project's
 * campaign (same code, same seeds, same alarm step as the stored results).
 * The detection rates come from its raw files, 50 trials per cell.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";
const DIR = "/portfolio/mssd";

const CLIPS = {
  wind: {
    file: "cartpole-wind",
    label: {
      fr: "Le chariot garde le bâton debout, puis le vent se lève au pas 1\u00a0000. Le bâton tombe de plus en plus souvent, la courbe des extrêmes remonte et passe le seuil au pas 1\u00a0299.",
      en: "The cart keeps the pole up, then the wind rises at step 1,000. The pole falls more and more often, the tail curve climbs back and crosses the threshold at step 1,299.",
    },
    caption: {
      fr: "CartPole. Le vent se lève au pas 1\u00a0000, l'alarme sonne au pas 1\u00a0299. Chaque petit trait sous les courbes marque une chute du bâton.",
      en: "CartPole. The wind rises at step 1,000, the alarm sounds at step 1,299. Each small tick under the curves marks a fall of the pole.",
    },
  },
  slip: {
    file: "cliff-slip",
    label: {
      fr: "L'agent longe la falaise sans tomber. Au pas 500 le sol devient glissant, il tombe plusieurs fois, et la courbe de structure passe le seuil au pas 799.",
      en: "The agent walks along the cliff without falling. At step 500 the floor turns slippery, it falls several times, and the structure curve crosses the threshold at step 799.",
    },
    caption: {
      fr: "CliffWalking. Au pas 500, une action sur deux est remplacée par une action au hasard. L'agent tombe 18 fois avant l'alarme.",
      en: "CliffWalking. From step 500, one action in two is replaced by a random one. The agent falls 18 times before the alarm.",
    },
  },
  gravity: {
    file: "cartpole-gravity",
    label: {
      fr: "La gravité double au pas 1\u00a0000. Les trois courbes continuent de descendre jusqu'au pas 3\u00a0500, sans alarme.",
      en: "Gravity doubles at step 1,000. The three curves keep going down until step 3,500, with no alarm.",
    },
    caption: {
      fr: "CartPole. La gravité double au pas 1\u00a0000. Les trois courbes continuent de descendre.",
      en: "CartPole. Gravity doubles at step 1,000. The three curves keep going down.",
    },
  },
} as const;

/** One trial replayed: the world above, the evidence of the probes below. */
export function TrialClip({ clip, fr, legend = false }: { clip: keyof typeof CLIPS; fr: boolean; legend?: boolean }) {
  const c = CLIPS[clip];
  const lang = fr ? "fr" : "en";
  return (
    <MediaFigure
      ratio={1600 / 900}
      caption={c.caption[lang]}
      legend={
        legend ? (
          <Legend
            items={[
              { color: "#9489e5", text: fr ? "preuve de la sonde du corps" : "evidence of the body probe" },
              { color: "#22d3ee", text: fr ? "sonde des extrêmes" : "tail probe" },
              { color: "#aeb6d0", text: fr ? "sonde de structure" : "structure probe" },
              { color: "#fbbf24", text: fr ? "seuil et alarme" : "threshold and alarm" },
            ]}
          />
        ) : undefined
      }
    >
      <LoopVideo fr={fr} src={`${DIR}/${c.file}.mp4`} poster={`${DIR}/${c.file}.webp`} width={1600} height={900} label={c.label[lang]} />
    </MediaFigure>
  );
}

// ── Detection rates ────────────────────────────────────────────────────────

interface HeatRow {
  name: L;
  /** Unit and the three strengths tried. */
  levels: L;
  values: [number, number, number];
}

const WORLDS: { world: string; rows: HeatRow[] }[] = [
  {
    world: "CliffWalking",
    rows: [
      { name: { fr: "Falaise étendue", en: "Extended cliff" }, levels: { fr: "30, 60 puis 100\u00a0% des 7 cases en plus", en: "30, 60 then 100% of 7 extra squares" }, values: [100, 100, 100] },
      { name: { fr: "Sol glissant", en: "Slippery floor" }, levels: { fr: "10, 20 puis 50\u00a0% d'actions au hasard", en: "10, 20 then 50% random actions" }, values: [72, 100, 100] },
      { name: { fr: "Vent", en: "Wind" }, levels: { fr: "10, 30 puis 50\u00a0% de pas déviés", en: "10, 30 then 50% of steps pushed aside" }, values: [0, 62, 100] },
    ],
  },
  {
    world: "CartPole",
    rows: [
      { name: { fr: "Vent constant", en: "Constant wind" }, levels: { fr: "1, 3 puis 5 newtons", en: "1, 3 then 5 newtons" }, values: [100, 100, 100] },
      { name: { fr: "Rafales", en: "Gusts" }, levels: { fr: "2, 5 puis 10\u00a0% des pas", en: "2, 5 then 10% of steps" }, values: [62, 100, 100] },
      { name: { fr: "Gravité", en: "Gravity" }, levels: { fr: "× 1,2, × 1,5 puis × 2", en: "× 1.2, × 1.5 then × 2" }, values: [0, 0, 0] },
      { name: { fr: "Bâton allongé", en: "Longer pole" }, levels: { fr: "× 1,2, × 1,5 puis × 2", en: "× 1.2, × 1.5 then × 2" }, values: [0, 0, 0] },
    ],
  },
];

function Cell({ value, unit }: { value: number; unit: string }) {
  return (
    <td
      className={`h-12 rounded-lg font-mono text-sm tabular-nums ${value === 0 ? "bg-bg-elev text-muted" : value === 100 ? "bg-primary font-semibold text-primary-fg" : "text-text"}`}
      style={value > 0 && value < 100 ? { backgroundColor: `rgb(var(--c-primary) / ${(0.08 + 0.004 * value).toFixed(2)})` } : undefined}
    >
      {value}
      {unit}
    </td>
  );
}

/** Share of the 50 trials in which the alarm sounded, per change and strength. */
export function DetectionMap({ fr }: { fr: boolean }) {
  const unit = fr ? "\u00a0%" : "%";
  const heads = fr ? ["léger", "moyen", "fort"] : ["mild", "medium", "strong"];
  return (
    <figure className="m-0">
      <div className={`${FRAME} overflow-x-auto px-4 py-5 md:px-8 md:py-7`}>
        <table className="w-full min-w-[540px] table-fixed border-separate border-spacing-1 text-center">
          <thead>
            <tr>
              <th scope="col" className="w-[46%] px-2 py-2 text-left text-[13px] font-semibold text-muted-strong">
                {fr ? "Changement simulé" : "Simulated change"}
              </th>
              {heads.map((h) => (
                <th key={h} scope="col" className="px-2 py-2 text-[13px] font-semibold text-muted-strong">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {WORLDS.map((w) => (
            <tbody key={w.world}>
              <tr>
                <th scope="rowgroup" colSpan={4} className="px-2 pb-1 pt-4 text-left font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-primary">
                  {w.world}
                </th>
              </tr>
              {w.rows.map((r) => (
                <tr key={r.name.en}>
                  <th scope="row" className="px-2 py-1.5 text-left text-[15px] font-semibold leading-snug text-text">
                    {fr ? r.name.fr : r.name.en}
                    <span className="block text-[13px] font-normal text-muted">{fr ? r.levels.fr : r.levels.en}</span>
                  </th>
                  {r.values.map((v, i) => (
                    <Cell key={i} value={v} unit={unit} />
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Part des 50 essais où l'alarme a sonné, avec les trois sondes et le seuil couvert par la théorie."
          : "Share of the 50 runs in which the alarm sounded, with all three probes and the threshold the theory covers."}
      </figcaption>
    </figure>
  );
}

/** The seven versions of the monitor, on the strongest level of each change. */
const VERSIONS: { probes: L; k: number; values: number[] }[] = [
  { probes: { fr: "corps + extrêmes", en: "body + tail" }, k: 2, values: [100, 100, 0, 100, 60, 0, 0] },
  { probes: { fr: "les trois", en: "all three" }, k: 3, values: [100, 100, 100, 100, 100, 0, 0] },
  { probes: { fr: "les trois", en: "all three" }, k: 1, values: [100, 100, 100, 100, 100, 0, 0] },
  { probes: { fr: "les trois", en: "all three" }, k: 2, values: [100, 100, 100, 100, 100, 0, 0] },
  { probes: { fr: "corps seul", en: "body only" }, k: 1, values: [100, 100, 0, 100, 34, 0, 0] },
  { probes: { fr: "extrêmes seuls", en: "tail only" }, k: 1, values: [72, 0, 0, 100, 46, 0, 0] },
  { probes: { fr: "structure seule", en: "structure only" }, k: 1, values: [100, 100, 100, 100, 100, 0, 0] },
];

export function VersionMap({ fr }: { fr: boolean }) {
  const heads = fr
    ? ["falaise", "sol glissant", "vent", "vent", "rafales", "gravité", "bâton"]
    : ["cliff", "slippery", "wind", "wind", "gusts", "gravity", "pole"];
  return (
    <figure className="m-0">
      <div className={`${FRAME} overflow-x-auto px-4 py-5 md:px-8 md:py-7`}>
        <table className="w-full min-w-[760px] table-fixed border-separate border-spacing-1 text-center">
          <thead>
            <tr>
              <td className="w-[24%]" />
              <th scope="colgroup" colSpan={3} className="px-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-primary">
                CliffWalking
              </th>
              <th scope="colgroup" colSpan={4} className="px-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-primary">
                CartPole
              </th>
            </tr>
            <tr>
              <th scope="col" className="px-2 py-2 text-left text-[13px] font-semibold text-muted-strong">
                {fr ? "Sondes de l'alarme" : "Probes in the alarm"}
              </th>
              {heads.map((h, i) => (
                <th key={i} scope="col" className="px-1 py-2 text-[13px] font-semibold leading-snug text-muted-strong">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VERSIONS.map((v, i) => (
              <tr key={i}>
                <th scope="row" className="px-2 py-1 text-left text-[15px] font-semibold leading-snug text-text">
                  {fr ? v.probes.fr : v.probes.en}
                  <span className="ml-2 font-mono text-[12px] font-normal text-muted">K = {v.k}</span>
                </th>
                {v.values.map((x, j) => (
                  <Cell key={j} value={x} unit="" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Détection en pour cent, au niveau le plus fort de chaque changement, 50 essais par case. K règle le seuil\u00a0: plus il est grand, plus l'alarme est prudente."
          : "Detection in percent, at the strongest level of each change, 50 runs per cell. K sets the threshold: the larger it is, the more cautious the alarm."}
      </figcaption>
    </figure>
  );
}
