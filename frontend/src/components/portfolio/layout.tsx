import type { ReactNode } from "react";

/**
 * Page gutter shared by every portfolio section. The layout is fluid: it
 * fills the viewport up to 1800 px, so a 1440 or 1920 px screen is used
 * edge to edge instead of leaving wide empty margins around a narrow column.
 * The gutter grows with the screen (24 px on a phone, 80 px at 1440, 96 px
 * beyond) so the content breathes without becoming a centred column again.
 */
export const WRAP = "mx-auto w-full max-w-[1800px] px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24";

/** Vertical rhythm between the landing sections. */
export const SECTION_Y = "py-20 md:py-28";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  /** Short introduction, set beside the title on wide screens. */
  intro?: ReactNode;
}

/**
 * Section heading: eyebrow and title on the left, the introduction on the
 * right from the lg breakpoint, so the header uses the width instead of
 * stacking three blocks. Without an introduction the title takes the full
 * width and sets on one or two lines.
 */
export function SectionHeader({ id, eyebrow, title, intro }: SectionHeaderProps) {
  return (
    <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
      <div className={intro ? "lg:col-span-7" : "lg:col-span-12"}>
        <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">{eyebrow}</p>
        <h2
          id={id}
          className="font-display text-3xl md:text-5xl leading-[1.08] text-text tracking-tight text-balance"
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className="lg:col-span-5 text-base md:text-[17px] text-muted-strong leading-relaxed text-pretty">
          {intro}
        </p>
      )}
    </div>
  );
}
