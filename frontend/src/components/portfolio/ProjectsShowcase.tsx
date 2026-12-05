import { useTranslation } from "react-i18next";
import { FadeIn } from "../ui/FadeIn";
import { ProjectCard } from "./ProjectCard";
import { FEATURED } from "./projects";
import { SECTION_Y, SectionHeader, WRAP } from "./layout";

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
}

export function ProjectsShowcase({ onOpen }: Props) {
  const { t } = useTranslation();
  // The title is two clauses joined by a comma. On wide screens the second
  // one is kept whole, so the line breaks at the comma and not mid-clause.
  const [head, ...rest] = t("portfolio.projects.title").split(", ");
  const tail = rest.join(", ");
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`${WRAP} ${SECTION_Y} scroll-mt-10`}
    >
      <FadeIn>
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
      </FadeIn>
      <FadeIn delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={() => onOpen(project.slug)}
              lead={i === 0}
              media={i === 0 ? <AcademyPhones /> : undefined}
            />
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
