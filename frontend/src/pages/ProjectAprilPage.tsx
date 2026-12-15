import { CodeXml, Handshake, Lock, Megaphone, MessagesSquare, Moon, Presentation, TrendingUp, Trophy, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FigureNote, Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";

interface Props {
  onBack: () => void;
}

function weekend(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: Users,
          label: "samedi matin",
          title: "L'équipe se forme",
          text: "Quatre personnes qui se rencontrent à 6\u00a0h\u00a030, avec des profils IA, business et assurance.",
        },
        {
          icon: MessagesSquare,
          label: "samedi",
          title: "Confronter les versions",
          text: "Chaque version est montrée aux responsables d'APRIL Marine, puis reprise d'après leurs retours.",
        },
        {
          icon: Moon,
          label: "samedi soir",
          title: "Coder le prototype",
          text: "Le code se termine tard, pour avoir une vraie démonstration à montrer.",
        },
        {
          icon: Trophy,
          label: "dimanche",
          title: "Défendre le projet",
          text: "Démonstration en direct devant le jury, puis le 3e prix.",
          tone: "accent",
        },
      ]
    : [
        {
          icon: Users,
          label: "Saturday morning",
          title: "The team forms",
          text: "Four people who meet at 6:30 am, with AI, business and insurance backgrounds.",
        },
        {
          icon: MessagesSquare,
          label: "Saturday",
          title: "Testing each version",
          text: "Every version is shown to APRIL Marine's managers, then reworked from their feedback.",
        },
        {
          icon: Moon,
          label: "Saturday night",
          title: "Coding the prototype",
          text: "We code until late, so that we have a real demo to show.",
        },
        {
          icon: Trophy,
          label: "Sunday",
          title: "Defending the project",
          text: "A live demo in front of the jury, then the 3rd prize.",
          tone: "accent",
        },
      ];
}

function pitchTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Megaphone,
          title: "Parler la langue des décideurs",
          text: "Pas de cours sur les algorithmes. Le jury veut savoir ce que l'outil change pour son métier.",
        },
        {
          icon: Presentation,
          title: "Montrer avant d'expliquer",
          text: "L'outil tourne en direct, et la technique vient après.",
        },
        {
          icon: TrendingUp,
          title: "La valeur avant les modèles",
          text: "Juste après la démonstration, ce qu'elle change pour APRIL Marine\u00a0: le chiffre d'affaires, le temps gagné, le quotidien des équipes.",
        },
      ]
    : [
        {
          icon: Megaphone,
          title: "Speaking the decision-makers' language",
          text: "No lecture on algorithms. The jury wants to know what the tool changes for their business.",
        },
        {
          icon: Presentation,
          title: "Showing before explaining",
          text: "The tool runs live, and the technology comes afterwards.",
        },
        {
          icon: TrendingUp,
          title: "Value before models",
          text: "Right after the demo, what it changes for APRIL Marine: revenue, time saved, the teams' daily work.",
        },
      ];
}

function partTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: CodeXml,
          title: "Ma part\u00a0: le moteur d'IA",
          text: "J'ai construit les modèles sur lesquels l'outil s'appuie, puis défendu le projet en parlant de rentabilité plutôt que d'algorithmes.",
        },
        {
          icon: Handshake,
          title: "Le reste de l'équipe",
          text: "Un deuxième profil tech, qui connaît l'assurance, et deux profils business pour l'interface, la démonstration et le pitch.",
        },
      ]
    : [
        {
          icon: CodeXml,
          title: "My part: the AI engine",
          text: "I built the models the tool relies on, then defended the project by talking about profitability rather than algorithms.",
        },
        {
          icon: Handshake,
          title: "The rest of the team",
          text: "A second tech profile, who knows insurance, and two business profiles for the interface, the demo and the pitch.",
        },
      ];
}

/**
 * The HEC IA x APRIL x Bain & Company hackathon (/projets/april-bain). The
 * participants signed a confidentiality agreement: this page only repeats what
 * the public posts say. No screenshot, no figure, no code, no description of
 * how the tool works may be added without APRIL's written permission.
 */
export function ProjectAprilPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      cover="/portfolio/shot-april-bain.webp"
      accessNote={fr ? "Travaux confidentiels" : "Confidential work"}
      eyebrow={fr ? "Hackathon HEC IA × APRIL × Bain & Company" : "HEC IA × APRIL × Bain & Company hackathon"}
      title={fr ? "48 heures chez APRIL" : "48 hours at APRIL"}
      tags={
        fr
          ? ["IA appliquée", "Assurance", "Prototype", "Démonstration en direct", "Pitch"]
          : ["Applied AI", "Insurance", "Prototype", "Live demo", "Pitch"]
      }
      tagline={
        fr
          ? "Un week-end au siège d'APRIL, à Lyon, pour accélérer avec l'IA la tarification des bateaux de plaisance. Notre équipe a remporté le 3e prix."
          : "A weekend at APRIL's headquarters in Lyon, using AI to speed up the pricing of pleasure boats. Our team won 3rd prize."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Moteur d'IA du prototype" },
              { label: "Équipe", value: "4 personnes\u00a0: 2 tech, 2 business" },
              { label: "Période", value: "21 et 22 novembre 2026" },
              { label: "État", value: "3e prix, défi assurance plaisance" },
            ]
          : [
              { label: "Role", value: "AI engine of the prototype" },
              { label: "Team", value: "4 people: 2 tech, 2 business" },
              { label: "Period", value: "21 and 22 November 2026" },
              { label: "Status", value: "3rd prize, boat insurance challenge" },
            ]
      }
      stats={
        fr
          ? [
              { value: "3e", label: "prix, sur le défi d'APRIL Marine" },
              { value: "48\u00a0h", label: "pour comprendre le métier, construire et convaincre" },
              { value: "4", label: "personnes, qui se sont rencontrées le samedi matin" },
            ]
          : [
              { value: "3rd", label: "prize, on the APRIL Marine challenge" },
              { value: "48h", label: "to understand the business, build and convince" },
              { value: "4", label: "people, who met on Saturday morning" },
            ]
      }
      overview={[
        {
          title: fr ? "De la rencontre à la démonstration, en un week-end" : "From strangers to a live demo, in one weekend",
          lead: fr
            ? "APRIL Marine, la branche d'APRIL qui assure les bateaux de plaisance, voulait savoir comment l'IA peut accélérer sa tarification."
            : "APRIL Marine, the part of APRIL that insures pleasure boats, wanted to know how AI could speed up its pricing.",
          figure: (
            <Sheet>
              <StepLine steps={weekend(fr)} />
            </Sheet>
          ),
        },
        {
          title: fr ? "Notre parti pris\u00a0: ce que l'outil change pour l'entreprise" : "Our choice: what the tool changes for the company",
          lead: fr
            ? "Devant un assureur, un bon modèle ne suffit pas. Nous avons construit la présentation autour de son métier, avec la technique en soutien."
            : "In front of an insurer, a good model is not enough. We built the presentation around their business, with the technology in support.",
          figure: <TileGrid tiles={pitchTiles(fr)} />,
        },
        {
          title: fr ? "Un travail d'équipe, et ma part" : "A team effort, and my part",
          lead: fr
            ? "Écouter ceux qui connaissent le problème, puis leur montrer vite quelque chose qui marche\u00a0: le rôle que je vise, en 48 heures."
            : "Listening to the people who know the problem, then quickly showing them something that works: the role I am aiming for, in 48 hours.",
          figure: (
            <>
              <TileGrid tiles={partTiles(fr)} columns={2} />
              <FigureNote icon={Lock}>
                {fr
                  ? "Les données d'APRIL et le détail de notre solution sont confidentiels. Cette page s'en tient donc à ce qui est déjà public."
                  : "APRIL's data and the details of our solution are confidential. This page therefore keeps to what is already public."}
              </FigureNote>
            </>
          ),
        },
      ]}
    />
  );
}
