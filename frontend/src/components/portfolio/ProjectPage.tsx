import { ArrowLeft, ArrowUpRight, Github, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { FadeIn } from "../ui/FadeIn";
import { isPlainLeftClick, useLang } from "./lang";
import { WRAP } from "./layout";
import { pagePath } from "./routes";
import { PointCards, StatBand, type PointCard, type ProjectStat } from "./ProjectBlocks";

export interface ProjectSection {
  title: string;
  /** The section in one or two sentences, set beside its title. A section
   *  with a lead is laid out as a claim, a line and a visual: no paragraphs. */
  lead?: ReactNode;
  /** Prose, for the rare section that needs it: the title sits in a left
   *  rail and the paragraphs beside it. */
  body?: ReactNode;
  /** The visual of the section (diagram, tiles, table), on the full width. */
  figure?: ReactNode;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** The fact that says where the project stands: "État", "Status". */
const STATUS_LABEL = /^(état|statut|status)$/i;

interface Props {
  eyebrow: string;
  title: string;
  tagline: string;
  /** Public URL of the product. Empty/undefined → no primary button. */
  appUrl?: string;
  appCtaLabel?: string;
  /** Said in the header's line of facts when the product is not public. */
  accessNote?: string;
  /** Public repo URL. Empty/undefined → no GitHub button (private repo). */
  repoUrl?: string;
  tags: string[];
  /** Key facts, listed in the header: role, period, context, and the
   *  status ("État" / "Status") last. */
  facts?: ProjectFact[];
  /** Two to four key figures, in a band under the header. */
  stats?: ProjectStat[];
  /** Product screenshots. Landscape shots stack; portrait (phone) shots sit in a row. */
  shots?: ProjectShot[];
  shotsHeading?: string;
  /** Plain-language sections (problem, what it does, impact). */
  overview: ProjectSection[];
  /** "Under the hood": technical sections, each with its visual. */
  technical?: ProjectSection[];
  technicalHeading: string;
  /** One line beside the "under the hood" heading. */
  technicalLead?: string;
  /** Technical choices that need no visual, as cards of one-line points. */
  hood?: PointCard[];
  backLabel: string;
  /** Where "back" leads: the list of projects, or the parent project for a sub-page. */
  backHref?: string;
  onBack: () => void;
  /** Illustration for the header of a project with nothing publishable to
   *  show: the same 1264 x 790 file as its card. Wins over `visual`. */
  cover?: string;
  /** Fallback visual for the header, used only when there is no screenshot. */
  visual?: ReactNode;
  /** Free-form content for the right-hand column of the header (a mock-up,
   *  a diagram), for products with no publishable screenshot. Wins over `visual`. */
  aside?: ReactNode;
  /** Replaces the whole header (title, tagline, buttons, lead image) with a
   *  layout of the project's own. It must render the page's <h1 tabIndex={-1}>:
   *  the router moves focus there. The tags are still listed under it. */
  hero?: ReactNode;
}

/**
 * A dedicated project page (loicbouxirot.com/projets/xxx). Two reading levels:
 * a plain-language overview for any visitor, then an "under the hood" block for
 * technical readers. Built for a LinkedIn-grade first impression.
 *
 * Little prose: a section states a claim, says it in one line and shows it
 * (tiles, a diagram, a table, a capture). The blocks are in ProjectBlocks.
 */
export function ProjectPage({
  eyebrow,
  title,
  tagline,
  appUrl,
  appCtaLabel,
  accessNote,
  repoUrl,
  tags,
  facts,
  stats,
  shots,
  shotsHeading,
  overview,
  technical = [],
  technicalHeading,
  technicalLead,
  hood,
  backLabel,
  backHref = pagePath("projects"),
  onBack,
  cover,
  visual,
  aside,
  hero,
}: Props) {
  const { fr } = useLang();
  // French sets a space before the colon, English does not.
  const colon = fr ? "\u00a0: " : ": ";
  // "Back" is navigation, so it is a real link (to the list of projects, or
  // to the parent project); plain clicks are routed client-side, modified clicks
  // keep the browser behaviour.
  const backLink = (size: number, className: string) => (
    <a
      href={backHref}
      onClick={(e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        onBack();
      }}
      className={className}
    >
      <ArrowLeft size={size} aria-hidden />
      {backLabel}
    </a>
  );

  const primaryButton = appUrl ? (
    <a
      href={appUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-fg text-sm font-medium transition-colors duration-base hover:bg-primary-hover"
    >
      {appCtaLabel}
      <ArrowUpRight size={15} aria-hidden />
    </a>
  ) : null;

  const tagList = (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="px-2.5 py-1 rounded text-xs font-mono text-muted bg-bg-elev border border-border/60">
          {tag}
        </li>
      ))}
    </ul>
  );

  // The facts are a quiet line of the header: the status, when there is
  // one, is marked as live, and a product that is not public says so there.
  const factLine = (facts?.length || (accessNote && !appUrl)) && (
    <ul className="mb-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-strong">
      {facts?.map((f) => (
        <li key={f.label} className="flex items-center gap-2">
          <span
            aria-hidden
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_LABEL.test(f.label) ? "bg-primary" : "bg-border-strong"}`}
          />
          <span className="sr-only">
            {f.label}
            {colon}
          </span>
          {f.value}
        </li>
      ))}
      {accessNote && !appUrl && (
        <li className="flex items-center gap-2 text-muted">
          <Lock size={13} aria-hidden className="shrink-0" />
          {accessNote}
        </li>
      )}
    </ul>
  );

  const portrait = shots?.length ? shots[0].height > shots[0].width : false;
  // A landscape screenshot leads the page, beside the title; any further
  // shots (or a row of phone captures) follow below the facts. The line
  // drawing is only a fallback for products with nothing publishable to show.
  const lead = shots?.length && !portrait ? shots[0] : undefined;
  const gallery = lead ? shots!.slice(1) : (shots ?? []);

  // Editorial two-column sections: the heading sits in a left rail and the
  // text in a column capped at a comfortable measure, so the page uses the
  // screen width without stretching lines of prose across it. A figure, when
  // there is one, takes the whole width under both.
  const number = (n: number) => <p className="mb-3 font-mono text-xs text-primary">{String(n).padStart(2, "0")}</p>;
  const claimTitle = "text-balance font-display text-3xl leading-[1.1] tracking-tight text-text md:text-4xl";
  // No measure: the text runs the full width, like the Parcours introduction.
  const claimLead = "mt-4 text-pretty text-base leading-relaxed text-muted-strong md:text-lg";

  // A section as a claim: its number, its title and one line under it, all
  // on the same left edge, then the visual on the full width.
  const claim = (s: ProjectSection, n: number) => (
    <section key={s.title} className="border-t border-border/60 py-12 md:py-16">
      <div className={s.figure ? "mb-8 md:mb-10" : ""}>
        {number(n)}
        <h2 className={claimTitle}>{s.title}</h2>
        <div className={claimLead}>{s.lead}</div>
      </div>
      {s.figure}
    </section>
  );

  // "Under the hood" in the same manner: one heading and one line for the
  // block, then each technical point with its visual, then the cards.
  const claimed = Boolean(hood?.length) || technical.some((s) => s.lead);
  const hoodBlock = (
    <section className="border-t border-border/60 py-12 md:py-16">
      <div>
        {number(overview.length + 1)}
        <h2 className={claimTitle}>{technicalHeading}</h2>
        {technicalLead && <p className={claimLead}>{technicalLead}</p>}
      </div>
      {technical.map((s) => (
        <div key={s.title} className="mt-10 md:mt-12">
          <h3 className="text-balance text-xl font-semibold leading-snug tracking-tight text-text md:text-2xl">{s.title}</h3>
          {s.lead && (
            <div className="mt-2 text-pretty text-base leading-relaxed text-muted-strong md:text-[17px]">{s.lead}</div>
          )}
          {s.body && (
            <div className="mt-3 space-y-4 text-pretty text-base leading-relaxed text-muted-strong md:text-[17px]">
              {s.body}
            </div>
          )}
          {s.figure && <div className="mt-5 md:mt-6">{s.figure}</div>}
        </div>
      ))}
      {hood && hood.length > 0 && (
        <div className="mt-10 md:mt-12">
          <PointCards cards={hood} />
        </div>
      )}
    </section>
  );

  const section = (s: ProjectSection, Heading: "h2" | "h3") => (
    <section key={s.title} className="grid gap-x-12 gap-y-3 border-t border-border/60 py-10 md:py-12 lg:grid-cols-12">
      <Heading className="lg:col-span-4 font-display text-2xl md:text-3xl leading-tight text-text tracking-tight text-balance">
        {s.title}
      </Heading>
      <div className="lg:col-span-8 max-w-[70ch] text-base md:text-[17px] text-muted-strong leading-relaxed space-y-4 text-pretty">
        {s.body}
      </div>
      {s.figure && <div className="mt-5 md:mt-8 lg:col-span-12">{s.figure}</div>}
    </section>
  );

  return (
    <article className={`${WRAP} py-10 md:py-14`}>
      {backLink(13, "inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors mb-10")}

      <FadeIn>
        {hero ? (
          <div className="mb-12 md:mb-16">
            {hero}
            <div className="mt-6">
              {factLine}
              {tagList}
            </div>
          </div>
        ) : (
        <header className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12 mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">{eyebrow}</p>
            <h1
              tabIndex={-1}
              className="font-display text-5xl md:text-6xl xl:text-7xl leading-[1.04] text-text tracking-tight mb-6 text-balance focus-visible:outline-none"
            >
              {title}
            </h1>
            <p className="text-lg md:text-xl text-muted-strong leading-relaxed mb-8 max-w-[62ch] text-pretty">
              {tagline}
            </p>
            {(primaryButton || repoUrl) && (
              <div className="flex flex-wrap items-center gap-3 mb-8">
                {primaryButton}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-panel text-sm text-text transition-colors hover:border-primary-border hover:bg-panel-2"
                  >
                    <Github size={14} aria-hidden />
                    GitHub
                  </a>
                )}
              </div>
            )}
            {factLine}
            {tagList}
          </div>
          {aside ? (
            <div className="lg:col-span-5">{aside}</div>
          ) : lead ? (
            <figure className="m-0 lg:col-span-5">
              <img
                src={lead.src}
                alt={lead.alt}
                width={lead.width}
                height={lead.height}
                decoding="async"
                className="w-full h-auto rounded-2xl border border-border-strong shadow-e3"
              />
              {lead.caption && (
                <figcaption className="mt-3 text-[13px] text-muted leading-relaxed">{lead.caption}</figcaption>
              )}
            </figure>
          ) : cover ? (
            <div className="lg:col-span-5">
              {/* Decorative: an illustration, not the product. */}
              <img
                src={cover}
                alt=""
                width={1264}
                height={790}
                decoding="async"
                className="w-full h-auto rounded-2xl border border-border-strong shadow-e3"
              />
            </div>
          ) : (
            !shots?.length &&
            visual && (
              <div className="relative lg:col-span-5 h-36 md:h-48 lg:h-64 rounded-2xl overflow-hidden border border-border/60 bg-bg-elev">
                {visual}
              </div>
            )
          )}
        </header>
        )}

        {stats && stats.length > 0 && (
          <div className={gallery.length > 0 ? "mb-10 md:mb-12" : "mb-4 md:mb-6"}>
            <StatBand stats={stats} />
          </div>
        )}
      </FadeIn>

      {gallery.length > 0 && (
        <FadeIn delay={60}>
          <section aria-label={shotsHeading} className="mb-12 md:mb-16">
            <div
              className={
                portrait
                  ? "mx-auto grid max-w-[1180px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
                  : "mx-auto max-w-[1264px] space-y-6"
              }
            >
              {gallery.map((s) => (
                <figure key={s.src} className="m-0">
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded-2xl border border-border-strong shadow-e3"
                  />
                  {s.caption && (
                    <figcaption className="mt-3 text-[13px] text-muted leading-relaxed">{s.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      <FadeIn delay={80}>
        <div>{overview.map((s, i) => (s.lead ? claim(s, i + 1) : section(s, "h2")))}</div>
      </FadeIn>

      <FadeIn delay={140}>
        {claimed ? (
          hoodBlock
        ) : (
          technical.length > 0 && (
            <div className="mt-10 md:mt-16">
              <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-6">{technicalHeading}</h2>
              <div>{technical.map((s) => section(s, "h3"))}</div>
            </div>
          )
        )}
      </FadeIn>

      <FadeIn delay={200}>
        <div className="pt-10 border-t border-border/60 flex flex-wrap items-center gap-5">
          {primaryButton}
          {backLink(14, "inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors")}
        </div>
      </FadeIn>
    </article>
  );
}
