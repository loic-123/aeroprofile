import { ArrowLeft, ArrowUpRight, Github, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { FadeIn } from "../ui/FadeIn";
import { isPlainLeftClick } from "./lang";

export interface ProjectSection {
  title: string;
  body: ReactNode;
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
  /** Optional signature visual rendered in the header band. */
  visual?: ReactNode;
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

  const portrait = shots?.length ? shots[0].height > shots[0].width : false;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      {backLink(12, "inline-flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors mb-8")}

      <FadeIn>
        <header>
          {visual && (
            <div className="relative h-28 md:h-32 mb-6 rounded-xl overflow-hidden border border-border/60 bg-bg-elev">
              {visual}
            </div>
          )}
          <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">{eyebrow}</p>
          <h1
            tabIndex={-1}
            className="font-display text-4xl md:text-5xl leading-[1.05] text-text tracking-tight mb-4 text-balance focus-visible:outline-none"
          >
            {title}
          </h1>
          <p className="text-lg text-muted-strong leading-relaxed mb-6 text-pretty">{tagline}</p>
          {(primaryButton || repoUrl) && (
            <div className="flex flex-wrap items-center gap-3 mb-6">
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
          <ul className="flex flex-wrap gap-1.5 mb-8">
            {tags.map((tag) => (
              <li
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono text-muted bg-bg-elev border border-border/60"
              >
                {tag}
              </li>
            ))}
          </ul>
          {facts && facts.length > 0 && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border mb-10">
              {facts.map((f) => (
                <div key={f.label} className="bg-panel px-5 py-4">
                  <dt className="text-[11px] uppercase tracking-widest text-muted mb-1">{f.label}</dt>
                  <dd className="text-sm text-text leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
      </FadeIn>

      {shots && shots.length > 0 && (
        <FadeIn delay={60}>
          <section aria-label={shotsHeading} className="mb-12">
            <div className={portrait ? "grid grid-cols-2 sm:grid-cols-4 gap-3" : "space-y-4"}>
              {shots.map((s) => (
                <figure key={s.src} className="m-0">
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded-xl border border-border-strong shadow-e2"
                  />
                  {s.caption && (
                    <figcaption className="mt-2 text-xs text-muted leading-relaxed">{s.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      <FadeIn delay={80}>
        <div className="space-y-8">
          {overview.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl text-text tracking-tight mb-2">{s.title}</h2>
              <div className="text-[15px] text-muted-strong leading-relaxed space-y-3 text-justify hyphens-auto">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={140}>
        <div className="mt-12 pt-8 border-t border-border/60">
          <h2 className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-6">
            {technicalHeading}
          </h2>
          <div className="space-y-8">
            {technical.map((s) => (
              <section key={s.title}>
                <h3 className="font-display text-xl text-text tracking-tight mb-2">{s.title}</h3>
                <div className="text-[15px] text-muted-strong leading-relaxed space-y-3 text-justify hyphens-auto">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-wrap items-center gap-4">
          {primaryButton}
          {backLink(14, "inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors")}
        </div>
      </FadeIn>
    </article>
  );
}
