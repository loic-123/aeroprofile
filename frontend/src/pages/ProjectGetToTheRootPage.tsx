import {
  CircleHelp,
  CodeXml,
  Cpu,
  FileCheck2,
  Hourglass,
  Info,
  ListChecks,
  Megaphone,
  MessagesSquare,
  Presentation,
  Search,
  ShieldCheck,
  ShoppingBag,
  TriangleAlert,
  Users,
  ZoomIn,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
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
          title: "Impossible à vérifier",
          text: "La personne qui regarde la vidéo n'a ni le temps ni les moyens de le faire.",
        },
        {
          icon: ShoppingBag,
          title: "Les assistants d'achat répondent à une autre question",
          text: "Ils aident à choisir un produit, pas à comprendre ce qui est vrai.",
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
          title: "No way to check",
          text: "The person watching the video has neither the time nor the means to do it.",
        },
        {
          icon: ShoppingBag,
          title: "Shopping assistants answer a different question",
          text: "They help you choose a product, not understand what is true.",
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
          text: "De la première ligne à la mise en ligne\u00a0: l'application, la chaîne de réponse, l'outillage qui vérifie chaque source, l'évaluation et le déploiement.",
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
          text: "From the first line to going live: the app, the answer pipeline, the tooling that verifies every source, the evaluation and the deployment.",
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
                title: "Les affirmations circulent plus vite que les études",
                lead: "Get to the Root aide à comprendre ce qui est vrai. C'est notre réponse au défi «\u00a0accompagnement et éducation personnalisés\u00a0» du bootcamp.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "Une réponse là où la question se pose",
                lead: "La réponse est rédigée par une IA, mais uniquement à partir d'une bibliothèque fermée de vérifications, construite sur des études publiées.",
                figure: (
                  <div className="max-w-[1264px] space-y-6">
                    <GttrDemoVideo fr />
                    <GttrJourney fr />
                  </div>
                ),
              },
              {
                title: "Derrière le commentaire, une plateforme",
                lead: "Le commentaire est la porte d'entrée. Il mène au Lab et à ses trois postes, en français et en anglais, sur ordinateur comme sur téléphone.",
                figure: (
                  <>
                    <GttrStations fr />
                    <FigureNote icon={ZoomIn}>
                      Vérifier est un chatbot sur la même bibliothèque, que La science expose fiche par fiche. Choisir
                      un poste fait avancer la vue vers lui, jusqu'au gros plan qui ouvre l'espace.
                    </FigureNote>
                  </>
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
                title: "Claims travel faster than studies",
                lead: "Get to the Root helps you understand what is true. It is our answer to the bootcamp's \"personalized support and education\" challenge.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "An answer where the question comes up",
                lead: "The reply is written by an AI, but only from a closed library of fact-checks built on published studies.",
                figure: (
                  <div className="max-w-[1264px] space-y-6">
                    <GttrDemoVideo fr={false} />
                    <GttrJourney fr={false} />
                  </div>
                ),
              },
              {
                title: "Behind the comment, a platform",
                lead: "The comment is the way in. It leads to the Lab and its three stations, in English and French, on desktop and on a phone.",
                figure: (
                  <>
                    <GttrStations fr={false} />
                    <FigureNote icon={ZoomIn}>
                      Fact-check is a chatbot on the same library, which The science lays out card by card. Choosing a
                      station moves the view towards it, up to the close-up that opens the space.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "A team project, and my part",
                lead: "Get to the Root is the project of group 10, nine students, prepared for the final pitch of 11 December 2026.",
                figure: <TileGrid tiles={teamTiles(false)} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "Comment une réponse est produite, d'où elle vient et comment elle est mesurée."
          : "How an answer is produced, where it comes from and how it is measured."
      }
      technical={
        fr
          ? [
              {
                title: "Un verdict ne peut pas être inventé",
                lead: "Le modèle de langage n'écrit jamais le verdict\u00a0: il lit l'affirmation, choisit la fiche et formule deux phrases. Le reste est copié depuis la fiche par du code.",
                figure: <GttrPipeline fr />,
              },
              {
                title: "Le RAG, vu de près",
                lead: "Chaque fiche est indexée sous plusieurs textes courts\u00a0: l'affirmation, son explication et surtout ses alias. Les embeddings assurent le rappel, pas la décision.",
                figure: <GttrRetrieval fr />,
              },
              {
                title: "Une bibliothèque fermée, sourcée, encore en brouillon",
                lead: "47 fiches et 160 sources publiées. Toutes les fiches restent des brouillons tant qu'un dermatologue ne les a pas signées\u00a0: c'est la principale limite du prototype, et elle est écrite telle quelle.",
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
                title: "A verdict cannot be made up",
                lead: "The language model never writes the verdict: it reads the claim, picks the card and words two sentences. The rest is copied from the card by code.",
                figure: <GttrPipeline fr={false} />,
              },
              {
                title: "The RAG, up close",
                lead: "Each card is indexed under several short texts: the claim, its explanation and above all its aliases. Embeddings handle recall, not the decision.",
                figure: <GttrRetrieval fr={false} />,
              },
              {
                title: "A closed, sourced library, still in draft",
                lead: "47 cards and 160 published sources. Every card stays a draft until a dermatologist signs it: that is the main limit of the prototype, and it is written down as such.",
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
                title: "Deux modèles Claude se partagent le travail",
                points: [
                  "Un petit modèle, rapide, extrait l'affirmation\u00a0; un second rédige.",
                  "Le second reçoit les trois meilleures fiches et dit laquelle traite vraiment l'affirmation, ou aucune.",
                  "Si l'affirmation dit l'opposé de la fiche, c'est le code qui inverse le verdict.",
                ],
              },
              {
                icon: Search,
                title: "Une recherche locale et exacte",
                points: [
                  "Embeddings all-MiniLM-L6-v2 exécutés en ONNX sur le serveur\u00a0: une image Docker d'environ 0,5\u00a0Go au lieu de 3.",
                  "Vecteurs normalisés, produit scalaire, recherche exacte\u00a0: ni base vectorielle ni index approché à cette taille.",
                  "La requête est l'affirmation extraite à l'étape 1, pas le commentaire brut et le bruit du langage des réseaux.",
                ],
              },
              {
                icon: MessagesSquare,
                title: "Le chatbot, sur un second index",
                points: [
                  "Les extraits des 160 sources, en fenêtres de 110 mots avec 25 mots de recouvrement\u00a0: 501 passages.",
                  "Le bonus dépend du type d'étude, et une même source ne fournit pas plus de deux passages.",
                  "Seuls les contenus relus par les pairs ou issus de recommandations sont utilisés.",
                ],
              },
              {
                icon: CircleHelp,
                title: "Savoir dire «\u00a0on ne sait pas\u00a0»",
                points: [
                  "Sous le seuil de proximité, appliqué à la similarité brute\u00a0: «\u00a0pas encore d'information validée\u00a0», jamais de réponse improvisée.",
                  "Chute brutale ou par plaques, douleur ou cicatrices du cuir chevelu, enfant, chimiothérapie, grossesse\u00a0: jamais de verdict.",
                  "Un seul message fixe, «\u00a0consultez un médecin\u00a0», repéré à la fois par le modèle et par des règles de mots-clés indépendantes.",
                ],
              },
              {
                icon: FileCheck2,
                title: "Chaque source est vérifiée",
                points: [
                  "Des résumés PubMed et des pages de l'American Academy of Dermatology, avec l'extrait réellement téléchargé.",
                  "Un script vérifie que l'identifiant PubMed existe, que le titre et l'année correspondent.",
                  "Une source non vérifiée n'est jamais utilisée par le chatbot.",
                ],
              },
              {
                icon: ListChecks,
                title: "Un jeu de test en cinq familles",
                points: [
                  "57 affirmations couvertes par la bibliothèque, écrites comme sur les réseaux, 4 formulées à l'envers, 5 hors bibliothèque, 4 hors sujet, 5 signaux d'alerte.",
                  "Un modèle séparé vérifie que tout ce qu'une réponse affirme figure dans la fiche citée\u00a0: 61 sur 61.",
                  "Chaque citation doit appartenir à la fiche et avoir un extrait vérifié\u00a0: 61 sur 61.",
                ],
              },
              {
                icon: Presentation,
                title: "Tenir pendant une démonstration publique",
                points: [
                  "Devant un jury, rien ne doit dépendre du wifi ni d'une API\u00a0: les trois reels partent toujours en direct.",
                  "Sans verdict au bout de 6 secondes, le résultat d'un vrai passage précédent est rejoué et signalé comme tel.",
                  "Un conteneur derrière Traefik sur un serveur partagé, une image construite par GitHub Actions, 57 tests sans appel à un modèle.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Un site public qui se protège",
                points: [
                  "Limite de débit par adresse, plafond de dépense par jour, longueur des questions bornée.",
                  "Le journal garde l'affirmation normalisée, l'issue et la latence.",
                  "Il ne garde jamais l'adresse IP ni le texte brut.",
                ],
              },
            ]
          : [
              {
                icon: Cpu,
                title: "Two Claude models share the work",
                points: [
                  "A small, fast one extracts the claim; a second one writes.",
                  "The second gets the top three cards and says which one really addresses the claim, or none.",
                  "If the claim says the opposite of the card, code flips the verdict.",
                ],
              },
              {
                icon: Search,
                title: "A local, exact search",
                points: [
                  "all-MiniLM-L6-v2 embeddings run in ONNX on the server: a Docker image of about 0.5\u00a0GB instead of 3.",
                  "Normalised vectors, a dot product, an exact search: no vector database and no approximate index at this size.",
                  "The query is the claim extracted in step 1, not the raw comment and the noise of social-media language.",
                ],
              },
              {
                icon: MessagesSquare,
                title: "The chatbot, on a second index",
                points: [
                  "The excerpts of the 160 sources, in windows of 110 words with a 25-word overlap: 501 passages.",
                  "The bonus depends on the study type, and one source gives at most two passages.",
                  "Only peer-reviewed content or guidelines are used.",
                ],
              },
              {
                icon: CircleHelp,
                title: "Knowing how to say \"we don't know\"",
                points: [
                  "Under the similarity threshold, applied to the raw similarity: \"no validated information yet\", never an improvised answer.",
                  "Sudden or patchy loss, scalp pain or scarring, a child, chemotherapy, pregnancy: never a verdict.",
                  "One fixed message, \"see a doctor\", caught both by the model and by independent keyword rules.",
                ],
              },
              {
                icon: FileCheck2,
                title: "Every source is verified",
                points: [
                  "PubMed abstracts and pages of the American Academy of Dermatology, with the excerpt actually downloaded.",
                  "A script checks that the PubMed identifier resolves and that the title and year match.",
                  "An unverified source is never used by the chatbot.",
                ],
              },
              {
                icon: ListChecks,
                title: "A test set in five families",
                points: [
                  "57 claims covered by the library, written the way people post, 4 phrased the other way round, 5 outside the library, 4 off topic, 5 warning signs.",
                  "A separate model checks that everything a reply states is in the cited card: 61 of 61.",
                  "Each citation must belong to the card and have a verified excerpt: 61 of 61.",
                ],
              },
              {
                icon: Presentation,
                title: "Holding up during a public demo",
                points: [
                  "In front of a jury, nothing may depend on the wifi or on an API: the three reels always run live first.",
                  "With no verdict after 6 seconds, the result of an earlier real run is replayed and labelled as such.",
                  "One container behind Traefik on a shared server, an image built by GitHub Actions, 57 tests that call no model.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "A public site that protects itself",
                points: [
                  "A rate limit per address, a daily spending cap, a bounded question length.",
                  "The log keeps the normalised claim, the outcome and the latency.",
                  "It never keeps the IP address or the raw text.",
                ],
              },
            ]
      }
    />
  );
}
