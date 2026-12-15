import type { L } from "./lang";
import experienceShare from "./experienceShare.json";
import projectShare from "./projectShare.json";
import { FEATURED, featuredBySlug } from "./projects";
import type { Route } from "./routes";

/**
 * What search results and link previews say of each page. Only read at build
 * time (entry-server.tsx), so none of it weighs on the visitor's bundle.
 *
 * Project pages: the French text is the one of projectShare.json, the English
 * one is the card's own pitch and highlight. Nothing here may say more than
 * the page itself does.
 */
export interface PageMeta {
  description: string;
  /** Path of the share card. */
  image: string;
  imageAlt: string;
}

const CARD = "/og-portfolio-card.jpg";
const CARD_ALT: L = {
  fr: "Loïc Bouxirot, ingénieur IA, profil Forward Deployed Engineer : du besoin client à l'IA en production",
  en: "Loïc Bouxirot, AI engineer, Forward Deployed Engineer profile: from client need to AI in production",
};

const DESCRIPTION: Record<"home" | "projects" | "journey" | "about" | "notfound", L> = {
  home: {
    fr: "Ingénieur IA, profil Forward Deployed Engineer (HEC Paris, Imperial College London). Portfolio de mes projets : AeroJeune Academy (e-learning), DropWise (1er à l'AI-ckathon HEC Paris), Get to the Root (bootcamp HEC Paris × L'Oréal), un agent personnel et des connecteurs MCP auto-hébergés pour Claude, AeroProfile, HRV Analysis, Force Max, NUMMUS. Des solutions menées de bout en bout, du besoin du client à la production.",
    en: "AI engineer, Forward Deployed Engineer profile (HEC Paris, Imperial College London). Portfolio of my projects: AeroJeune Academy (e-learning), DropWise (1st at the HEC Paris AI-ckathon), Get to the Root (HEC Paris × L'Oréal bootcamp), a personal agent and self-hosted MCP connectors for Claude, AeroProfile, HRV Analysis, Force Max, NUMMUS. Solutions taken end to end, from client need to production.",
  },
  projects: {
    fr: "Les projets de Loïc Bouxirot, ingénieur IA : agent IA personnel, connecteurs MCP, recherche en IA (sûreté, vision, climat), e-learning, automatisation, aérodynamique du cyclisme. Pour chacun, le besoin, la solution et les résultats.",
    en: "The projects of Loïc Bouxirot, AI engineer: a personal AI agent, MCP connectors, AI research (safety, vision, climate), e-learning, automation, cycling aerodynamics. For each one, the need, the solution and the results.",
  },
  journey: {
    fr: "Le parcours de Loïc Bouxirot : HEC Paris, Imperial College London, IMT Nord Europe ; stages en IA chez Safran Aircraft Engines, Decathlon Digital et Ochy ; cofondateur d'AeroJeune.",
    en: "The background of Loïc Bouxirot: HEC Paris, Imperial College London, IMT Nord Europe; AI internships at Safran Aircraft Engines, Decathlon Digital and Ochy; co-founder of AeroJeune.",
  },
  about: {
    fr: "Qui est Loïc Bouxirot : ingénieur IA de formation (IMT Nord Europe, Imperial College London), aujourd'hui à HEC Paris, il cherche un poste de Forward Deployed Engineer, au plus près du client.",
    en: "Who Loïc Bouxirot is: an AI engineer by training (IMT Nord Europe, Imperial College London), now at HEC Paris, looking for a Forward Deployed Engineer role, close to the client.",
  },
  notfound: { fr: "Cette page n'existe pas.", en: "This page does not exist." },
};

const EXPERIENCE_EN: Record<keyof typeof experienceShare, string> = {
  safran:
    "Final-year internship at the Datalab of Safran Aircraft Engines: distilling foundation models (DINOv2, DINOv3) into inspection detectors. Nine detectors compared, the method and the technical stack, from the public version of the report.",
  decathlon:
    "Internship at Decathlon Digital: a pipeline that groups incident tickets by probable cause, with an LLM that decides and justifies each assignment. 85% V-measure against an expert's labels, the method and the technical stack.",
  ochy:
    "Internship at Ochy, a running-analysis startup: a YOLOv10 model that tells, frame by frame, whether the runner's foot is on the ground or in the air, and the training pipeline behind it. The method and the technical stack.",
};

const SUB_PAGE: Record<string, { line: L; description: L }> = {
  memoire: {
    line: {
      fr: "La même mémoire pour claude.ai, l'application mobile et Claude Code.",
      en: "The same memory for claude.ai, the mobile app and Claude Code.",
    },
    description: {
      fr: "Une mémoire durable, auto-hébergée, que claude.ai, l'application mobile et Claude Code lisent et alimentent : brief en début de conversation, notes de travail, oubli restaurable, garde-fous sur ce qui s'y écrit.",
      en: "A durable, self-hosted memory that claude.ai, the mobile app and Claude Code read and feed: a brief at the start of a conversation, working notes, restorable forgetting, safeguards on what gets written to it.",
    },
  },
};

export function pageMeta(route: Route, fr: boolean, name: string): PageMeta {
  const pick = (l: L) => (fr ? l.fr : l.en);
  if (route.view === "project") {
    const project = featuredBySlug(route.slug) ?? FEATURED[0];
    const share = projectShare[project.slug];
    if (route.sub) {
      const sub = SUB_PAGE[route.sub];
      return { description: pick(sub.description), image: share.image, imageAlt: `${name}${fr ? " " : ""}: ${pick(sub.line)}` };
    }
    return fr
      ? { description: share.description, image: share.image, imageAlt: `${name} : ${share.line}` }
      : {
          description: [project.pitch.en, project.highlight?.en].filter(Boolean).join(" "),
          image: share.image,
          imageAlt: `${name}: ${project.pitch.en}`,
        };
  }
  if (route.view === "experience") {
    const slug = route.slug as keyof typeof experienceShare;
    return {
      description: fr ? experienceShare[slug].description : EXPERIENCE_EN[slug],
      image: CARD,
      imageAlt: pick(CARD_ALT),
    };
  }
  return { description: pick(DESCRIPTION[route.view]), image: CARD, imageAlt: pick(CARD_ALT) };
}
