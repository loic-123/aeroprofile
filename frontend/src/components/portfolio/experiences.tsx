import type { ComponentType } from "react";
import type { L } from "./lang";
import experienceShare from "./experienceShare.json";
import { StageDecathlonPage } from "../../pages/StageDecathlonPage";
import { StageOchyPage } from "../../pages/StageOchyPage";
import { StageSafranPage } from "../../pages/StageSafranPage";

/**
 * The internships that have a page of their own, at /parcours/<slug> (also
 * reachable as /journey/<slug>), most recent first. The journey links to
 * them (PortfolioJourney), the router and the "next internship" link read
 * this list, and the build writes one document per page for link previews
 * (vite.config.ts, from experienceShare.json).
 */
export interface Experience {
  /** Also the key of the page's link preview in experienceShare.json. */
  slug: keyof typeof experienceShare;
  org: string;
  /** Tab title. */
  title: L;
  /** One line under the name, on the "next internship" link. */
  eyebrow: L;
  Page: ComponentType<{ onBack: () => void }>;
}

export const EXPERIENCES: Experience[] = [
  {
    slug: "safran",
    org: "Safran Aircraft Engines",
    title: { fr: "Stage chez Safran Aircraft Engines", en: "Internship at Safran Aircraft Engines" },
    eyebrow: { fr: "Stage de fin d'études · vision par ordinateur · 2026", en: "Final-year internship · computer vision · 2026" },
    Page: StageSafranPage,
  },
  {
    slug: "decathlon",
    org: "Decathlon Digital",
    title: { fr: "Stage chez Decathlon Digital", en: "Internship at Decathlon Digital" },
    eyebrow: { fr: "Stage · NLP et LLM · 2025", en: "Internship · NLP and LLMs · 2025" },
    Page: StageDecathlonPage,
  },
  {
    slug: "ochy",
    org: "Ochy",
    title: { fr: "Stage chez Ochy", en: "Internship at Ochy" },
    eyebrow: { fr: "Stage · vision par ordinateur · 2024", en: "Internship · computer vision · 2024" },
    Page: StageOchyPage,
  },
];

export function experienceBySlug(slug: string | null): Experience | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}
