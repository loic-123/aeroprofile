import { Layers } from "lucide-react";

export interface StackGroup {
  /** What this part of the stack was for: "Modèles", "Données"… */
  label: string;
  items: string[];
}

/**
 * The tech stack of an internship, grouped by what each tool was for. Sits
 * in the header of the page, where a project shows a capture: an internship
 * has nothing of the company's that can be shown.
 */
export function StackCard({ title, groups }: { title: string; groups: StackGroup[] }) {
  return (
    <div className="rounded-2xl border border-border bg-panel px-6 py-6 shadow-e2 md:px-8 md:py-8">
      <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
        <Layers size={15} aria-hidden />
        {title}
      </p>
      <dl className="mt-5 divide-y divide-border/60">
        {groups.map((g) => (
          <div key={g.label} className="grid gap-x-6 gap-y-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_1fr]">
            <dt className="pt-1 text-sm text-muted">{g.label}</dt>
            <dd className="m-0">
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border/60 bg-bg-elev px-2.5 py-1 font-mono text-xs text-muted-strong"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export interface GainRow {
  /** The condition: "1 000 images annotées". */
  label: string;
  /** Score without the method, then with it, in percent. */
  base: number;
  value: number;
  /** The gain as written: "+6,4 pts". */
  gain: string;
  /** The row the section is about. */
  strong?: boolean;
}

/**
 * Before and after, one row per condition: two bars on the same 0-100 scale
 * and the gain at the end of the row.
 */
export function GainRows({ rows, baseLabel, valueLabel, format }: {
  rows: GainRow[];
  baseLabel: string;
  valueLabel: string;
  format: (n: number) => string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-panel px-6 py-6 shadow-e1 md:px-8 md:py-8">
      <p className="mb-6 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-2 w-4 rounded-sm bg-border-strong" />
          {baseLabel}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-2 w-4 rounded-sm bg-primary" />
          {valueLabel}
        </span>
      </p>
      <ul className="space-y-6">
        {rows.map((r) => (
          <li key={r.label} className="grid items-center gap-x-6 gap-y-2 md:grid-cols-[13rem_1fr_6.5rem]">
            <p className={`text-[15px] ${r.strong ? "font-semibold text-text" : "text-muted-strong"}`}>{r.label}</p>
            <div className="space-y-1.5">
              {[
                { n: r.base, bar: "bg-border-strong", text: "text-muted" },
                { n: r.value, bar: "bg-primary", text: "text-text" },
              ].map(({ n, bar, text }, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-bg-elev">
                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${n}%` }} />
                  </div>
                  <span className={`w-16 shrink-0 text-right font-mono text-xs tabular-nums ${text}`}>{format(n)}</span>
                </div>
              ))}
            </div>
            <p className={`font-display text-2xl tracking-tight md:text-right ${r.strong ? "text-primary" : "text-text"}`}>
              {r.gain}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface DeltaRow {
  label: string;
  /** What kind of model it is, under its name. */
  note?: string;
  /** The change, in points: negative when the method hurts. */
  delta: number;
}

/**
 * A change per item around a zero line: bars to the right for a gain, to the
 * left for a loss, all on the same scale.
 */
export function DeltaBars({ rows, format }: { rows: DeltaRow[]; format: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => Math.abs(r.delta)));
  return (
    <ul className="divide-y divide-border/60 rounded-2xl border border-border bg-panel px-6 py-2 shadow-e1 md:px-8">
      {rows.map((r) => {
        const width = `${(Math.abs(r.delta) / max) * 100}%`;
        const tone = r.delta > 0 ? "bg-primary" : "bg-border-strong";
        return (
          <li key={r.label} className="grid items-center gap-x-6 gap-y-2 py-4 sm:grid-cols-[13rem_1fr_4.5rem]">
            <p className="text-[15px] font-semibold text-text">
              {r.label}
              {r.note && <span className="block text-[13px] font-normal text-muted">{r.note}</span>}
            </p>
            <div aria-hidden className="grid grid-cols-2">
              <div className="flex justify-end border-r border-border-strong pr-px">
                {r.delta < 0 && <div className={`h-2.5 rounded-l-full ${tone}`} style={{ width }} />}
              </div>
              <div className="flex pl-px">
                {r.delta > 0 && <div className={`h-2.5 rounded-r-full ${tone}`} style={{ width }} />}
              </div>
            </div>
            <p className={`font-mono text-sm tabular-nums sm:text-right ${r.delta > 0 ? "text-primary" : "text-muted-strong"}`}>
              {format(r.delta)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
