import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { isPlainLeftClick } from "./lang";
import { navigate } from "./routes";

/**
 * Building blocks of a project page. A page says each thing once, as a
 * claim, one line and a visual: these are the visuals that replace prose
 * (key figures, tiles, a line of steps, cards of points). Diagrams drawn
 * with boxes and arrows use the primitives of McpDiagrams.
 */

export type Tone = "primary" | "accent" | "muted";

const CHIP: Record<Tone, string> = {
  primary: "border-primary/40 text-primary",
  accent: "border-accent-border text-accent",
  muted: "border-border-strong text-muted-strong",
};

const TEXT: Record<Tone, string> = {
  primary: "text-primary",
  accent: "text-accent",
  muted: "text-muted-strong",
};

const NODE: Record<Tone, string> = {
  primary: "border-primary/50 text-primary",
  accent: "border-accent-border text-accent",
  muted: "border-border-strong text-text",
};

// ── Key figures ────────────────────────────────────────────────────────────

export interface ProjectStat {
  /** Short: a number, or two or three words at most. */
  value: string;
  label: string;
}

const STAT_COLS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

/** Two to four key figures, in one band. */
export function StatBand({ stats }: { stats: ProjectStat[] }) {
  return (
    <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border ${STAT_COLS[stats.length] ?? "lg:grid-cols-4"}`}>
      {stats.map((s) => (
        // On two columns an odd count leaves the last figure alone: it takes the row.
        <div
          key={s.label}
          className="flex flex-col-reverse justify-end bg-panel px-6 py-6 md:px-7 md:py-7 [&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1"
        >
          <dt className="mt-2 text-sm leading-snug text-muted-strong">{s.label}</dt>
          <dd className="font-display text-4xl tracking-tight text-text md:text-5xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// ── Tiles ──────────────────────────────────────────────────────────────────

export interface Tile {
  icon: LucideIcon;
  title: string;
  /** The title is a figure ("78 %"): set it large. */
  big?: boolean;
  /** One or two short sentences. */
  text: string;
  /** Small label under the text: a status, a rule, a source. */
  chip?: string;
  chipTone?: Tone;
  chipIcon?: LucideIcon;
}

const TILE_COLS: Record<2 | 3 | 4, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 xl:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

/** What a product does, or what a problem is made of, one tile per idea. */
export function TileGrid({ tiles, columns = 3 }: { tiles: Tile[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid gap-3 md:gap-4 ${TILE_COLS[columns]}`}>
      {tiles.map(({ icon: Icon, title, big, text, chip, chipTone = "primary", chipIcon: ChipIcon }) => (
        <li key={title} className="flex flex-col rounded-2xl border border-border bg-panel px-6 py-6 shadow-e1">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon size={19} aria-hidden />
          </span>
          <p
            className={`mt-4 text-text ${big ? "font-display text-4xl tracking-tight md:text-5xl" : "text-[17px] font-semibold leading-snug"}`}
          >
            {title}
          </p>
          <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-strong">{text}</p>
          {chip && (
            <p
              className={`mt-4 inline-flex items-center gap-1.5 self-start rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${CHIP[chipTone]}`}
            >
              {ChipIcon && <ChipIcon size={11} aria-hidden />}
              {chip}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

// ── A line of steps ────────────────────────────────────────────────────────

export interface StepItem {
  icon: LucideIcon;
  title: string;
  /** One short sentence. */
  text: string;
  /** Who or what carries the step, after its number. */
  label?: string;
  tone?: Tone;
}

const STEP_COLS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Two to five steps on a line, numbered, linked from one to the next; a
 * column on a phone. Put it in a <Sheet>, alone or above a diagram.
 */
export function StepLine({ steps }: { steps: StepItem[] }) {
  return (
    <ol className={`grid gap-y-7 ${STEP_COLS[steps.length] ?? "lg:grid-cols-4"}`}>
      {steps.map(({ icon: Icon, title, text, label, tone = "primary" }, i) => (
        <li key={title} className="flex gap-4 lg:block">
          <div className="flex items-center">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border bg-panel shadow-e1 ${NODE[tone]}`}>
              <Icon size={20} aria-hidden />
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="mx-3 hidden h-[1.5px] flex-1 bg-gradient-to-r from-primary/70 to-primary/20 lg:block" />
            )}
          </div>
          <div className="lg:mt-5 lg:pr-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              0{i + 1}
              {label && (
                <>
                  {" · "}
                  <span className={TEXT[tone]}>{label}</span>
                </>
              )}
            </p>
            <p className="mt-1.5 text-lg font-semibold leading-snug text-text">{title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-strong">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// ── Cards of points ────────────────────────────────────────────────────────

export interface PointCard {
  icon: LucideIcon;
  title: string;
  /** Two or three points, one line each. */
  points: string[];
}

/** Technical choices, each as a title and a few one-line points. */
export function PointCards({ cards }: { cards: PointCard[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
      {cards.map(({ icon: Icon, title, points }, i) => (
        // With an odd count, the last card takes the whole row.
        <li
          key={title}
          className={`bg-panel px-6 py-6 md:px-8 md:py-8 ${cards.length % 2 === 1 && i === cards.length - 1 ? "md:col-span-2" : ""}`}
        >
          <p className="flex items-start gap-3 text-lg font-semibold leading-snug text-text">
            <Icon size={19} aria-hidden className="mt-1 shrink-0 text-primary" />
            {title}
          </p>
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted-strong">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-current opacity-50" />
                {p}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// ── Frames and notes ───────────────────────────────────────────────────────

/** The quiet dotted sheet a diagram sits on, with an optional caption. */
export function Sheet({ caption, children }: { caption?: string; children: ReactNode }) {
  const sheet = (
    <div className="rounded-2xl border border-border bg-bg-elev px-5 py-8 [background-image:radial-gradient(rgb(var(--c-border-strong)/0.5)_1px,transparent_1px)] [background-size:18px_18px] sm:px-8 md:px-10 md:py-11">
      {children}
    </div>
  );
  if (!caption) return sheet;
  return (
    <figure className="m-0">
      {sheet}
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

/** One line under a visual: an exception, a limit, a precision. */
export function FigureNote({ icon: Icon, tone = "accent", children }: { icon: LucideIcon; tone?: Tone; children: ReactNode }) {
  return (
    <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-muted-strong">
      <Icon size={15} aria-hidden className={`mt-0.5 shrink-0 ${TEXT[tone]}`} />
      <span>{children}</span>
    </p>
  );
}

// ── Link to a sub-page ─────────────────────────────────────────────────────

interface SubPageLinkProps {
  href: string;
  icon: LucideIcon;
  /** What the sub-page is to this one: "the fifth connector in detail". */
  eyebrow: string;
  title: string;
  /** One sentence. */
  text: string;
}

/** A part of the project that has a page of its own. */
export function SubPageLink({ href, icon: Icon, eyebrow, title, text }: SubPageLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        navigate(href);
      }}
      className="group flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary/[0.06] px-5 py-5 transition-colors duration-base hover:border-primary-border hover:bg-primary/10 md:gap-6 md:px-8 md:py-6"
    >
      <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary sm:grid">
        <Icon size={22} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-primary">{eyebrow}</span>
        <span className="mt-1.5 block font-display text-2xl leading-tight tracking-tight text-text md:text-3xl">{title}</span>
        <span className="mt-1.5 block max-w-[75ch] text-sm leading-relaxed text-muted-strong md:text-[15px]">{text}</span>
      </span>
      <ArrowRight
        size={22}
        aria-hidden
        className="shrink-0 text-muted transition-all duration-base group-hover:translate-x-0.5 group-hover:text-primary"
      />
    </a>
  );
}
