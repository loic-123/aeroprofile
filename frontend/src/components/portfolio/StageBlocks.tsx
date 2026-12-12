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

export interface DeltaRow {
  label: string;
  /** What kind of model it is, under its name. */
  note?: string;
  /** The change, in points: negative when the method hurts. */
  delta: number;
}

/**
 * A change per item, all on the same scale. With gains and losses, the bars
 * sit around a zero line: to the right for a gain, to the left for a loss.
 * With gains only, they take the whole width.
 */
export function DeltaBars({ rows, format }: { rows: DeltaRow[]; format: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => Math.abs(r.delta)));
  const twoSided = rows.some((r) => r.delta < 0);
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
            {twoSided ? (
              <div aria-hidden className="grid grid-cols-2">
                <div className="flex justify-end border-r border-border-strong pr-px">
                  {r.delta < 0 && <div className={`h-2.5 rounded-l-full ${tone}`} style={{ width }} />}
                </div>
                <div className="flex pl-px">
                  {r.delta > 0 && <div className={`h-2.5 rounded-r-full ${tone}`} style={{ width }} />}
                </div>
              </div>
            ) : (
              <div aria-hidden className="h-2.5 overflow-hidden rounded-full bg-bg-elev">
                <div className={`h-full rounded-full ${tone}`} style={{ width }} />
              </div>
            )}
            <p className={`font-mono text-sm tabular-nums sm:text-right ${r.delta > 0 ? "text-primary" : "text-muted-strong"}`}>
              {format(r.delta)}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
