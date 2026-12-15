import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { isPlainLeftClick } from "./lang";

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

/** Same rhythm for a section that opens a detail page, under the back link. */
export const PAGE_Y = "pt-8 md:pt-10 pb-20 md:pb-28";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  /** Short introduction, set beside the title on wide screens. */
  intro?: ReactNode;
  /** Keeps the introduction under the title on wide screens too. */
  introBelow?: boolean;
  /** "h1" when the header opens a page of its own. */
  as?: "h1" | "h2";
}

/**
 * Section heading: eyebrow and title on the left, the introduction on the
 * right from the lg breakpoint, so the header uses the width instead of
 * stacking three blocks. Without an introduction the title takes the full
 * width and sets on one or two lines.
 */
export function SectionHeader({ id, eyebrow, title, intro, introBelow, as: Heading = "h2" }: SectionHeaderProps) {
  return (
    <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
      <div className={intro && !introBelow ? "lg:col-span-7" : "lg:col-span-12"}>
        <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">{eyebrow}</p>
        <Heading
          id={id}
          // A page title receives focus after a client-side navigation.
          tabIndex={Heading === "h1" ? -1 : undefined}
          className="font-display text-3xl md:text-5xl leading-[1.08] text-text tracking-tight text-balance focus-visible:outline-none"
        >
          {title}
        </Heading>
      </div>
      {intro && (
        <p
          className={`${introBelow ? "max-w-[68ch] lg:col-span-12" : "lg:col-span-5"} text-base md:text-[17px] text-muted-strong leading-relaxed text-pretty`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

interface NavLinkProps {
  href: string;
  /** Client-side navigation; modified clicks are left to the browser. */
  onNavigate: () => void;
  children: ReactNode;
}

/** "See more" button under a landing section, leading to its detail page. */
export function MoreLink({ href, onNavigate, children }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        onNavigate();
      }}
      className="group inline-flex items-center gap-2 rounded-md border border-border bg-panel px-5 py-3 text-[15px] text-text transition-colors duration-base hover:border-primary-border hover:bg-panel-2"
    >
      {children}
      <ArrowRight
        size={15}
        className="text-muted transition-all duration-base group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden
      />
    </a>
  );
}

/** Back link at the top of a detail page. */
export function BackLink({ href, onNavigate, children }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!isPlainLeftClick(e)) return;
        e.preventDefault();
        onNavigate();
      }}
      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-text"
    >
      <ArrowLeft size={13} aria-hidden />
      {children}
    </a>
  );
}
