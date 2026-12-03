import { ArrowUpRight, Github } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { CATEGORY_LABEL, OTHER } from "./projects";
import { useLang } from "./lang";
import { SectionHeader, WRAP } from "./layout";

/**
 * Secondary projects: coursework, internal tools, hackathon prototypes and
 * private tools that are worth a few lines but not a dedicated page.
 *
 * Laid out as a ledger rather than a wall of cards: one row per project,
 * read across the full width (name, what it is, the fact that matters), with
 * plenty of air between rows. Below lg each row stacks.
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
            fr: "Prototypes, recherche et outils internes.",
            en: "Prototypes, research and internal tools.",
          })}
          intro={pick({
            fr: "Des travaux plus courts ou non publics : projets de cours à Imperial et HEC, automatisations pour AeroJeune, outils personnels. Quand le code ou les données sont privés, seule la description est donnée.",
            en: "Shorter or non-public work: coursework at Imperial and HEC, automations for AeroJeune, personal tools. Where the code or the data is private, only the description is given.",
          })}
        />
      </FadeIn>
      <FadeIn delay={100}>
        <ul className="border-b border-border/60">
          {OTHER.map((p) => (
            <li key={p.title} className="border-t border-border/60">
              <article className="grid gap-x-12 gap-y-4 py-8 md:py-10 lg:grid-cols-12">
                <header className="lg:col-span-3">
                  <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-2">
                    {pick(CATEGORY_LABEL[p.category])}
                  </p>
                  <h3 className="font-display text-xl md:text-2xl text-text tracking-tight">{p.title}</h3>
                  <p className="mt-1.5 text-xs text-muted">{pick(p.context)}</p>
                </header>
                <p className="lg:col-span-5 text-[15px] md:text-base text-muted-strong leading-relaxed text-pretty">
                  {pick(p.description)}
                </p>
                <div className="lg:col-span-4 space-y-4">
                  {p.fact && (
                    <p className="text-[15px] text-primary-hover leading-relaxed text-pretty">{pick(p.fact)}</p>
                  )}
                  <ul className="flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-muted bg-bg-elev border border-border/60"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {p.links && (
                    <p className="flex flex-wrap items-center gap-5">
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
                </div>
              </article>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
