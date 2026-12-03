import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight, Github, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { isPlainLeftClick, useLang } from "./lang";
import { projectPath, type FeaturedProject } from "./projects";

interface Props {
  project: FeaturedProject;
  /** Client-side navigation to the project page. */
  onOpen: () => void;
  /** Lead card: spans two columns on the three-column grid and shows `media` beside the text. */
  lead?: boolean;
  /** Extra visual for the lead card (product screenshots). */
  media?: ReactNode;
}

/**
 * Featured project card.
 *
 * Semantics follow the "clickable card with independent actions" pattern:
 * the root is an <article>, the title holds the one primary link (a real
 * href, so it can be opened in a new tab, copied or crawled) and its hit
 * area is stretched over the whole card with ::after. The footer links
 * (open the app, source code) are separate native links raised above that
 * overlay. Hover and focus are drawn on the card, not on the stretched link.
 */
export function ProjectCard({ project, onOpen, lead = false, media }: Props) {
  const { t } = useTranslation();
  const { pick } = useLang();
  const { Accent } = project;
  const href = projectPath(project.slug);

  return (
    <article
      className={[
        "portfolio-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-panel",
        "transition-colors duration-base hover:border-primary-border hover:bg-panel-2",
        "has-[a.card-link:focus-visible]:outline has-[a.card-link:focus-visible]:outline-2 has-[a.card-link:focus-visible]:outline-offset-2 has-[a.card-link:focus-visible]:outline-primary",
        lead ? "xl:col-span-2" : "",
      ].join(" ")}
    >
      <div className={lead && media ? "flex flex-1 flex-col xl:flex-row" : "flex flex-1 flex-col"}>
        <div className="flex flex-1 flex-col min-w-0">
          {project.cover ? (
            <div className="border-b border-border/60 bg-bg-elev overflow-hidden">
              {/* Decorative: the card title names the product. Below the fold, so lazy. */}
              <img
                src={project.cover}
                alt=""
                width={1264}
                height={790}
                loading="lazy"
                decoding="async"
                className="block w-full aspect-[2/1] object-cover object-top transition-transform duration-slow group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="relative aspect-[2/1] border-b border-border/60 bg-bg-elev overflow-hidden">
              <Accent />
            </div>
          )}
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">
              {pick(project.eyebrow)}
            </p>
            <h3 className="font-display text-2xl md:text-3xl leading-tight text-text tracking-tight mb-4">
              <a
                href={href}
                onClick={(e) => {
                  if (!isPlainLeftClick(e)) return;
                  e.preventDefault();
                  onOpen();
                }}
                className="card-link inline-flex items-baseline gap-2 focus-visible:outline-none"
              >
                {project.title}
                <ArrowRight
                  size={18}
                  className="shrink-0 self-center text-muted transition-all duration-base group-hover:text-primary group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </h3>
            <p className="text-[15px] md:text-base text-muted-strong leading-relaxed mb-4 text-pretty">{pick(project.pitch)}</p>
            {project.highlight && (
              <p className="text-sm md:text-[15px] text-primary-hover leading-relaxed font-medium">{pick(project.highlight)}</p>
            )}
          </div>
        </div>
        {lead && media && (
          <div className="relative md:hidden xl:block xl:w-[42%] shrink-0 border-t xl:border-t-0 xl:border-l border-border/60 bg-bg-elev overflow-hidden">
            {media}
          </div>
        )}
      </div>

      <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 px-6 md:px-8 py-5 border-t border-border/40">
        {project.appHref ? (
          <a
            href={project.appHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-primary-hover hover:text-text transition-colors"
          >
            {t("portfolio.projects.openApp")}
            <span className="sr-only"> {project.title}</span>
            <ArrowUpRight size={14} aria-hidden />
          </a>
        ) : (
          project.privateNote && (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <Lock size={13} aria-hidden />
              {pick(project.privateNote)}
            </span>
          )
        )}
        {project.repoHref && (
          <a
            href={project.repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-text transition-colors"
          >
            <Github size={12} aria-hidden />
            {t("portfolio.projects.viewCode")}
            <span className="sr-only"> {project.title}</span>
          </a>
        )}
        <span className="ml-auto text-xs text-muted">{pick(project.context)}</span>
      </footer>
    </article>
  );
}
