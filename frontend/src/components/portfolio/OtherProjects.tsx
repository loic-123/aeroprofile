import { ArrowUpRight, Github } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { CATEGORY_LABEL, OTHER } from "./projects";
import { useLang } from "./lang";
import { SectionHeader, WRAP } from "./layout";

/**
 * Secondary projects: coursework, internal tools, prototypes and private
 * tools that deserve a mention but not a dedicated page.
 *
 * Deliberately light: a name, where it comes from and one sentence, in a
 * loose three-column grid. No tag lists, no metrics. The point is that the
 * list can be scanned in a few seconds and does not compete with the
 * featured projects above.
 */
export function OtherProjects() {
  const { pick } = useLang();
  return (
    <section id="more" aria-labelledby="more-title" className={`${WRAP} pb-20 md:pb-28 scroll-mt-16`}>
      <FadeIn>
        <SectionHeader
          id="more-title"
          eyebrow={pick({ fr: "Autres projets", en: "More projects" })}
          title={pick({
            fr: "Et aussi : prototypes, recherche, marketing, outils internes.",
            en: "Also: prototypes, research, marketing, internal tools.",
          })}
        />
      </FadeIn>
      <FadeIn delay={100}>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {OTHER.map((p) => (
            <li key={p.title} className="border-t border-border/60 pt-6">
              <article>
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted">
                  <span className="font-semibold text-primary">{pick(CATEGORY_LABEL[p.category])}</span>
                  <span aria-hidden> · </span>
                  {pick(p.context)}
                </p>
                <h3 className="font-display text-xl text-text tracking-tight">{pick({ fr: p.title, en: p.titleEn ?? p.title })}</h3>
                <p className="mt-2 text-[15px] text-muted-strong leading-relaxed text-pretty">{pick(p.summary)}</p>
                {p.links && (
                  <p className="mt-3 flex flex-wrap items-center gap-5">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-primary-hover hover:text-text transition-colors"
                      >
                        {l.repo && <Github size={13} aria-hidden />}
                        {pick(l.label)}
                        <span className="sr-only"> {p.title}</span>
                        {!l.repo && <ArrowUpRight size={14} aria-hidden />}
                      </a>
                    ))}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
