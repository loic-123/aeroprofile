import { ArrowLeft, ArrowUpRight, Github, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { FadeIn } from "../ui/FadeIn";
import { isPlainLeftClick } from "./lang";
import { WRAP } from "./layout";

export interface ProjectSection {
  title: string;
  body: ReactNode;
  /** Diagram set under the text, across the full width of the page. */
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

interface Props {
  eyebrow: string;
  title: string;
  tagline: string;
  /** Public URL of the product. Empty/undefined → no primary button. */
  appUrl?: string;
  appCtaLabel?: string;
  /** Shown in place of the primary button when the product is not public. */
  accessNote?: string;
  /** Public repo URL. Empty/undefined → no GitHub button (private repo). */
  repoUrl?: string;
  tags: string[];
  /** Key facts under the header: role, period, context, status. */
  facts?: ProjectFact[];
  /** Product screenshots. Landscape shots stack; portrait (phone) shots sit in a row. */
  shots?: ProjectShot[];
  shotsHeading?: string;
  /** Plain-language sections (problem, what it does, impact). */
  overview: ProjectSection[];
  /** "Under the hood" technical sections. */
  technical: ProjectSection[];
  technicalHeading: string;
  backLabel: string;
  onBack: () => void;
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
 * A dedicated project page (aeroprofile.cc/projets/xxx). Two reading levels:
 * a plain-language overview for any visitor, then an "under the hood" block for
 * technical readers. Built for a LinkedIn-grade first impression.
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
  shots,
  shotsHeading,
  overview,
  technical,
  technicalHeading,
  backLabel,
  onBack,
  visual,
  aside,
  hero,
}: Props) {
  // "Back" is navigation, so it is a real link to the landing; plain clicks
  // are routed client-side, modified clicks keep the browser behaviour.
  const backLink = (size: number, className: string) => (
    <a
      href="/"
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
  ) : accessNote ? (
    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-panel text-sm text-muted-strong">
      <Lock size={14} aria-hidden />
      {accessNote}
    </span>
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
            <div className="mt-6">{tagList}</div>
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

        {facts && facts.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border mb-12 md:mb-16">
            {facts.map((f) => (
              <div key={f.label} className="bg-panel px-6 py-5 md:py-6">
                <dt className="text-[11px] uppercase tracking-widest text-muted mb-2">{f.label}</dt>
                <dd className="text-[15px] text-text leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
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
        <div>{overview.map((s) => section(s, "h2"))}</div>
      </FadeIn>

      <FadeIn delay={140}>
        <div className="mt-10 md:mt-16">
          <h2 className="text-xs uppercase tracking-widest text-primary font-semibold mb-6">{technicalHeading}</h2>
          <div>{technical.map((s) => section(s, "h3"))}</div>
        </div>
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
