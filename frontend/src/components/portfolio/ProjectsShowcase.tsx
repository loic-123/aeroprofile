import { useTranslation } from "react-i18next";
import { FadeIn } from "../ui/FadeIn";
import { ProjectCard } from "./ProjectCard";
import { FEATURED, OTHER } from "./projects";
import { useLang } from "./lang";
import { MoreLink, PAGE_Y, SECTION_Y, SectionHeader, WRAP } from "./layout";
import { pagePath } from "./routes";

/**
 * Product screenshots shown beside the lead card (AeroJeune Academy): two
 * phone captures, overlapped. Decorative next to the card text, so alt is
 * empty; they sit below the fold and load lazily at normal priority.
 */
function AcademyPhones() {
  const img = "absolute h-auto rounded-xl border border-border-strong shadow-e3";
  return (
    <div className="flex h-full items-center justify-center px-6 py-8" aria-hidden>
      <div className="relative w-[88%] max-w-[340px] aspect-[5/6]">
        <img
          src="/portfolio/academy-qcm.webp"
          alt=""
          width={540}
          height={960}
          loading="lazy"
          decoding="async"
          className={`${img} right-0 bottom-0 w-[58%] opacity-75`}
        />
        <img
          src="/portfolio/academy-seance.webp"
          alt=""
          width={540}
          height={960}
          loading="lazy"
          decoding="async"
          className={`${img} left-0 top-0 w-[64%]`}
        />
      </div>
    </div>
  );
}

interface Props {
  onOpen: (slug: string) => void;
  /** Landing only: go to the page that lists every project. Leave it out on
   *  that page, which then shows all the cards under an h1. */
  onSeeAll?: () => void;
}

/** Cards kept on the landing; the others are one click away. */
const LANDING_COUNT = 5;

export function ProjectsShowcase({ onOpen, onSeeAll }: Props) {
  const { t } = useTranslation();
  const { pick } = useLang();
  const page = !onSeeAll;
  const projects = page ? FEATURED : FEATURED.slice(0, LANDING_COUNT);
  // The landing title is two clauses joined by a comma. On wide screens the
  // second one is kept whole, so the line breaks at the comma and not
  // mid-clause.
  const [head, ...rest] = t("portfolio.projects.title").split(", ");
  const tail = rest.join(", ");
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`${WRAP} ${page ? PAGE_Y : SECTION_Y} scroll-mt-10`}
    >
      <FadeIn>
        {page ? (
          <SectionHeader
            as="h1"
            id="projects-title"
            eyebrow={t("portfolio.projects.eyebrow")}
            title={pick({
              fr: `${FEATURED.length} projets en détail, ${OTHER.length} autres en bref.`,
              en: `${FEATURED.length} projects in detail, ${OTHER.length} more in brief.`,
            })}
            intro={pick({
              fr: "Chaque carte ouvre une page dédiée : le problème, ce que fait le produit, puis ce qu'il y a sous le capot.",
              en: "Each card opens a dedicated page: the problem, what the product does, then what is under the hood.",
            })}
          />
        ) : (
          <SectionHeader
            id="projects-title"
            eyebrow={t("portfolio.projects.eyebrow")}
            title={
              tail ? (
                <>
                  {head}, <span className="xl:whitespace-nowrap">{tail}</span>
                </>
              ) : (
                head
              )
            }
          />
        )}
      </FadeIn>
      <FadeIn delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={() => onOpen(project.slug)}
              lead={i === 0}
              media={i === 0 ? <AcademyPhones /> : undefined}
              heading={page ? "h2" : "h3"}
              // On the two-column grid an odd count leaves a lone card on the
              // last row: the landing drops its fifth one there.
              className={!page && i === LANDING_COUNT - 1 ? "lg:max-xl:hidden" : ""}
            />
          ))}
        </div>
        {onSeeAll && (
          <div className="mt-10 md:mt-12">
            <MoreLink href={pagePath("projects")} onNavigate={onSeeAll}>
              {pick({
                fr: `Voir les ${FEATURED.length + OTHER.length} projets`,
                en: `See all ${FEATURED.length + OTHER.length} projects`,
              })}
            </MoreLink>
          </div>
        )}
      </FadeIn>
    </section>
  );
}
