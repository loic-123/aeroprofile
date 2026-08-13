import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: string;
  pitch: string;
  tags: string[];
  /** App URL, opened from the dedicated "open the app" link. */
  appHref: string;
  repoHref?: string;
  visual: ReactNode;
  /** Opens the dedicated project page (whole card + "learn more"). */
  onOpen: () => void;
  /** Optional highlight line (e.g. the availability-score hook). */
  highlight?: string;
}

/**
 * Big project card for the portfolio landing. The whole card opens the
 * dedicated project page ; a separate "open the app" link jumps straight to
 * the product, and a GitHub link goes to the source.
 */
export function ProjectCard({
  eyebrow,
  title,
  pitch,
  tags,
  appHref,
  repoHref,
  visual,
  onOpen,
  highlight,
}: Props) {
  const { t } = useTranslation();
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-panel transition-all duration-base hover:border-primary-border hover:bg-panel-2">
      {/* Card body is a button → opens the project page. */}
      <button
        type="button"
        onClick={onOpen}
        className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        <div className="relative h-32 md:h-36 border-b border-border/60 bg-bg-elev overflow-hidden">
          {visual}
        </div>
        <div className="flex-1 p-6 md:p-7 flex flex-col">
          <div className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-2">
            {eyebrow}
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <h3 className="font-display text-2xl md:text-3xl text-text tracking-tight">{title}</h3>
            <ArrowRight
              size={18}
              className="text-muted transition-all duration-base group-hover:text-primary group-hover:translate-x-0.5"
              aria-hidden
            />
          </div>
          <p className="text-sm md:text-[15px] text-muted-strong leading-relaxed mb-4">{pitch}</p>
          {highlight && (
            <p className="text-sm text-primary/90 leading-relaxed mb-4 font-medium">{highlight}</p>
          )}
          <div className="flex flex-wrap gap-1.5 mb-1 mt-auto">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono text-muted bg-bg-elev border border-border/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </button>

      {/* Footer actions : open the app + source, outside the button. */}
      <div className="flex items-center gap-4 px-6 md:px-7 pb-6 pt-3 border-t border-border/40">
        <a
          href={appHref}
          className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-hover transition-colors"
        >
          {t("portfolio.projects.openApp")}
          <ArrowUpRight size={14} aria-hidden />
        </a>
        {repoHref && (
          <a
            href={repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-xs text-muted hover:text-text transition-colors"
          >
            <Github size={12} aria-hidden />
            {t("portfolio.projects.viewCode")}
          </a>
        )}
      </div>
    </div>
  );
}
