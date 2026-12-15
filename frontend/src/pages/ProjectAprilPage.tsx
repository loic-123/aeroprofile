import { CodeXml, Handshake, Lock, Megaphone, MessagesSquare, Moon, Presentation, TrendingUp, Trophy, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SailAccent } from "../components/portfolio/accents";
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
          text: "Je développe l'outil dans la nuit, pour avoir une vraie démonstration à montrer.",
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
          text: "I build the tool overnight, so that we have a real demo to show.",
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
          text: "L'outil tourne en direct, et les explications viennent après.",
        },
        {
          icon: TrendingUp,
          title: "Finir sur la valeur",
          text: "Le chiffre d'affaires, le temps gagné et le quotidien des équipes d'APRIL Marine.",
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
          text: "The tool runs live, and the explanations come afterwards.",
        },
        {
          icon: TrendingUp,
          title: "Ending on the value",
          text: "Revenue, time saved and the daily work of APRIL Marine's teams.",
        },
      ];
}

function partTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: CodeXml,
          title: "Ma part\u00a0: le prototype",
          text: "Je l'ai développé, puis défendu devant le jury en parlant de rentabilité plutôt que de modèles.",
        },
        {
          icon: Handshake,
          title: "Le reste de l'équipe",
          text: "Le sens du business, l'art du pitch et la connaissance de l'assurance, sans lesquels l'outil n'aurait convaincu personne.",
        },
      ]
    : [
        {
          icon: CodeXml,
          title: "My part: the prototype",
          text: "I built it, then defended it in front of the jury by talking about profitability rather than models.",
        },
        {
          icon: Handshake,
          title: "The rest of the team",
          text: "Business sense, pitching skills and knowledge of insurance, without which the tool would have convinced no one.",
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
      visual={<SailAccent />}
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
              { label: "Rôle", value: "Développement du prototype et démonstration" },
              { label: "Équipe", value: "4 personnes, formée sur place" },
              { label: "Période", value: "21 et 22 novembre 2026" },
              { label: "État", value: "3e prix, défi assurance plaisance" },
            ]
          : [
              { label: "Role", value: "Prototype development and demo" },
              { label: "Team", value: "4 people, formed on site" },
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
