import {
  BadgeCheck,
  CircleHelp,
  CodeXml,
  Cpu,
  Eye,
  FileCheck2,
  Flag,
  HeartHandshake,
  Hourglass,
  Info,
  ListChecks,
  Megaphone,
  Presentation,
  Search,
  ShoppingBag,
  Stethoscope,
  TriangleAlert,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { FigureNote, Sheet, StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import {
  GttrDemoVideo,
  GttrHero,
  GttrJourney,
  GttrPipeline,
  GttrPlatformShots,
  GttrRetrieval,
  GttrScores,
  GttrStations,
  GttrVerdictSplit,
} from "../components/portfolio/GttrFigures";

interface Props {
  onBack: () => void;
}

/** The path of the person the product is for, before it exists. */
function insightSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: Eye, title: "Je remarque une chute", text: "Plus de cheveux que d'habitude, et une inquiétude qui monte." },
        { icon: Search, title: "Je cherche sur les réseaux", text: "Les réponses sont rapides, nombreuses et contradictoires." },
        { icon: Stethoscope, title: "Je me diagnostique seul", text: "Sans savoir quelles informations croire." },
        {
          icon: ShoppingBag,
          title: "J'achète au hasard",
          text: "Un produit qui peut ne rien faire. Get to the Root intervient avant cette étape.",
          tone: "accent",
        },
      ]
    : [
        { icon: Eye, title: "I notice hair loss", text: "More hair than usual, and a growing worry." },
        { icon: Search, title: "I search social media", text: "Answers are quick, plentiful and contradictory." },
        { icon: Stethoscope, title: "I diagnose myself", text: "Without knowing which information to trust." },
        {
          icon: ShoppingBag,
          title: "I buy at random",
          text: "A product that may do nothing. Get to the Root steps in before this point.",
          tone: "accent",
        },
      ];
}

/** What the brand gains by telling the truth. */
function brandTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: HeartHandshake,
          title: "La confiance",
          text: "L'outil dit quand quelque chose ne marche pas, et ne pousse pas de produit.",
        },
        {
          icon: BadgeCheck,
          title: "L'autorité",
          text: "La marque répond avec ses sources, là où circulent les fausses informations.",
        },
        {
          icon: Flag,
          title: "Une place à prendre",
          text: "Les outils IA de beauté recommandent ou diagnostiquent. Celui-ci explique.",
        },
      ]
    : [
        {
          icon: HeartHandshake,
          title: "Trust",
          text: "The tool says when something does not work, and does not push a product.",
        },
        {
          icon: BadgeCheck,
          title: "Authority",
          text: "The brand answers with its sources, in the place where false information spreads.",
        },
        {
          icon: Flag,
          title: "An open position",
          text: "Beauty AI tools recommend or diagnose. This one explains.",
        },
      ];
}

/** What the problem is made of, one tile per idea. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Megaphone,
          title: "Ce qui circule sur les réseaux",
          text: "Une huile qui regarnirait les golfes en trente jours, un lavage quotidien qui ferait tomber les cheveux.",
        },
        {
          icon: Hourglass,
          title: "Ni le temps ni les moyens",
          text: "La personne qui regarde la vidéo ne peut pas vérifier.",
        },
        {
          icon: ShoppingBag,
          title: "Les assistants d'achat répondent à une autre question",
          text: "Ils aident à choisir un produit et ne disent pas ce qui est vrai.",
        },
      ]
    : [
        {
          icon: Megaphone,
          title: "What goes around on social media",
          text: "An oil that regrows a hairline in thirty days, daily washing that makes hair fall out.",
        },
        {
          icon: Hourglass,
          title: "Neither the time nor the means",
          text: "The person watching the video cannot check.",
        },
        {
          icon: ShoppingBag,
          title: "Shopping assistants answer a different question",
          text: "They help choose a product and do not say what is true.",
        },
      ];
}

/** Who did what, and what the prototype is not. */
function teamTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Users,
          title: "Un travail collectif",
          text: "Le positionnement, la marque et le pitch.",
        },
        {
          icon: CodeXml,
          title: "Ma part\u00a0: le prototype",
          text: "L'application, la chaîne de réponse, l'outillage qui vérifie chaque source, l'évaluation et le déploiement.",
        },
        {
          icon: Info,
          title: "Pas un service officiel de Vichy",
          text: "Un prototype étudiant, qui donne une information éducative et jamais un diagnostic médical.",
        },
      ]
    : [
        {
          icon: Users,
          title: "Collective work",
          text: "The positioning, the brand and the pitch.",
        },
        {
          icon: CodeXml,
          title: "My part: the prototype",
          text: "The app, the answer pipeline, the tooling that verifies every source, the evaluation and the deployment.",
        },
        {
          icon: Info,
          title: "Not an official Vichy service",
          text: "A student prototype, which gives educational information and never a medical diagnosis.",
        },
      ];
}

/**
 * Dedicated project page for Get to the Root (/projets/get-to-the-root): a
 * science-only hair loss fact-checker, prototype of group 10 at the HEC Paris
 * x L'Oréal Dermatological Beauty bootcamp (brand: Vichy Dercos). Team of
 * nine; Loïc built the prototype. Public site, private repository.
 *
 * The page wears the product's design (theme "gttr" in index.css, visuals in
 * GttrFigures). It must keep saying two things plainly: this is a student
 * prototype, not an official Vichy service, and the fact-checks are drafts
 * until a dermatologist signs them.
 */
export function ProjectGetToTheRootPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir le site" : "Open the site"}
      appUrl="https://gettotheroot.fr/"
      hero={<GttrHero fr={fr} />}
      eyebrow={fr ? "Projet · bootcamp HEC Paris × L'Oréal" : "Project · HEC Paris × L'Oréal bootcamp"}
      title="Get to the Root"
      tags={["FastAPI", "React", "TypeScript", "Claude Haiku + Sonnet", "RAG", "fastembed (ONNX)", "Docker", "GitHub Actions"]}
      tagline={
        fr
          ? "Un vérificateur d'affirmations sur la chute de cheveux, fondé uniquement sur des études publiées."
          : "A hair loss fact-checker built only on published studies."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception et développement du prototype" },
              { label: "Période", value: "Décembre 2026, en équipe de 9" },
              { label: "Contexte", value: "Bootcamp HEC Paris × L'Oréal Dermatological Beauty, marque Vichy Dercos" },
              { label: "État", value: "Prototype en ligne, fiches en attente de relecture par un dermatologue" },
            ]
          : [
              { label: "Role", value: "Design and build of the prototype" },
              { label: "Period", value: "December 2026, team of 9" },
              { label: "Context", value: "HEC Paris × L'Oréal Dermatological Beauty bootcamp, brand Vichy Dercos" },
              { label: "Status", value: "Prototype online, fact-checks awaiting review by a dermatologist" },
            ]
      }
      stats={
        fr
          ? [
              { value: "47", label: "fiches dans une bibliothèque fermée" },
              { value: "160", label: "sources publiées" },
              { value: "61/61", label: "bons verdicts sur notre jeu de test" },
              { value: "2,1\u00a0s", label: "temps de réponse médian" },
            ]
          : [
              { value: "47", label: "cards in a closed library" },
              { value: "160", label: "published sources" },
              { value: "61/61", label: "right verdicts on our own test set" },
              { value: "2.1\u00a0s", label: "median response time" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Des affirmations que l'on ne peut pas vérifier seul",
                lead: "Get to the Root est notre réponse au défi «\u00a0accompagnement et éducation personnalisés\u00a0» du bootcamp.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "La réponse arrive en commentaire, sous la vidéo",
                lead: "Une IA rédige la réponse, uniquement à partir d'une bibliothèque fermée de vérifications construite sur des études publiées.",
                figure: (
                  <div className="max-w-[1264px] space-y-6">
                    <GttrDemoVideo fr />
                    <GttrJourney fr />
                  </div>
                ),
              },
              {
                title: "Derrière le commentaire, une plateforme",
                lead: "Le commentaire mène au Lab et à ses trois postes, en français et en anglais, sur ordinateur comme sur téléphone.",
                figure: <GttrStations fr />,
              },
              {
                title: "Le pari marketing\u00a0: gagner la confiance avant la vente",
                lead: "L'inquiétude naît sur les réseaux sociaux, et c'est là que la marque répond. Elle y cherche d'abord de la crédibilité, les ventes viennent après.",
                figure: (
                  <div className="space-y-4">
                    <Sheet>
                      <StepLine steps={insightSteps(true)} />
                    </Sheet>
                    <TileGrid tiles={brandTiles(true)} />
                  </div>
                ),
              },
              {
                title: "Un travail d'équipe, et ma part",
                lead: "Get to the Root est le projet du groupe 10, neuf étudiants, préparé pour le pitch final du 11 décembre 2026.",
                figure: <TileGrid tiles={teamTiles(true)} />,
              },
            ]
          : [
              {
                title: "Claims the viewer cannot check alone",
                lead: "Get to the Root is our answer to the bootcamp's \"personalized support and education\" challenge.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "The answer comes as a comment, under the video",
                lead: "An AI writes the reply, only from a closed library of fact-checks built on published studies.",
                figure: (
                  <div className="max-w-[1264px] space-y-6">
                    <GttrDemoVideo fr={false} />
                    <GttrJourney fr={false} />
                  </div>
                ),
              },
              {
                title: "Behind the comment, a platform",
                lead: "The comment leads to the Lab and its three stations, in English and French, on desktop and on a phone.",
                figure: <GttrStations fr={false} />,
              },
              {
                title: "The marketing bet: earn trust before the sale",
                lead: "The worry starts on social media, so that is where the brand answers. It looks for credibility first, and sales come later.",
                figure: (
                  <div className="space-y-4">
                    <Sheet>
                      <StepLine steps={insightSteps(false)} />
                    </Sheet>
                    <TileGrid tiles={brandTiles(false)} />
                  </div>
                ),
              },
              {
                title: "A team project, and my part",
                lead: "Get to the Root is the project of group 10, nine students, prepared for the final pitch of 11 December 2026.",
                figure: <TileGrid tiles={teamTiles(false)} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Le verdict est copié depuis la fiche",
                lead: "Le modèle de langage lit l'affirmation, choisit la fiche et formule deux phrases. Le reste est copié depuis la fiche par du code.",
                figure: <GttrPipeline fr />,
              },
              {
                title: "Le RAG\u00a0: retrouver la bonne fiche",
                lead: "Chaque fiche est indexée sous plusieurs textes courts\u00a0: l'affirmation, son explication et surtout ses alias. La recherche propose trois fiches, et le second modèle dit laquelle traite l'affirmation, ou aucune.",
                figure: <GttrRetrieval fr />,
              },
              {
                title: "Une bibliothèque fermée, sourcée, encore en brouillon",
                lead: "Toutes les fiches restent des brouillons tant qu'un dermatologue ne les a pas signées\u00a0: c'est la principale limite du prototype, et elle est écrite telle quelle.",
                figure: (
                  <div className="space-y-6">
                    <GttrVerdictSplit fr />
                    <GttrPlatformShots fr />
                  </div>
                ),
              },
              {
                title: "Une fiabilité mesurée, des limites écrites",
                lead: "75 affirmations passent dans la vraie chaîne, et le panneau «\u00a0Fiabilité\u00a0» du site n'affiche que le résultat de ce passage.",
                figure: (
                  <>
                    <GttrScores fr />
                    <FigureNote icon={TriangleAlert}>
                      Un score parfait sur un jeu écrit par les auteurs des fiches est un contrôle de non-régression,
                      pas une preuve de généralisation&nbsp;: la suite logique est un jeu écrit par des tiers.
                    </FigureNote>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The verdict is copied from the card",
                lead: "The language model reads the claim, picks the card and words two sentences. The rest is copied from the card by code.",
                figure: <GttrPipeline fr={false} />,
              },
              {
                title: "The RAG: finding the right card",
                lead: "Each card is indexed under several short texts: the claim, its explanation and above all its aliases. The search returns three cards, and the second model says which one addresses the claim, or none.",
                figure: <GttrRetrieval fr={false} />,
              },
              {
                title: "A closed, sourced library, still in draft",
                lead: "Every card stays a draft until a dermatologist signs it: that is the main limit of the prototype, and it is written down as such.",
                figure: (
                  <div className="space-y-6">
                    <GttrVerdictSplit fr={false} />
                    <GttrPlatformShots fr={false} />
                  </div>
                ),
              },
              {
                title: "Reliability measured, limits written down",
                lead: "75 claims go through the real pipeline, and the site's \"Reliability\" panel displays the result of that run and nothing else.",
                figure: (
                  <>
                    <GttrScores fr={false} />
                    <FigureNote icon={TriangleAlert}>
                      A perfect score on a set written by the authors of the cards is a regression check, not proof of
                      generalisation: the logical next step is a set written by third parties.
                    </FigureNote>
                  </>
                ),
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Cpu,
                title: "Deux modèles Claude, une recherche locale",
                points: [
                  "Le petit modèle extrait l'affirmation, qui sert de requête, sans le bruit du commentaire brut.",
                  "Si l'affirmation dit l'opposé de la fiche, le verdict est inversé par du code.",
                  "Embeddings all-MiniLM-L6-v2 en ONNX sur le serveur\u00a0: une image Docker d'environ 0,5\u00a0Go au lieu de 3.",
                  "Recherche exacte, sans base vectorielle ni index approché à cette taille.",
                ],
              },
              {
                icon: CircleHelp,
                title: "Abstention et signaux d'alerte",
                points: [
                  "Le seuil d'abstention s'applique à la similarité brute.",
                  "Chute brutale ou par plaques, douleur ou cicatrices du cuir chevelu, enfant, chimiothérapie, grossesse\u00a0: jamais de verdict.",
                  "Ces situations sont repérées par le modèle et par des règles de mots-clés indépendantes.",
                ],
              },
              {
                icon: FileCheck2,
                title: "Chaque source est vérifiée",
                points: [
                  "Des résumés PubMed et des pages de l'American Academy of Dermatology, avec l'extrait téléchargé.",
                  "Un script vérifie que l'identifiant PubMed existe, que le titre et l'année correspondent.",
                  "Le chatbot a un second index de 501 passages\u00a0: contenus relus par les pairs ou recommandations, sans aucune source non vérifiée.",
                ],
              },
              {
                icon: ListChecks,
                title: "Un jeu de test en cinq familles",
                points: [
                  "57 affirmations couvertes, écrites comme sur les réseaux, 4 formulées à l'envers, 5 hors bibliothèque, 4 hors sujet, 5 signaux d'alerte.",
                  "Un modèle séparé vérifie que tout ce qu'une réponse affirme figure dans la fiche citée\u00a0: 61 sur 61.",
                  "Chaque citation appartient à la fiche et a un extrait vérifié\u00a0: 61 sur 61.",
                ],
              },
              {
                icon: Presentation,
                title: "Démonstration devant un jury, puis site public",
                points: [
                  "Les trois reels partent en direct\u00a0; sans verdict au bout de 6 secondes, un vrai passage précédent est rejoué et signalé comme tel.",
                  "Un conteneur derrière Traefik sur un serveur partagé, une image construite par GitHub Actions, 57 tests sans appel à un modèle.",
                  "Limite de débit par adresse, plafond de dépense par jour, longueur des questions bornée.",
                  "Le journal ne garde ni l'adresse IP ni le texte brut.",
                ],
              },
            ]
          : [
              {
                icon: Cpu,
                title: "Two Claude models, one local search",
                points: [
                  "The small model extracts the claim, which serves as the query, without the noise of the raw comment.",
                  "If the claim says the opposite of the card, the verdict is flipped by code.",
                  "all-MiniLM-L6-v2 embeddings in ONNX on the server: a Docker image of about 0.5\u00a0GB instead of 3.",
                  "An exact search, with no vector database and no approximate index at this size.",
                ],
              },
              {
                icon: CircleHelp,
                title: "Abstention and warning signs",
                points: [
                  "The abstention threshold applies to the raw similarity.",
                  "Sudden or patchy loss, scalp pain or scarring, a child, chemotherapy, pregnancy: never a verdict.",
                  "These situations are caught by the model and by independent keyword rules.",
                ],
              },
              {
                icon: FileCheck2,
                title: "Every source is verified",
                points: [
                  "PubMed abstracts and pages of the American Academy of Dermatology, with the downloaded excerpt.",
                  "A script checks that the PubMed identifier resolves and that the title and year match.",
                  "The chatbot has a second index of 501 passages: peer-reviewed content or guidelines, with no unverified source.",
                ],
              },
              {
                icon: ListChecks,
                title: "A test set in five families",
                points: [
                  "57 covered claims, written the way people post, 4 phrased the other way round, 5 outside the library, 4 off topic, 5 warning signs.",
                  "A separate model checks that everything a reply states is in the cited card: 61 of 61.",
                  "Each citation belongs to the card and has a verified excerpt: 61 of 61.",
                ],
              },
              {
                icon: Presentation,
                title: "A demo in front of a jury, then a public site",
                points: [
                  "The three reels run live; with no verdict after 6 seconds, an earlier real run is replayed and labelled as such.",
                  "One container behind Traefik on a shared server, an image built by GitHub Actions, 57 tests that call no model.",
                  "A rate limit per address, a daily spending cap, a bounded question length.",
                  "The log keeps neither the IP address nor the raw text.",
                ],
              },
            ]
      }
    />
  );
}
