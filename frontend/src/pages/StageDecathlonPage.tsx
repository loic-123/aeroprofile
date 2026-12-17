import {
  Binary,
  Coins,
  FilterX,
  Gavel,
  HelpCircle,
  Info,
  Languages,
  LayoutDashboard,
  ListFilter,
  Merge,
  MessagesSquare,
  PencilLine,
  Rocket,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import {
  FigureNote,
  Sheet,
  StepLine,
  TileGrid,
  type StepItem,
  type Tile,
} from "../components/portfolio/ProjectBlocks";
import { StackCard, type StackGroup } from "../components/portfolio/StageBlocks";
import { pagePath } from "../components/portfolio/routes";

interface Props {
  onBack: () => void;
}

function stack(fr: boolean): StackGroup[] {
  return fr
    ? [
        { label: "Modèles", items: ["Claude 3.7 Sonnet", "Cohere Embed Multilingual v3"] },
        { label: "Accès", items: ["AWS Bedrock"] },
        { label: "Données", items: ["Databricks", "FAISS", "Parquet", "joblib"] },
        { label: "Application", items: ["Python", "Streamlit"] },
        { label: "Déploiement", items: ["Docker", "Kubernetes"] },
      ]
    : [
        { label: "Models", items: ["Claude 3.7 Sonnet", "Cohere Embed Multilingual v3"] },
        { label: "Access", items: ["AWS Bedrock"] },
        { label: "Data", items: ["Databricks", "FAISS", "Parquet", "joblib"] },
        { label: "Application", items: ["Python", "Streamlit"] },
        { label: "Deployment", items: ["Docker", "Kubernetes"] },
      ];
}

/** Why sorting these tickets resists the usual methods. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Shuffle,
          title: "Le même incident, d'autres mots",
          text: "Deux tickets peuvent décrire la même panne sans un seul mot en commun, en français pour l'un et en anglais pour l'autre.",
        },
        {
          icon: HelpCircle,
          title: "Un nombre de thèmes inconnu",
          text: "Personne ne sait d'avance combien de causes il y a, et de nouvelles apparaissent avec le temps.",
        },
        {
          icon: ListFilter,
          title: "Un tri fait à la main",
          text: "Chaque ticket était relu et classé par une personne, avec des métadonnées souvent incomplètes.",
        },
      ]
    : [
        {
          icon: Shuffle,
          title: "The same incident, other words",
          text: "Two tickets can describe the same failure without a single word in common, one in French and the other in English.",
        },
        {
          icon: HelpCircle,
          title: "An unknown number of themes",
          text: "Nobody knows in advance how many causes there are, and new ones appear over time.",
        },
        {
          icon: ListFilter,
          title: "Sorting done by hand",
          text: "Each ticket was read and filed by a person, with metadata that was often incomplete.",
        },
      ];
}

function pipelineSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        { icon: Languages, title: "Enrichir", text: "Traduction et reformulation en un seul appel. Les captures d'écran jointes sont lues par le modèle.", label: "LLM" },
        { icon: Binary, title: "Vectoriser", text: "Un embedding multilingue de 1 024 dimensions par ticket, gardé en cache.", label: "embeddings", tone: "accent" },
        { icon: ListFilter, title: "Présélectionner", text: "Les thèmes les plus proches sont retenus par similarité cosinus.", label: "embeddings", tone: "accent" },
        { icon: Gavel, title: "Décider", text: "Le modèle rattache le ticket à un thème ou en crée un, et écrit pourquoi.", label: "LLM" },
        { icon: Merge, title: "Fusionner", text: "Les thèmes devenus trop proches sont proposés à la fusion, que le modèle valide.", label: "LLM" },
      ]
    : [
        { icon: Languages, title: "Enrich", text: "Translation and rewording in a single call. Attached screenshots are read by the model.", label: "LLM" },
        { icon: Binary, title: "Embed", text: "One 1,024-dimension multilingual embedding per ticket, kept in cache.", label: "embeddings", tone: "accent" },
        { icon: ListFilter, title: "Shortlist", text: "The closest themes are kept by cosine similarity.", label: "embeddings", tone: "accent" },
        { icon: Gavel, title: "Decide", text: "The model attaches the ticket to a theme or creates one, and writes why.", label: "LLM" },
        { icon: Merge, title: "Merge", text: "Themes that have grown too close are put up for merging, which the model validates.", label: "LLM" },
      ];
}

/** V-measure against an expert's labelling, method by method. */
function scoreTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: FilterX,
          title: "60 %",
          big: true,
          text: "au mieux avec une approche lexicale : TF-IDF, puis K-means, clustering hiérarchique ou DBSCAN.",
          chip: "Référence",
          chipTone: "muted",
        },
        {
          icon: Binary,
          title: "70 %",
          big: true,
          text: "avec les embeddings multilingues seuls et un clustering hiérarchique.",
          chip: "Embeddings",
          chipTone: "accent",
        },
        {
          icon: Sparkles,
          title: "85 %",
          big: true,
          text: "avec le pipeline complet, où le modèle de langage décide et justifie.",
          chip: "Pipeline complet",
        },
      ]
    : [
        {
          icon: FilterX,
          title: "60%",
          big: true,
          text: "at best with a lexical approach: TF-IDF, then K-means, hierarchical clustering or DBSCAN.",
          chip: "Baseline",
          chipTone: "muted",
        },
        {
          icon: Binary,
          title: "70%",
          big: true,
          text: "with multilingual embeddings alone and hierarchical clustering.",
          chip: "Embeddings",
          chipTone: "accent",
        },
        {
          icon: Sparkles,
          title: "85%",
          big: true,
          text: "with the full pipeline, where the language model decides and explains.",
          chip: "Full pipeline",
        },
      ];
}

/** What the support team gets on screen. */
function appTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: LayoutDashboard,
          title: "Deux niveaux de lecture",
          text: "Un mode standard pour le support, un mode développeur pour voir les réglages et les métriques.",
        },
        {
          icon: PencilLine,
          title: "Des thèmes modifiables",
          text: "L'équipe corrige un regroupement à la main, et chaque modification est gardée dans un historique.",
        },
        {
          icon: MessagesSquare,
          title: "Un assistant pour interroger",
          text: "On pose une question sur les tickets et leurs thèmes, en langage courant.",
        },
        {
          icon: SlidersHorizontal,
          title: "Des réglages prêts à l'emploi",
          text: "Quatre préréglages de clustering, et le coût de chaque traitement affiché.",
        },
      ]
    : [
        {
          icon: LayoutDashboard,
          title: "Two reading levels",
          text: "A standard mode for support, a developer mode to see the settings and the metrics.",
        },
        {
          icon: PencilLine,
          title: "Themes that can be edited",
          text: "The team corrects a grouping by hand, and every change is kept in a history.",
        },
        {
          icon: MessagesSquare,
          title: "An assistant to ask",
          text: "Ask a question about the tickets and their themes, in plain language.",
        },
        {
          icon: SlidersHorizontal,
          title: "Ready-made settings",
          text: "Four clustering presets, and the cost of each run on display.",
        },
      ];
}

/**
 * Internship page for Decathlon Digital (/parcours/decathlon): sixteen weeks
 * in 2025 on clustering incident tickets by probable cause.
 *
 * Every figure comes from the internship report (IMT Nord Europe, second
 * year of the engineering cycle). The page names neither the in-house
 * platforms the tickets come from nor anyone on the team, gives no volume of
 * incidents, and shows no capture of the application: its screens hold real
 * tickets.
 */
export function StageDecathlonPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backHref={pagePath("journey")}
      backLabel={fr ? "Retour au parcours" : "Back to background"}
      technicalHeading={t("project.under_the_hood")}
      aside={<StackCard title={fr ? "Stack technique" : "Tech stack"} groups={stack(fr)} />}
      eyebrow={fr ? "Stage · NLP et LLM" : "Internship · NLP and LLMs"}
      title="Decathlon Digital"
      tags={["Python", "Claude 3.7 Sonnet", "AWS Bedrock", "Cohere Embed", "FAISS", "Streamlit", "Databricks", "Docker", "Kubernetes"]}
      tagline={
        fr
          ? "Seize semaines dans l'équipe qui développe les outils numériques des équipes produits. J'y ai conçu un pipeline qui regroupe les tickets d'incident par cause probable : les embeddings présélectionnent, un modèle de langage décide et justifie chaque rattachement."
          : "Sixteen weeks in the team that builds the digital tools of the product teams. I designed a pipeline that groups incident tickets by probable cause: embeddings shortlist, a language model decides and explains each assignment."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Data Scientist stagiaire" },
              { label: "Période", value: "Avril à août 2025, 16 semaines" },
              { label: "Entreprise", value: "Decathlon Digital, Lille" },
              { label: "Cadre", value: "IMT Nord Europe, 2e année du cycle ingénieur" },
            ]
          : [
              { label: "Role", value: "Data Scientist intern" },
              { label: "Period", value: "April to August 2025, 16 weeks" },
              { label: "Company", value: "Decathlon Digital, Lille" },
              { label: "Framework", value: "IMT Nord Europe, 2nd year of the engineering cycle" },
            ]
      }
      stats={
        fr
          ? [
              { value: "85 %", label: "de V-measure face à l'étiquetage d'un expert" },
              { value: "+25 pts", label: "par rapport à l'approche lexicale de référence" },
              { value: "−99 %", label: "de temps de traitement par rapport au tri manuel" },
              { value: "1 ct", label: "de dollar environ par ticket traité" },
            ]
          : [
              { value: "85%", label: "V-measure against an expert's labelling" },
              { value: "+25 pts", label: "over the lexical baseline" },
              { value: "−99%", label: "processing time versus manual triage" },
              { value: "1¢", label: "roughly, per ticket processed" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                lead: "Les incidents d'une plateforme interne arrivent sous forme de tickets, rédigés librement. Les regrouper par cause permet de traiter un problème une fois plutôt que ticket par ticket. Le sujet était ouvert : j'ai proposé deux scénarios, et l'équipe a retenu celui-ci.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "Les embeddings présélectionnent, le modèle décide",
                lead: "Comparer des vecteurs ne suffit pas à dire si deux tickets ont la même cause. Les embeddings servent donc à réduire le choix, et c'est le modèle de langage qui tranche, ticket après ticket, en laissant une justification écrite.",
                figure: (
                  <Sheet>
                    <StepLine steps={pipelineSteps(true)} />
                  </Sheet>
                ),
              },
              {
                title: "De 60 % à 85 % de V-measure",
                lead: "Pour mesurer, j'ai demandé à un expert métier d'étiqueter un panel de 259 tickets, puis comparé chaque méthode à son classement.",
                figure: (
                  <>
                    <TileGrid tiles={scoreTiles(true)} />
                    <FigureNote icon={Info}>
                      V-measure : moyenne harmonique de l'homogénéité et de la complétude des groupes par rapport à l'étiquetage de l'expert. Mesuré plus simplement, le pipeline est d'accord avec le tri humain dans 90 % des cas.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Une application pour l'équipe support",
                lead: "Un regroupement n'est utile que si ceux qui traitent les tickets peuvent le lire, le corriger et le questionner. Le pipeline est donc livré avec son application.",
                figure: <TileGrid tiles={appTiles(true)} columns={4} />,
              },
            ]
          : [
              {
                title: "The problem",
                lead: "Incidents on an in-house platform arrive as free-text tickets. Grouping them by cause means dealing with a problem once rather than ticket by ticket. The brief was open: I proposed two scenarios, and the team chose this one.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "Embeddings shortlist, the model decides",
                lead: "Comparing vectors is not enough to say whether two tickets share a cause. So embeddings narrow the choice, and the language model settles it, ticket after ticket, leaving a written reason.",
                figure: (
                  <Sheet>
                    <StepLine steps={pipelineSteps(false)} />
                  </Sheet>
                ),
              },
              {
                title: "From 60% to 85% V-measure",
                lead: "To measure, I asked a domain expert to label a panel of 259 tickets, then compared each method with that labelling.",
                figure: (
                  <>
                    <TileGrid tiles={scoreTiles(false)} />
                    <FigureNote icon={Info}>
                      V-measure: the harmonic mean of the homogeneity and the completeness of the groups against the expert's labelling. Measured more simply, the pipeline agrees with human triage 90% of the time.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "An application for the support team",
                lead: "A grouping is only useful if the people who handle the tickets can read it, correct it and question it. So the pipeline ships with its application.",
                figure: <TileGrid tiles={appTiles(false)} columns={4} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Gavel,
                title: "Pourquoi un modèle de langage décide",
                points: [
                  "Chaque rattachement est enregistré avec sa justification : l'équipe peut lire pourquoi un ticket est là.",
                  "Les thèmes ne sont pas figés. Le modèle en crée un quand aucun ne convient, ce qu'un K-means ne sait pas faire.",
                  "La présélection par embeddings limite ce que le modèle lit, donc le coût de chaque décision.",
                ],
              },
              {
                icon: FilterX,
                title: "Ce que j'ai essayé puis écarté",
                points: [
                  "Les méthodes lexicales, qui plafonnent à 60 % : elles servent de référence.",
                  "CamemBERT en local, pour des incompatibilités d'environnement. Un modèle d'embedding par API l'a remplacé, et il gère le français et l'anglais dans le même espace.",
                  "Un RAG sur la documentation, indexée avec FAISS : aucun gain mesurable, il est donc désactivé par défaut.",
                ],
              },
              {
                icon: Coins,
                title: "Tenir le coût",
                points: [
                  "Traduction et reformulation fusionnées en un seul appel : le coût d'enrichissement est divisé par deux.",
                  "Les textes longs sont résumés avant l'embedding, et tout résultat est mis en cache par empreinte du texte : plus de 50 % de coûts en moins.",
                  "Au total, environ un centime de dollar par ticket, suivi dans l'application.",
                ],
              },
              {
                icon: Rocket,
                title: "Préparer la suite",
                points: [
                  "Conteneur Docker, configuration Kubernetes et guides de déploiement, conçus avec un ML engineer de l'équipe.",
                  "Un second mode de regroupement en deux phases, avec un arbre de fusion des thèmes.",
                  "Deux présentations internes de la méthode aux équipes qui s'en serviront, et un hackathon LLM interne remporté pendant le stage.",
                ],
              },
            ]
          : [
              {
                icon: Gavel,
                title: "Why a language model decides",
                points: [
                  "Every assignment is stored with its reason: the team can read why a ticket is there.",
                  "Themes are not fixed. The model creates one when none fits, which K-means cannot do.",
                  "Shortlisting with embeddings limits what the model reads, and so the cost of each decision.",
                ],
              },
              {
                icon: FilterX,
                title: "What I tried, then dropped",
                points: [
                  "Lexical methods, which top out at 60%: they serve as the baseline.",
                  "CamemBERT run locally, because of environment incompatibilities. An embedding model behind an API replaced it, and it handles French and English in the same space.",
                  "RAG over the documentation, indexed with FAISS: no measurable gain, so it is off by default.",
                ],
              },
              {
                icon: Coins,
                title: "Keeping the cost down",
                points: [
                  "Translation and rewording merged into a single call: the enrichment cost is halved.",
                  "Long texts are summarised before embedding, and every result is cached by a hash of the text: costs down by more than 50%.",
                  "In total, about one cent per ticket, tracked in the application.",
                ],
              },
              {
                icon: Rocket,
                title: "Preparing what comes next",
                points: [
                  "A Docker container, a Kubernetes configuration and deployment guides, designed with an ML engineer on the team.",
                  "A second, two-phase grouping mode, with a merge tree of the themes.",
                  "Two in-house talks on the method for the teams who will use it, and an in-house LLM hackathon won during the internship.",
                ],
              },
            ]
      }
    />
  );
}
