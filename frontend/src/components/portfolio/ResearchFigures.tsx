import type { ReactNode } from "react";
import type { L } from "./lang";
import evidence from "./mssdEvidence.json";

/**
 * Charts of the research pages (microrobot, MSSD, cyclones). Plain HTML and
 * SVG in the page's own tokens. Every value is written next to its mark, so
 * nothing depends on a colour or on a hover.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";

/** A coloured swatch and its name, above a chart. */
function Key({ swatch, children }: { swatch: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2.5">
      <span aria-hidden className={`shrink-0 ${swatch}`} />
      {children}
    </li>
  );
}

// ── Two measures per model ─────────────────────────────────────────────────

export interface PairRow {
  label: string;
  note?: string;
  /** Percentages, 0 to 100. */
  first: number;
  second: number;
}

interface PairBarsProps {
  rows: PairRow[];
  first: string;
  second: string;
  format: (n: number) => string;
  /** A reference level, drawn across the second bar of each row. */
  reference?: { value: number; label: string };
}

/** Two bars per row on one 0-100 scale: the same model, measured twice. */
export function PairBars({ rows, first, second, format, reference }: PairBarsProps) {
  const bars = (r: PairRow) => [
    { name: first, value: r.first, fill: "bg-muted/60", text: "text-muted-strong", mark: false },
    { name: second, value: r.second, fill: "bg-primary", text: "text-text font-semibold", mark: true },
  ];
  return (
    <div className={`${FRAME} px-6 py-6 md:px-8 md:py-7`}>
      <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-strong">
        <Key swatch="h-2.5 w-6 rounded-full bg-muted/60">{first}</Key>
        <Key swatch="h-2.5 w-6 rounded-full bg-primary">{second}</Key>
        {reference && <Key swatch="h-4 w-0.5 bg-text">{reference.label}</Key>}
      </ul>
      <ul className="mt-4 divide-y divide-border/60">
        {rows.map((r) => (
          <li key={r.label} className="grid items-center gap-x-6 gap-y-2.5 py-4 sm:grid-cols-[11rem_1fr]">
            <p className="text-[15px] font-semibold text-text">
              {r.label}
              {r.note && <span className="block text-[13px] font-normal text-muted">{r.note}</span>}
            </p>
            <div className="space-y-1.5">
              {bars(r).map((b) => (
                <div key={b.name} className="grid grid-cols-[1fr_4.5rem] items-center gap-3">
                  <div className="relative h-2.5 rounded-full bg-bg-elev">
                    <div className={`h-full rounded-full ${b.fill}`} style={{ width: `${b.value}%` }} />
                    {b.mark && reference && (
                      <span
                        aria-hidden
                        className="absolute -inset-y-1 w-0.5 bg-text"
                        style={{ left: `${reference.value}%` }}
                      />
                    )}
                  </div>
                  <p className={`text-right font-mono text-sm tabular-nums ${b.text}`}>
                    <span className="sr-only">{b.name} </span>
                    {format(b.value)}
                  </p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── One video, two ways to cut it ──────────────────────────────────────────

const VALIDATION = new Set([3, 10, 13, 20, 24, 29, 36, 38, 44, 49]);
const TEST = new Set([1, 6, 8, 15, 19, 26, 31, 33, 42, 47]);

const SPLIT = {
  fr: {
    train: "entraînement",
    validation: "validation",
    test: "test",
    rows: [
      { title: "Découpage aléatoire", note: "Chaque image de test a des voisines presque identiques à l'entraînement." },
      { title: "Découpage chronologique", note: "Le test est la fin de la vidéo, que le modèle n'a jamais approchée." },
    ],
    caption: "Schéma\u00a0: les 50 images d'une même pose, dans l'ordre de la vidéo.",
  },
  en: {
    train: "training",
    validation: "validation",
    test: "test",
    rows: [
      { title: "Random split", note: "Every test image has near-identical neighbours in the training set." },
      { title: "Chronological split", note: "The test set is the end of the video, which the model never came near." },
    ],
    caption: "Diagram: the 50 images of one pose, in the order of the video.",
  },
};

const PART = { train: "bg-muted/35", validation: "bg-muted", test: "bg-primary" };

/** The 50 frames of one pose, coloured by the set each one goes to. */
export function SplitStrips({ fr }: { fr: boolean }) {
  const c = SPLIT[fr ? "fr" : "en"];
  const random = (i: number) => (TEST.has(i) ? "test" : VALIDATION.has(i) ? "validation" : "train");
  const ordered = (i: number) => (i >= 40 ? "test" : i >= 30 ? "validation" : "train");
  return (
    <figure className="m-0">
      <div className={`${FRAME} px-6 py-6 md:px-8 md:py-7`}>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-strong">
          {(["train", "validation", "test"] as const).map((k) => (
            <Key key={k} swatch={`h-4 w-2 rounded-sm ${PART[k]}`}>
              {c[k]}
            </Key>
          ))}
        </ul>
        {[random, ordered].map((part, row) => (
          <div key={c.rows[row].title} className="mt-7">
            <p className="text-[17px] font-semibold text-text">{c.rows[row].title}</p>
            <div aria-hidden className="mt-3 flex h-10 gap-[2px]">
              {Array.from({ length: 50 }, (_, i) => (
                <span key={i} className={`flex-1 rounded-sm ${PART[part(i)]}`} />
              ))}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-strong">{c.rows[row].note}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ── Evidence over time ─────────────────────────────────────────────────────

const THRESHOLD = 4.09;
const W = 360;
const H = 230;
const BOX = { left: 34, right: 12, top: 16, bottom: 28 };

const EVIDENCE = {
  fr: {
    probes: { structure: "sonde de structure", body: "sonde du corps", tail: "sonde des extrêmes" },
    threshold: "seuil d'alarme",
    shift: "changement",
    alarm: "alarme",
    cases: [
      { title: "La falaise s'étend", note: "Alarme 225 pas après le changement." },
      { title: "Des rafales se lèvent", note: "Alarme 425 pas après le changement." },
      { title: "La gravité double", note: "Aucune alarme. La preuve continue de descendre." },
    ],
    caption:
      "Trois essais simulés. Chaque courbe est la preuve accumulée par une sonde, en échelle logarithmique, au fil des pas de simulation. L'échelle verticale est propre à chaque graphique.",
  },
  en: {
    probes: { structure: "structure probe", body: "body probe", tail: "tail probe" },
    threshold: "alarm threshold",
    shift: "change",
    alarm: "alarm",
    cases: [
      { title: "The cliff extends", note: "Alarm 225 steps after the change." },
      { title: "Gusts pick up", note: "Alarm 425 steps after the change." },
      { title: "Gravity doubles", note: "No alarm. The evidence keeps going down." },
    ],
    caption:
      "Three simulated runs. Each curve is the evidence gathered by one probe, on a logarithmic scale, over the simulation steps. The vertical scale differs from one chart to the next.",
  },
};

const PROBE_LINE = {
  tail: { className: "text-muted", width: 1.5, dash: "2 4" },
  body: { className: "text-muted-strong", width: 1.5, dash: undefined },
  structure: { className: "text-primary", width: 2.5, dash: undefined },
} as const;

type Trial = (typeof evidence)[number];

function EvidencePanel({ trial, alarm, fr, label }: { trial: Trial; alarm: boolean; fr: boolean; label: string }) {
  const c = EVIDENCE[fr ? "fr" : "en"];
  const start = trial.steps[0];
  const end = trial.steps[trial.steps.length - 1];
  const low = Math.min(...trial.structure, ...trial.body, ...trial.tail);
  const high = Math.max(THRESHOLD, ...trial.structure);
  const span = high - low;
  const x = (s: number) => BOX.left + ((s - start) / (end - start)) * (W - BOX.left - BOX.right);
  const y = (v: number) => BOX.top + ((high + span * 0.08 - v) / (span * 1.12)) * (H - BOX.top - BOX.bottom);
  const path = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(trial.steps[i]).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const floor = Math.ceil(low / 5) * 5;
  const text = { fontSize: 11, fill: "rgb(var(--c-muted))" };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label}>
      {[0, floor].map((v) => (
        <g key={v}>
          <line x1={BOX.left} x2={W - BOX.right} y1={y(v)} y2={y(v)} stroke="rgb(var(--c-border))" />
          <text x={BOX.left - 6} y={y(v) + 4} textAnchor="end" {...text}>
            {String(v).replace("-", "−")}
          </text>
        </g>
      ))}
      <line x1={x(trial.shift)} x2={x(trial.shift)} y1={BOX.top} y2={H - BOX.bottom} stroke="rgb(var(--c-muted))" strokeDasharray="1 3" />
      <text x={x(trial.shift) - 5} y={H - BOX.bottom - 6} textAnchor="end" {...text}>
        {c.shift}
      </text>
      <line
        x1={BOX.left}
        x2={W - BOX.right}
        y1={y(THRESHOLD)}
        y2={y(THRESHOLD)}
        stroke="rgb(var(--c-accent))"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      {(["tail", "body", "structure"] as const).map((p) => (
        <path
          key={p}
          d={path(trial[p])}
          className={PROBE_LINE[p].className}
          stroke="currentColor"
          strokeWidth={PROBE_LINE[p].width}
          strokeDasharray={PROBE_LINE[p].dash}
          strokeLinejoin="round"
          fill="none"
        />
      ))}
      {alarm && (
        <>
          <circle
            cx={x(end)}
            cy={y(trial.structure[trial.structure.length - 1])}
            r={5}
            fill="rgb(var(--c-primary))"
            stroke="rgb(var(--c-panel))"
            strokeWidth={2}
          />
          <text x={x(end) - 12} y={y(THRESHOLD) + 16} textAnchor="end" fontSize={12} fontWeight={600} fill="rgb(var(--c-text))">
            {c.alarm}
          </text>
        </>
      )}
      <text x={x(trial.shift)} y={H - 9} textAnchor="middle" {...text}>
        {trial.shift}
      </text>
      <text x={W - BOX.right} y={H - 9} textAnchor="end" {...text}>
        {end}
      </text>
    </svg>
  );
}

/** MSSD: the evidence of the three probes in two alarms and one silence. */
export function EvidenceCharts({ fr }: { fr: boolean }) {
  const c = EVIDENCE[fr ? "fr" : "en"];
  return (
    <figure className="m-0">
      <ul className="mb-5 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-strong">
        <Key swatch="h-0 w-6 border-t-[3px] border-primary">{c.probes.structure}</Key>
        <Key swatch="h-0 w-6 border-t-2 border-muted-strong">{c.probes.body}</Key>
        <Key swatch="h-0 w-6 border-t-2 border-dotted border-muted">{c.probes.tail}</Key>
        <Key swatch="h-0 w-6 border-t-2 border-dashed border-accent">{c.threshold}</Key>
      </ul>
      <ul className="grid gap-3 md:gap-4 lg:grid-cols-3">
        {evidence.map((trial, i) => (
          <li key={c.cases[i].title} className={`${FRAME} px-5 py-6`}>
            <p className="text-[17px] font-semibold text-text">{c.cases[i].title}</p>
            <p className="mb-4 mt-1 text-sm leading-relaxed text-muted-strong">{c.cases[i].note}</p>
            <EvidencePanel trial={trial} alarm={i < 2} fr={fr} label={`${c.cases[i].title}. ${c.cases[i].note}`} />
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ── One measure per row ────────────────────────────────────────────────────

/** A share out of 100 per row, with the zeros said as loudly as the rest. */
export function ShareBars({
  rows,
  format,
  max = 100,
}: {
  rows: { label: string; note?: string; value: number }[];
  format: (n: number) => string;
  /** The value that fills the bar. */
  max?: number;
}) {
  return (
    <ul className={`${FRAME} divide-y divide-border/60 px-6 py-2 md:px-8`}>
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[1fr_4rem] items-center gap-x-6 gap-y-2 py-4 sm:grid-cols-[15rem_1fr_4rem]">
          <p className="col-span-2 text-[15px] font-semibold text-text sm:col-span-1">
            {r.label}
            {r.note && <span className="block text-[13px] font-normal text-muted">{r.note}</span>}
          </p>
          <div aria-hidden className="h-2.5 rounded-full bg-bg-elev">
            <div className="h-full rounded-full bg-primary" style={{ width: `${(100 * r.value) / max}%` }} />
          </div>
          <p className="text-right font-mono text-sm tabular-nums text-text">{format(r.value)}</p>
        </li>
      ))}
    </ul>
  );
}

// ── A small matrix ─────────────────────────────────────────────────────────

const TH = "px-2 py-2 text-[13px] font-semibold leading-snug text-muted-strong";

const PROBES = {
  fr: {
    corner: "Changement simulé",
    heads: ["Sonde du corps", "Sonde des extrêmes", "Sonde de structure"],
    rows: ["Les valeurs habituelles bougent", "Des valeurs extrêmes apparaissent", "Les variables ne bougent plus ensemble"],
    caption:
      "Environnement CliffWalking, changement maximal, 50 essais par ligne\u00a0: la sonde qui a déclenché l'alarme. Cadre en pointillé\u00a0: la sonde attendue.",
  },
  en: {
    corner: "Simulated change",
    heads: ["Body probe", "Tail probe", "Structure probe"],
    rows: ["The usual values move", "Extreme values appear", "Variables stop moving together"],
    caption:
      "CliffWalking environment, largest change, 50 runs per row: the probe that raised the alarm. Dashed frame: the probe we expected.",
  },
};

/** Which probe fired, per row; the expected one is on the diagonal. */
const FIRED = [0, 2, 0];

export function ProbeMatrix({ fr }: { fr: boolean }) {
  const c = PROBES[fr ? "fr" : "en"];
  const full = fr ? "100\u00a0%" : "100%";
  return (
    <figure className="m-0">
      <div className={`${FRAME} overflow-x-auto px-4 py-5 md:px-8 md:py-7`}>
        <table className="w-full min-w-[520px] table-fixed border-separate border-spacing-1.5 text-center">
          <thead>
            <tr>
              <th scope="col" className={`${TH} w-[34%] text-left`}>
                {c.corner}
              </th>
              {c.heads.map((h) => (
                <th key={h} scope="col" className={TH}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, i) => (
              <tr key={r}>
                <th scope="row" className="px-2 py-3 text-left text-[15px] font-semibold leading-snug text-text">
                  {r}
                </th>
                {c.heads.map((h, j) => (
                  <td
                    key={h}
                    className={`h-16 rounded-lg border-2 font-mono text-sm ${i === j ? "border-dashed border-muted" : "border-transparent"} ${
                      FIRED[i] === j ? "bg-primary font-semibold text-primary-fg" : "bg-bg-elev text-muted"
                    }`}
                  >
                    {FIRED[i] === j ? full : "0"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ── Distance between ocean basins ──────────────────────────────────────────

const BASINS: { code: string; name: L }[] = [
  { code: "WP", name: { fr: "Pacifique Ouest", en: "Western Pacific" } },
  { code: "SP", name: { fr: "Pacifique Sud", en: "South Pacific" } },
  { code: "SI", name: { fr: "Indien Sud", en: "South Indian" } },
  { code: "NA", name: { fr: "Atlantique Nord", en: "North Atlantic" } },
  { code: "NI", name: { fr: "Indien Nord", en: "North Indian" } },
  { code: "EP", name: { fr: "Pacifique Est", en: "Eastern Pacific" } },
];

const DISTANCE: Record<string, number> = {
  "SP-WP": 0.355,
  "SI-WP": 0.514,
  "SI-SP": 0.411,
  "NA-WP": 0.686,
  "NA-SP": 0.579,
  "NA-SI": 0.645,
  "NI-WP": 0.594,
  "NI-SP": 0.605,
  "NI-SI": 0.684,
  "NI-NA": 1.078,
  "EP-WP": 1.186,
  "EP-SP": 0.961,
  "EP-SI": 0.896,
  "EP-NA": 0.845,
  "EP-NI": 1.215,
};

/** Lower triangle of the basin-to-basin distances: the closer, the stronger. */
export function BasinMatrix({ fr }: { fr: boolean }) {
  const rows = BASINS.slice(1);
  const cols = BASINS.slice(0, -1);
  const name = (b: (typeof BASINS)[number]) => (fr ? b.name.fr : b.name.en);
  return (
    <figure className="m-0">
      <div className={`${FRAME} overflow-x-auto px-4 py-5 md:px-8 md:py-7`}>
        <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-1 text-center">
          <thead>
            <tr>
              <td className="w-[22%]" />
              {cols.map((b) => (
                <th key={b.code} scope="col" className={TH}>
                  {name(b)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.code}>
                <th scope="row" className="px-2 text-left text-[15px] font-semibold text-text">
                  {name(r)}
                </th>
                {cols.map((col, j) => {
                  if (j > i) return <td key={col.code} />;
                  const d = DISTANCE[`${r.code}-${col.code}`];
                  const best = d === 0.355;
                  // Half-up by hand: toFixed would print 0.355 as 0.35.
                  const shown = (Math.round(d * 1000 / 10) / 100).toFixed(2);
                  // Closest pair at full strength; the others fade with distance.
                  const strength = 0.06 + 0.34 * (1 - (d - 0.355) / 0.86);
                  return (
                    <td
                      key={col.code}
                      className={`h-14 rounded-lg font-mono text-sm tabular-nums ${best ? "bg-primary font-semibold text-primary-fg" : "text-text"}`}
                      style={best ? undefined : { backgroundColor: `rgb(var(--c-primary) / ${strength.toFixed(2)})` }}
                    >
                      {fr ? shown.replace(".", ",") : shown}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Distance de Wasserstein moyenne sur le vent, la direction, l'intensité, la température de la mer et le cisaillement. Plus elle est faible, plus les cyclones des deux bassins se ressemblent."
          : "Average Wasserstein distance over wind, direction, intensity, sea temperature and shear. The lower it is, the more alike the cyclones of the two basins."}
      </figcaption>
    </figure>
  );
}

// ── A map read as a sum of waves ───────────────────────────────────────────

const WAVE_X = Array.from({ length: 181 }, (_, i) => i / 180);
const broad = (t: number) => 0.95 * Math.sin(2 * Math.PI * t - 0.6) + 0.5 * Math.sin(2 * Math.PI * 2 * t + 0.9);
const fine = (t: number) => 0.2 * Math.sin(2 * Math.PI * 17 * t) + 0.13 * Math.sin(2 * Math.PI * 27 * t + 1.1);

const WAVES = {
  fr: {
    panels: [
      { title: "La carte", note: "Une mesure, le vent par exemple, relevée d'un bord à l'autre de la carte." },
      { title: "Ses ondes larges", note: "Les grandes formes. C'est sur elles que le FNO apprend." },
      { title: "Ses ondes fines", note: "Les petits détails. À cette étape, le FNO les laisse de côté." },
    ],
    caption: "Schéma dessiné pour l'explication. En additionnant les deux dernières courbes, on retrouve exactement la première.",
  },
  en: {
    panels: [
      { title: "The map", note: "One measurement, the wind for example, read from one edge of the map to the other." },
      { title: "Its broad waves", note: "The large shapes. These are what the FNO learns from." },
      { title: "Its fine waves", note: "The small details. At this stage, the FNO leaves them out." },
    ],
    caption: "Drawn for the explanation. Adding up the last two curves gives back exactly the first one.",
  },
};

/** How a Fourier layer sees a field: broad waves kept, fine ones dropped. */
export function WaveFigure({ fr }: { fr: boolean }) {
  const c = WAVES[fr ? "fr" : "en"];
  const curves = [(t: number) => broad(t) + fine(t), broad, fine];
  const tone = ["text-muted-strong", "text-primary", "text-muted"];
  const sign = ["", "=", "+"];
  const path = (f: (t: number) => number) =>
    WAVE_X.map((t, i) => `${i ? "L" : "M"}${(6 + t * 288).toFixed(1)} ${(60 - f(t) * 29).toFixed(1)}`).join("");
  return (
    <figure className="m-0">
      <ul className="grid gap-3 md:gap-4 lg:grid-cols-3">
        {c.panels.map((p, i) => (
          <li key={p.title} className={`${FRAME} px-5 py-6`}>
            <p className="text-[17px] font-semibold text-text">
              {sign[i] && (
                <span aria-hidden className="mr-2 font-mono text-muted">
                  {sign[i]}
                </span>
              )}
              {p.title}
            </p>
            <svg viewBox="0 0 300 120" aria-hidden className={`my-4 block h-auto w-full ${tone[i]}`}>
              <line x1={6} x2={294} y1={60} y2={60} stroke="rgb(var(--c-border))" />
              <path d={path(curves[i])} fill="none" stroke="currentColor" strokeWidth={i === 1 ? 3 : 2} strokeLinejoin="round" />
            </svg>
            <p className="text-sm leading-relaxed text-muted-strong">{p.note}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ── Learning by heart ──────────────────────────────────────────────────────

/** Loss of the first FNO run, at the passes printed in its training log. */
const PASSES = [1, 2, 3, 5, 10, 15];
const SEEN = [1.754, 1.394, 1.1684, 0.9778, 0.6557, 0.4746];
const UNSEEN = [1.6898, 1.5276, 1.3452, 1.3597, 1.8323, 2.252];

const LEARNING = {
  fr: {
    seen: "erreur sur les tempêtes apprises",
    unseen: "erreur sur des tempêtes jamais vues",
    best: "version gardée",
    axis: "passages sur les données",
    label: "Après le troisième passage, l'erreur baisse encore sur les tempêtes apprises et remonte sur les autres.",
    caption:
      "Mon premier entraînement du FNO, aux passages notés dans son journal. Au quinzième, 81\u00a0% des directions sont justes sur les tempêtes apprises, 57\u00a0% sur les autres.",
  },
  en: {
    seen: "error on the storms it learned from",
    unseen: "error on storms it never saw",
    best: "version kept",
    axis: "passes over the data",
    label: "After the third pass, the error keeps falling on the learned storms and rises on the others.",
    caption:
      "My first FNO training run, at the passes written in its log. At the fifteenth, 81% of directions are right on the learned storms, 57% on the others.",
  },
};

/** The two curves, drawn for a given width so that the labels stay legible. */
function LearningPlot({ fr, width, height, className }: { fr: boolean; width: number; height: number; className: string }) {
  const c = LEARNING[fr ? "fr" : "en"];
  const left = 26;
  const right = width - 36;
  const bottom = height - 46;
  const x = (p: number) => left + ((p - 1) / 14) * (right - left);
  const y = (v: number) => bottom - (v / 2.5) * (bottom - 12);
  const path = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${x(PASSES[i]).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const number = (v: number) => (fr ? v.toFixed(1).replace(".", ",") : v.toFixed(1));
  const text = { fontSize: 12, fill: "rgb(var(--c-muted))" };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="img" aria-label={c.label}>
      {[0, 1, 2].map((v) => (
        <g key={v}>
          <line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="rgb(var(--c-border))" />
          <text x={left - 10} y={y(v) + 4} textAnchor="end" {...text}>
            {v}
          </text>
        </g>
      ))}
      <line x1={x(3)} x2={x(3)} y1={12} y2={bottom} stroke="rgb(var(--c-muted))" strokeDasharray="2 4" />
      <text x={x(3) + 8} y={22} fontSize={12} fontWeight={600} fill="rgb(var(--c-text))">
        {c.best}
      </text>
      <path d={path(SEEN)} fill="none" stroke="rgb(var(--c-muted-strong))" strokeWidth={2} strokeDasharray="6 4" />
      <path d={path(UNSEEN)} fill="none" stroke="rgb(var(--c-primary))" strokeWidth={3} strokeLinejoin="round" />
      {PASSES.map((p, i) => (
        <g key={p}>
          <circle cx={x(p)} cy={y(SEEN[i])} r={3.5} fill="rgb(var(--c-muted-strong))" />
          <circle cx={x(p)} cy={y(UNSEEN[i])} r={4.5} fill="rgb(var(--c-primary))" stroke="rgb(var(--c-panel))" strokeWidth={2} />
          <text x={x(p)} y={bottom + 18} textAnchor="middle" {...text}>
            {p}
          </text>
        </g>
      ))}
      {[SEEN[5], UNSEEN[5]].map((v) => (
        <text key={v} x={right + 10} y={y(v) + 4} fontSize={13} fontWeight={600} fill="rgb(var(--c-text))">
          {number(v)}
        </text>
      ))}
      <text x={(left + right) / 2} y={height - 6} textAnchor="middle" {...text}>
        {c.axis}
      </text>
    </svg>
  );
}

/** Training error against error on unseen storms: where learning turns into memorising. */
export function LearningCurve({ fr }: { fr: boolean }) {
  const c = LEARNING[fr ? "fr" : "en"];
  return (
    <figure className="m-0">
      <div className={`${FRAME} px-5 py-6 md:px-8 md:py-7`}>
        <ul className="mb-5 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-strong">
          <Key swatch="h-0 w-6 border-t-[3px] border-primary">{c.unseen}</Key>
          <Key swatch="h-0 w-6 border-t-2 border-dashed border-muted-strong">{c.seen}</Key>
        </ul>
        <LearningPlot fr={fr} width={310} height={250} className="block h-auto w-full sm:hidden" />
        <LearningPlot fr={fr} width={1000} height={330} className="hidden h-auto w-full sm:block" />
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}
