import { ArrowUpRight, Github } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { CATEGORY_LABEL, OTHER } from "./projects";
import { useLang } from "./lang";

/**
 * Compact cards for the secondary projects: coursework, internal tools,
 * hackathon prototypes and private tools that are worth one paragraph but
 * not a dedicated page. Content cards (no primary destination), so the root
 * is a plain <article> and the optional links are ordinary links.
 */
export function OtherProjects() {
  const { pick } = useLang();
  return (
    <section
      id="more"
      aria-labelledby="more-title"
      className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 md:pb-24 scroll-mt-16"
    >
      <FadeIn>
        <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">
          {pick({ fr: "Autres projets", en: "More projects" })}
        </p>
        <h2 id="more-title" className="font-display text-2xl md:text-3xl text-text tracking-tight mb-4 max-w-3xl text-balance">
          {pick({
            fr: "Prototypes, recherche et outils internes.",
            en: "Prototypes, research and internal tools.",
          })}
        </h2>
        <p className="text-[15px] text-muted-strong leading-relaxed max-w-2xl mb-10">
          {pick({
            fr: "Des travaux plus courts ou non publics : projets de cours à Imperial et HEC, automatisations pour AeroJeune, outils personnels. Quand le code ou les données sont privés, seule la description est donnée.",
            en: "Shorter or non-public work: coursework at Imperial and HEC, automations for AeroJeune, personal tools. Where the code or the data is private, only the description is given.",
          })}
        </p>
      </FadeIn>
      <FadeIn delay={100}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {OTHER.map((p) => (
            <article
              key={p.title}
              className="flex flex-col rounded-xl border border-border bg-panel p-5 md:p-6"
            >
              <header className="mb-3">
                <p className="flex flex-wrap items-center gap-x-2 text-[11px] uppercase tracking-widest font-semibold mb-2">
                  <span className="text-primary">{pick(CATEGORY_LABEL[p.category])}</span>
                  <span className="text-muted font-normal normal-case tracking-normal">{pick(p.context)}</span>
                </p>
                <h3 className="text-lg font-semibold text-text tracking-tight">{p.title}</h3>
              </header>
              <div className="space-y-3 mb-4">
                <p className="text-sm text-muted-strong leading-relaxed">{pick(p.description)}</p>
                {p.fact && <p className="text-sm text-primary-hover leading-relaxed">{pick(p.fact)}</p>}
              </div>
              <footer className="mt-auto space-y-3">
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
                  <p className="flex flex-wrap items-center gap-4">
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
              </footer>
            </article>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
