import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { ReactNode } from "react";
import { FadeIn } from "../ui/FadeIn";

export interface ProjectSection {
  title: string;
  body: ReactNode;
}

interface Props {
  eyebrow: string;
  title: string;
  tagline: string;
  appUrl: string;
  appCtaLabel: string;
  /** Public repo URL. Empty/undefined → no GitHub button (private repo). */
  repoUrl?: string;
  tags: string[];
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
  repoUrl,
  tags,
  overview,
  technical,
  technicalHeading,
  backLabel,
  onBack,
  visual,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors mb-8"
      >
        <ArrowLeft size={12} aria-hidden />
        {backLabel}
      </button>

      <FadeIn>
        {visual && (
          <div className="relative h-28 md:h-32 mb-6 rounded-xl overflow-hidden border border-border/60 bg-bg-elev">
            {visual}
          </div>
        )}
        <div className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">
          {eyebrow}
        </div>
        <h1 className="font-display text-4xl md:text-5xl leading-[1.05] text-text tracking-tight mb-4">
          {title}
        </h1>
        <p className="text-lg text-muted-strong leading-relaxed mb-6">{tagline}</p>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <a
            href={appUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-fg text-sm font-medium transition-colors duration-base hover:bg-primary-hover"
          >
            {appCtaLabel}
            <ArrowUpRight size={15} aria-hidden />
          </a>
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
        <div className="flex flex-wrap gap-1.5 mb-10">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[11px] font-mono text-muted bg-bg-elev border border-border/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={80}>
        <div className="prose prose-invert max-w-none space-y-8">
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
          <div className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-6">
            {technicalHeading}
          </div>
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
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-wrap items-center gap-3">
          <a
            href={appUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-fg text-sm font-medium transition-colors duration-base hover:bg-primary-hover"
          >
            {appCtaLabel}
            <ArrowUpRight size={15} aria-hidden />
          </a>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-text transition-colors"
          >
            <ArrowLeft size={14} aria-hidden />
            {backLabel}
          </button>
        </div>
      </FadeIn>
    </div>
  );
}
