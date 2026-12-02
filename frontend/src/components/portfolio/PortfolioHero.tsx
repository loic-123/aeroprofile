import { useTranslation } from "react-i18next";
import { ArrowDown } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

/** Four proof points under the hero. Every figure is sourced: hackathon
 *  ranking, AeroJeune usage and exam results, degree classification. */
function ProofPoints() {
  const { t } = useTranslation();
  const items = ["rank", "learners", "pass", "degree"] as const;
  return (
    <dl className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-border bg-border text-left">
      {items.map((k) => (
        <div key={k} className="flex flex-col-reverse justify-end gap-1.5 bg-panel p-5 md:p-6">
          <dt className="text-[13px] text-muted leading-snug">{t(`portfolio.proof.${k}.label`)}</dt>
          <dd className="font-display text-2xl md:text-3xl text-text tracking-tight">
            {t(`portfolio.proof.${k}.value`)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function PortfolioHero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 pb-12 md:pb-16 text-center">
        <FadeIn>
          <div className="mx-auto mb-8 w-28 h-28 md:w-32 md:h-32">
            {/* LCP candidate: a small pre-cropped WebP, fetched at high priority. */}
            <img
              src="/portfolio/loic-320.webp"
              alt="Loïc Bouxirot"
              width={320}
              height={320}
              {...({ fetchpriority: "high" } as Record<string, string>)}
              className="w-full h-full rounded-full object-cover border border-border-strong shadow-e2"
            />
          </div>
        </FadeIn>
        <FadeIn delay={100}>
          <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-4">
            {t("portfolio.hero.eyebrow")}
          </p>
          <h1
            tabIndex={-1}
            className="font-display text-4xl md:text-6xl leading-[1.05] text-text tracking-tight text-balance focus-visible:outline-none"
          >
            {t("portfolio.hero.title")}
          </h1>
        </FadeIn>
        <FadeIn delay={180}>
          <p className="mt-6 text-lg md:text-xl text-muted-strong leading-relaxed max-w-2xl mx-auto text-pretty">
            {t("portfolio.hero.tagline")}
          </p>
        </FadeIn>
        <FadeIn delay={260}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-fg text-sm font-medium transition-colors duration-base hover:bg-primary-hover"
            >
              {t("portfolio.hero.ctaProjects")}
              <ArrowDown size={14} aria-hidden />
            </a>
            <a
              href="#journey"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border bg-panel text-sm text-text transition-colors duration-base hover:border-primary-border hover:bg-panel-2"
            >
              {t("portfolio.hero.ctaJourney")}
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-subtle px-3.5 py-1.5 text-[13px] text-muted-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {t("portfolio.hero.availability")}
          </p>
        </FadeIn>
        <FadeIn delay={340}>
          <ProofPoints />
        </FadeIn>
      </div>
    </section>
  );
}
