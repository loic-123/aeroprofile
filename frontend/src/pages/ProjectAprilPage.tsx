import {
  CaseSensitive,
  CodeXml,
  Gauge,
  Globe,
  Handshake,
  Lock,
  Megaphone,
  MessagesSquare,
  Moon,
  Presentation,
  Ruler,
  Scale,
  ScanSearch,
  Sparkles,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Vote,
} from "lucide-react";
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

function opinionTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: CaseSensitive,
          title: "Celui qui lit le nom",
          text: "Les noms de bateaux suivent des habitudes de constructeur. Ce modèle apprend quels morceaux de mots reviennent dans quelle catégorie.",
          chip: "modèle linéaire",
        },
        {
          icon: ScanSearch,
          title: "Celui qui cherche un cousin",
          text: "Il retrouve les bateaux déjà connus dont le nom est le plus proche, et regarde où ils sont rangés.",
          chip: "plus proches voisins",
        },
        {
          icon: Ruler,
          title: "Celui qui regarde le bateau",
          text: "Il enchaîne des questions simples sur ses caractéristiques, comme la longueur ou le type, jusqu'à une réponse.",
          chip: "arbres de décision, LightGBM",
        },
      ]
    : [
        {
          icon: CaseSensitive,
          title: "The one that reads the name",
          text: "Boat names follow their builders' habits. This model learns which pieces of words come up in which category.",
          chip: "linear model",
        },
        {
          icon: ScanSearch,
          title: "The one that looks for a cousin",
          text: "It finds the known boats with the closest names, and looks at how they are classified.",
          chip: "nearest neighbours",
        },
        {
          icon: Ruler,
          title: "The one that looks at the boat",
          text: "It asks a chain of simple questions about its features, such as length or type, until it reaches an answer.",
          chip: "decision trees, LightGBM",
        },
      ];
}

function decisionSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: Vote, title: "Trois avis", text: "Chaque modèle propose une catégorie, avec sa propre façon de regarder le bateau." },
        { icon: Scale, title: "Un arbitre", text: "Un quatrième modèle a appris à qui faire confiance selon les cas, et tranche. C'est le stacking." },
        { icon: Sparkles, title: "Une relecture par IA", text: "Une IA générative relit les cas où le moteur hésite, et seulement ceux-là." },
        { icon: UserCheck, title: "Une personne", text: "Elle valide ou corrige. Rien n'est enregistré sans elle.", tone: "accent" },
      ]
    : [
        { icon: Vote, title: "Three opinions", text: "Each model suggests a category, with its own way of looking at the boat." },
        { icon: Scale, title: "A referee", text: "A fourth model has learned whom to trust in which case, and decides. This is called stacking." },
        { icon: Sparkles, title: "A second read by AI", text: "A generative AI reviews the cases where the engine hesitates, and only those." },
        { icon: UserCheck, title: "A person", text: "They approve or correct. Nothing is recorded without them.", tone: "accent" },
      ];
}

function lessonTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Gauge,
          title: "Croire l'IA quand elle se dit sûre",
          text: "L'IA générative annonçait une confiance bien plus haute que son taux réel de bonnes réponses. Quand elle et le moteur ne sont pas d'accord, c'est donc une personne qui décide.",
        },
        {
          icon: Globe,
          title: "Lui donner du contexte trouvé sur le web",
          text: "Nous pensions l'aider. Dans nos essais, ses réponses n'ont pas changé, alors nous avons abandonné l'idée.",
        },
      ]
    : [
        {
          icon: Gauge,
          title: "Believing the AI when it says it is sure",
          text: "The generative AI claimed a confidence well above its real rate of right answers. So when it disagrees with the engine, a person decides.",
        },
        {
          icon: Globe,
          title: "Giving it context found on the web",
          text: "We thought it would help. In our tests its answers did not change, so we dropped the idea.",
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
          text: "J'ai construit les modèles qui classent les bateaux, puis défendu le projet en parlant de rentabilité plutôt que d'algorithmes.",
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
          text: "I built the models that classify the boats, then defended the project by talking about profitability rather than algorithms.",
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
 * participants signed a confidentiality agreement. The team's own method is
 * told in general terms (decided by Loïc on 16 December 2026). Never here:
 * code, screenshots, figures or scores, APRIL's data, prices, processes and
 * systems, nor what the work revealed about them.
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
      accessNote={fr ? "Données et code confidentiels" : "Confidential data and code"}
      eyebrow={fr ? "Hackathon HEC IA × APRIL × Bain & Company" : "HEC IA × APRIL × Bain & Company hackathon"}
      title={fr ? "48 heures chez APRIL" : "48 hours at APRIL"}
      tags={
        fr
          ? ["IA appliquée", "Stacking", "LightGBM", "LLM", "Assurance", "Démonstration en direct"]
          : ["Applied AI", "Stacking", "LightGBM", "LLM", "Insurance", "Live demo"]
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
          title: fr ? "Trois avis, un arbitre, puis une personne" : "Three opinions, a referee, then a person",
          lead: fr
            ? "Pour donner un prix, il faut d'abord savoir à quel genre de bateau on a affaire. Mon moteur lit la fiche d'un bateau et propose sa catégorie. Plutôt que de miser sur un seul modèle, j'en ai fait travailler trois, qui ne regardent pas la même chose et ne se trompent donc pas toujours aux mêmes endroits."
            : "To give a price, you first need to know what kind of boat you are dealing with. My engine reads a boat's description and suggests its category. Rather than betting on a single model, I put three to work. They do not look at the same things, so they do not always fail in the same places.",
          figure: (
            <>
              <TileGrid tiles={opinionTiles(fr)} />
              <div className="mt-4">
                <Sheet>
                  <StepLine steps={decisionSteps(fr)} />
                </Sheet>
              </div>
            </>
          ),
        },
        {
          title: fr ? "Deux idées qui n'ont pas marché" : "Two ideas that did not work",
          lead: fr
            ? "L'IA générative arrive en second, pour les cas difficiles. C'est en la testant que nous avons compris où elle aidait, et où il ne fallait pas la suivre."
            : "Generative AI comes second, for the hard cases. Testing it is how we learned where it helped, and where not to follow it.",
          figure: <TileGrid tiles={lessonTiles(fr)} columns={2} />,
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
                  ? "Cette page raconte notre démarche. Les données d'APRIL, les résultats chiffrés et le code restent confidentiels."
                  : "This page describes our approach. APRIL's data, the measured results and the code remain confidential."}
              </FigureNote>
            </>
          ),
        },
      ]}
    />
  );
}
