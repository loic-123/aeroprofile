import { useTranslation } from "react-i18next";
import { ArrowDown } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { WRAP } from "./layout";
import { useLang } from "./lang";
import { OrgLogo } from "./logos";

/** Four proof points under the hero. Every figure is sourced: hackathon
 *  ranking, AeroJeune usage and exam results, degree classification. */
function ProofPoints() {
  const { t, i18n } = useTranslation();
  const items = ["rank", "learners", "pass", "degree"] as const;
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border text-left">
      {items.map((k) => (
        <div key={k} className="flex flex-col-reverse justify-end gap-2 bg-panel p-5 md:p-8">
          <dt className="text-sm text-muted leading-snug max-w-[30ch]">{t(`portfolio.proof.${k}.label`)}</dt>
          <dd className="font-display text-2xl sm:text-3xl md:text-4xl xl:text-5xl text-text tracking-tight">
            {t(`portfolio.proof.${k}.value`)}
            {/* Optional qualifier ("sur 18"), set smaller and quieter so the
                figure itself leads. */}
            {i18n.exists(`portfolio.proof.${k}.suffix`) && (
              <span className="ml-[0.2em] text-[0.5em] font-medium tracking-normal text-muted-strong">
                {" "}
                {t(`portfolio.proof.${k}.suffix`)}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Schools then employers, in the order a recruiter looks for them. */
const REFERENCES = [
  "HEC Paris",
  "Imperial College London",
  "IMT Nord Europe",
  "Safran Aircraft Engines",
  "Decathlon Digital",
  "Ochy",
];

/**
 * One quiet line of logos under the proof points: where I studied and
 * worked. All in a single muted tint so they read as references and do not
 * compete with the page's own palette; the label says what they are, so the
 * row is not mistaken for a client list.
 */
function References() {
  const { pick } = useLang();
  return (
    <div className="mt-10 flex flex-col items-center gap-x-14 gap-y-7 md:mt-12 xl:flex-row">
      <p className="shrink-0 text-[11px] font-semibold uppercase tracking-widest text-muted">
        {pick({ fr: "Formation et expériences", en: "Education and experience" })}
      </p>
      <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-7 text-muted md:gap-x-14 xl:justify-between xl:gap-x-8">
        {REFERENCES.map((org) => (
          <li key={org}>
            <OrgLogo org={org} base={28} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Hero: statement on the left, portrait on the right from the lg breakpoint.
 *
 * Two portraits, one per palette. On the dark page it is a studio shot on a
 * near-black background, the same value as the page, so it is shown without
 * a frame and its edges are masked to melt into the page (.portfolio-portrait
 * in index.css). On the light page a bright office shot takes its place, in
 * a rounded frame. Below lg the same <picture> serves a small square crop
 * shown as a round avatar.
 */
function Portrait({ light }: { light: boolean }) {
  const portrait = light ? "/portfolio/portrait-light" : "/portfolio/portrait";
  return (
    <div
      className={`order-1 lg:order-2 lg:col-span-5 pt-12 pb-8 ${
        light ? "light-only lg:self-center lg:py-14" : "dark-only lg:self-end lg:p-0"
      }`}
    >
      <FadeIn>
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={`${portrait}-640.webp 640w, ${portrait}-960.webp 960w, ${portrait}-1280.webp 1280w`}
            sizes={light ? "(min-width: 1400px) 520px, 36vw" : "(min-width: 1600px) 600px, 38vw"}
            width={960}
            height={1200}
          />
          {/* Lazy, so that the portrait of the other palette, which is not
              displayed, is never downloaded. */}
          <img
            src={`${portrait}-avatar.webp`}
            alt="Loïc Bouxirot"
            width={320}
            height={320}
            loading="lazy"
            {...({ fetchpriority: "high" } as Record<string, string>)}
            className={`mx-auto block h-32 w-32 rounded-full border border-border-strong object-cover shadow-e2 lg:ml-auto lg:mr-0 lg:h-auto lg:w-full ${
              light
                ? "lg:max-w-[520px] lg:rounded-3xl lg:border-border lg:shadow-e4"
                : "portfolio-portrait lg:max-w-[620px] lg:rounded-none lg:border-0 lg:shadow-none"
            }`}
          />
        </picture>
      </FadeIn>
    </div>
  );
}

/**
 * The HTML is rendered before the visitor's palette is known, so it holds the
 * two portraits and the CSS displays one (.light-only and .dark-only in
 * index.css).
 */
export function PortfolioHero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden">
      {/* Soft iris glow behind the statement. Decorative. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[10%] -top-[30%] h-[720px] w-[720px] rounded-full bg-primary/10 blur-[140px]"
      />
      <div className={`${WRAP} relative`}>
        <div className="grid items-center gap-x-12 lg:grid-cols-12 lg:min-h-[min(780px,calc(100svh-3.5rem))]">
          <div className="order-2 lg:order-1 lg:col-span-7 pb-12 lg:py-20 text-center lg:text-left">
            <FadeIn delay={80}>
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-5">
                {t("portfolio.hero.eyebrow")}
              </p>
              <h1
                tabIndex={-1}
                className="font-display text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl leading-[1.05] text-text tracking-tight text-balance focus-visible:outline-none"
              >
                {t("portfolio.hero.title")}
              </h1>
            </FadeIn>
            <FadeIn delay={160}>
              {/* His own words, in English in both languages. The one serif
                  of the page, with room around it, so that it stands out. */}
              <blockquote
                lang="en"
                className="m-0 mt-9 md:mt-11 font-quote italic text-[1.625rem] md:text-[2.125rem] leading-[1.2] text-text text-balance"
              >
                <p>“If it’s worth a slide, it’s worth a demo.”</p>
              </blockquote>
            </FadeIn>
            <FadeIn delay={240}>
              <div className="mt-10 md:mt-[3.25rem] flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-fg text-[15px] font-medium transition-colors duration-base hover:bg-primary-hover"
                >
                  {t("portfolio.hero.ctaProjects")}
                  <ArrowDown size={15} aria-hidden />
                </a>
                <a
                  href="#journey"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border bg-panel text-[15px] text-text transition-colors duration-base hover:border-primary-border hover:bg-panel-2"
                >
                  {t("portfolio.hero.ctaJourney")}
                </a>
              </div>
              {/* Availability: a plain line, so it reads as a note under the
                  buttons and not as a third button. */}
              <p className="mt-6 text-sm text-muted leading-relaxed text-pretty">{t("portfolio.hero.availability")}</p>
            </FadeIn>
          </div>

          <Portrait light={false} />
          <Portrait light />
        </div>

        <FadeIn delay={320}>
          <ProofPoints />
          <References />
        </FadeIn>
      </div>
    </section>
  );
}
