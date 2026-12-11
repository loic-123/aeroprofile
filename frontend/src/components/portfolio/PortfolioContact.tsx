import { useTranslation } from "react-i18next";
import { Activity, FileText, Github, Linkedin, Mail } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";
import { useLang } from "./lang";
import { WRAP } from "./layout";

const LINK =
  "inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 rounded-md border border-border bg-bg-elev px-2 sm:px-3 py-3 sm:py-3.5 text-sm sm:text-[15px] text-text transition-colors hover:border-primary-border hover:bg-panel-2 [&>svg]:shrink-0";

/**
 * Closing call to action: one wide panel, message on the left, links on the
 * right. The links share one grid so every edge lines up: the e-mail and the
 * CV each span the full width, the three profiles sit below in equal columns.
 */
export function PortfolioContact() {
  const { t } = useTranslation();
  const { pick } = useLang();
  return (
    <section id="contact" aria-labelledby="contact-title" className={`${WRAP} pb-20 md:pb-28 scroll-mt-20`}>
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-panel px-6 py-12 sm:px-10 md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[120px]"
          />
          <div className="relative grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">
                {t("portfolio.contact.eyebrow")}
              </p>
              <h2
                id="contact-title"
                className="font-display text-3xl md:text-5xl leading-[1.08] text-text tracking-tight mb-6 text-balance"
              >
                {t("portfolio.contact.title")}
              </h2>
              <p className="text-base md:text-[17px] text-muted-strong leading-relaxed max-w-xl text-pretty">
                {t("portfolio.contact.body")}
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <a
                href="mailto:loic.bouxirot@gmail.com"
                className="col-span-3 inline-flex items-center justify-center gap-2.5 rounded-md bg-primary px-5 py-4 text-base font-medium text-primary-fg transition-colors hover:bg-primary-hover"
              >
                <Mail size={15} aria-hidden />
                loic.bouxirot@gmail.com
              </a>
              {/* The CV is written in English, whatever the page's language. */}
              <a href="/portfolio/Loic_Bouxirot_CV.pdf" target="_blank" rel="noopener" className={`${LINK} col-span-3 !flex-row !gap-2.5`}>
                <FileText size={15} aria-hidden />
                {pick({ fr: "Mon CV (PDF, en anglais)", en: "My CV (PDF)" })}
              </a>
              <a href="https://www.linkedin.com/in/loic-bouxirot" target="_blank" rel="noopener noreferrer" className={LINK}>
                <Linkedin size={15} aria-hidden />
                LinkedIn
              </a>
              <a href="https://github.com/loic-123" target="_blank" rel="noopener noreferrer" className={LINK}>
                <Github size={15} aria-hidden />
                GitHub
              </a>
              <a href="https://www.strava.com/athletes/lbouxirot" target="_blank" rel="noopener noreferrer" className={LINK}>
                <Activity size={15} aria-hidden />
                Strava
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
