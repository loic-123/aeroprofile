import {
  BookMarked,
  BookOpen,
  Bot,
  Download,
  FileText,
  FlaskConical,
  Gauge,
  ListChecks,
  MessageCircleQuestion,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Swords,
  Timer,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { FlightAccent } from "../components/portfolio/accents";
import { Block, Zone } from "../components/portfolio/McpDiagrams";
import { Sheet, StepLine, TileGrid, type Tile, type Tone } from "../components/portfolio/ProjectBlocks";

interface Props {
  onBack: () => void;
}

/** What is left without an answer once the live classes are full. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Users,
          title: "Une centaine d'élèves sans solution",
          text: "Motivés, mais sans place dans les cours en direct.",
        },
        {
          icon: FileText,
          title: "Des annales publiques, mais brutes",
          text: "Sans explication ni progression.",
        },
        {
          icon: Smartphone,
          title: "Sur un téléphone, entre deux cours",
          text: "C'est là que des élèves de 13 à 17 ans les consultent.",
        },
      ]
    : [
        {
          icon: Users,
          title: "Around a hundred students with no solution",
          text: "Motivated, but with no seat in the live classes.",
        },
        {
          icon: FileText,
          title: "Past papers are public, but raw",
          text: "No explanations and no progression.",
        },
        {
          icon: Smartphone,
          title: "On a phone, between two lessons",
          text: "That is where students aged 13 to 17 read them.",
        },
      ];
}

/** What the app holds, one tile per idea. */
function appTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: BookOpen,
          title: "202 leçons courtes",
          text: "Le programme complet, sur 6 matières.",
        },
        {
          icon: Gauge,
          title: "Des vidéos, de la 3D, un simulateur",
          text: "51 vidéos, 21 objets 3D et un simulateur d'instruments de bord.",
        },
        {
          icon: ListChecks,
          title: "De vraies questions d'examen",
          text: "1\u00a0824 questions d'annales, de 2015 à 2026, et 479 rédigées par l'équipe pour les leçons que les annales couvrent mal.",
        },
        {
          icon: Timer,
          title: "Un examen blanc et un tuteur IA",
          text: "L'examen est chronométré. Le tuteur répond à partir du cours.",
        },
        {
          icon: Trophy,
          title: "Un jeu, comme dans les applications de langues",
          text: "Points d'expérience, grades, brevets, équipages et défis entre élèves.",
        },
        {
          icon: Download,
          title: "Freemium, sur le web et Android",
          text: "Une partie des leçons est en accès libre, l'abonnement ouvre le reste. Installable (PWA) et publiée sur Google Play.",
        },
      ]
    : [
        {
          icon: BookOpen,
          title: "202 short lessons",
          text: "The full syllabus, across 6 subjects.",
        },
        {
          icon: Gauge,
          title: "Videos, 3D and a simulator",
          text: "51 videos, 21 3D objects and a flight-instrument simulator.",
        },
        {
          icon: ListChecks,
          title: "Real exam questions",
          text: "1,824 past-paper questions, from 2015 to 2026, plus 479 written by the team for lessons the past papers cover poorly.",
        },
        {
          icon: Timer,
          title: "A mock exam and an AI tutor",
          text: "The exam is timed. The tutor answers from the course.",
        },
        {
          icon: Trophy,
          title: "A game layer, as in language apps",
          text: "Experience points, ranks, badges, crews and challenges between students.",
        },
        {
          icon: Download,
          title: "Freemium, on the web and Android",
          text: "Some lessons are free, the subscription unlocks the rest. Installable (PWA) and published on Google Play.",
        },
      ];
}

// ── The path of a question to the AI tutor ─────────────────────────────────

interface TutorCopy {
  steps: { title: string; text: string; label: string }[];
  guards: string;
  refusal: { title: string; note: string };
  cap: { title: string; note: string };
  caption: string;
}

const TUTOR: Record<"fr" | "en", TutorCopy> = {
  fr: {
    steps: [
      { title: "Une question de cours", text: "L'élève la pose au tuteur.", label: "Élève" },
      { title: "Recherche dans le cours", text: "Sur PostgreSQL et pgvector, avec un seuil de distance.", label: "pgvector" },
      { title: "Réponse à partir du cours", text: "Le tuteur répond à partir des extraits retrouvés.", label: "Claude" },
      {
        title: "Sources affichées",
        text: "Celles des extraits retrouvés, jamais celles que le modèle écrit dans sa réponse.",
        label: "Application",
      },
    ],
    guards: "Deux garde-fous",
    refusal: {
      title: "Aucun passage ne passe le seuil",
      note: "Demande refusée localement\u00a0: sans appel au modèle, donc sans coût.",
    },
    cap: {
      title: "Un quota et un coupe-circuit global",
      note: "Ils bornent la dépense\u00a0: le pire scénario de coût est connu à l'avance.",
    },
    caption: "Un RAG d'environ 200 lignes, sans framework, sur PostgreSQL et pgvector.",
  },
  en: {
    steps: [
      { title: "A course question", text: "The student asks the tutor.", label: "Student" },
      { title: "Search in the course", text: "On PostgreSQL and pgvector, with a distance threshold.", label: "pgvector" },
      { title: "Answer from the course", text: "The tutor answers from the retrieved excerpts.", label: "Claude" },
      {
        title: "Sources shown",
        text: "Those of the retrieved excerpts, never the ones the model writes in its answer.",
        label: "App",
      },
    ],
    guards: "Two safeguards",
    refusal: {
      title: "No passage passes the threshold",
      note: "Request refused locally: no model call, therefore no cost.",
    },
    cap: {
      title: "A quota and a global kill switch",
      note: "They cap the spend: the worst-case cost is known in advance.",
    },
    caption: "A RAG of about 200 lines, with no framework, on PostgreSQL and pgvector.",
  },
};

const TUTOR_ICON: LucideIcon[] = [MessageCircleQuestion, Search, Bot, BookMarked];
const TUTOR_TONE: Tone[] = ["muted", "primary", "accent", "primary"];

/** The tutor's answer path, then the two rules that keep it cheap and honest. */
function TutorFlow({ fr }: { fr: boolean }) {
  const c = TUTOR[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <StepLine
        steps={c.steps.map((s, i) => ({
          icon: TUTOR_ICON[i],
          title: s.title,
          text: s.text,
          label: s.label,
          tone: TUTOR_TONE[i],
        }))}
      />
      <Zone label={c.guards} className="mt-9 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
        <div className="grid gap-3 md:grid-cols-2">
          <Block title={c.refusal.title} note={c.refusal.note} />
          <Block title={c.cap.title} note={c.cap.note} />
        </div>
      </Zone>
    </Sheet>
  );
}

/**
 * Dedicated project page for AeroJeune Academy (/projets/academy).
 * The flagship: a paid B2C learning product built and run solo. Repo is
 * private (it holds the business's operations), so the CTA points to the
 * live product. Brand rule from the product repo: figures about the live
 * classes (pass rate, students taught) are never attributed to the app.
 *
 * The results (weekly learners, quiz answers, three weeks for the first
 * version) are the key figures under the header, not a section of their own.
 */
export function ProjectAcademyPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const shot = (file: string, altFr: string, altEn: string) => ({
    src: `/portfolio/${file}.webp`,
    alt: fr ? altFr : altEn,
    width: 540,
    height: 960,
  });

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://academy.aerojeune.fr/"
      visual={<FlightAccent />}
      eyebrow={fr ? "Projet · e-learning gamifié" : "Project · gamified e-learning"}
      title="AeroJeune Academy"
      tags={["React 19", "TypeScript", "FastAPI", "PostgreSQL + pgvector", "Claude (RAG)", "Stripe", "PWA", "Android (TWA)", "Docker"]}
      tagline={
        fr
          ? "«\u00a0Le Duolingo du BIA\u00a0»\u00a0: une application gamifiée pour préparer le brevet d'initiation aéronautique dès 13 ans, conçue, développée et exploitée en solo, avec abonnement payant."
          : "\"Duolingo for the BIA\": a gamified app to prepare the French aviation initiation certificate from age 13, designed, built and run solo, with a paid subscription."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception produit et développement, en solo" },
              { label: "Période", value: "Depuis septembre 2026" },
              { label: "Contexte", value: "AeroJeune, l'entreprise que j'ai co-fondée en 2024" },
              { label: "Statut", value: "En production\u00a0: web, PWA et Google Play (36 pays)" },
            ]
          : [
              { label: "Role", value: "Product design and development, solo" },
              { label: "Period", value: "Since September 2026" },
              { label: "Context", value: "AeroJeune, the company I co-founded in 2024" },
              { label: "Status", value: "In production: web, PWA and Google Play (36 countries)" },
            ]
      }
      stats={
        fr
          ? [
              { value: "250+", label: "apprenants actifs chaque semaine" },
              { value: "25\u00a0000+", label: "réponses aux quiz" },
              { value: "202", label: "leçons, sur 6 matières" },
              { value: "3", label: "semaines pour définir et développer la première version" },
            ]
          : [
              { value: "250+", label: "weekly active learners" },
              { value: "25,000+", label: "quiz answers" },
              { value: "202", label: "lessons, across 6 subjects" },
              { value: "3", label: "weeks to define and build the first version" },
            ]
      }
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        shot("academy-seance", "Écran d'accueil : la séance du jour et la progression par matière", "Home screen: today's session and progress per subject"),
        shot("academy-qcm", "Question de QCM corrigée avec son explication", "A corrected quiz question with its explanation"),
        shot("academy-simulateur", "Simulateur d'instruments : l'horizon artificiel", "Instrument simulator: the attitude indicator"),
        shot("academy-tuteur", "Tuteur IA répondant à une question de cours", "The AI tutor answering a course question"),
      ]}
      overview={
        fr
          ? [
              {
                title: "262 candidatures pour 163 places",
                lead: "AeroJeune prépare des collégiens et lycéens au BIA avec des cours en direct en petit groupe. Le format fonctionne, mais il ne passe pas à l'échelle.",
                figure: <TileGrid tiles={problemTiles(true)} />,
              },
              {
                title: "Une séance par jour, une vingtaine de minutes",
                lead: "On lit une leçon courte, puis on s'entraîne sur de vraies questions d'examen.",
                figure: <TileGrid tiles={appTiles(true)} />,
              },
            ]
          : [
              {
                title: "262 applications for 163 seats",
                lead: "AeroJeune prepares secondary-school students for the BIA with live small-group classes. The format works, but it does not scale.",
                figure: <TileGrid tiles={problemTiles(false)} />,
              },
              {
                title: "One session a day, about twenty minutes",
                lead: "Read a short lesson, then practise on real exam questions.",
                figure: <TileGrid tiles={appTiles(false)} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "Le tuteur IA en un schéma, puis quatre choix techniques."
          : "The AI tutor in one diagram, then four technical choices."
      }
      technical={
        fr
          ? [
              {
                title: "Un tuteur IA qui ne peut pas inventer ses sources",
                lead: "Le tuteur répond à partir du cours. Si aucun passage n'est retrouvé, le modèle n'est pas appelé.",
                figure: <TutorFlow fr />,
              },
            ]
          : [
              {
                title: "An AI tutor that cannot invent its sources",
                lead: "The tutor answers from the course. If no passage is retrieved, the model is not called.",
                figure: <TutorFlow fr={false} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: Swords,
                title: "Un jeu que le serveur arbitre",
                points: [
                  "Défis entre élèves et batailles d'équipage\u00a0: le client affiche, il ne décide ni du score ni du vainqueur.",
                  "Les batailles se jouent en différé, sans exiger deux adolescents connectés au même instant.",
                  "Les utilisateurs sont mineurs\u00a0: signalement et blocage entre élèves font partie du produit.",
                ],
              },
              {
                icon: FlaskConical,
                title: "Plusieurs milliers de tests automatisés",
                points: [
                  "Ils couvrent l'API et l'interface.",
                  "La CI enchaîne lint, typage, tests, aller-retour complet des migrations et validation du contenu pédagogique.",
                  "Elle se termine par des déploiements et des retours arrière simulés.",
                ],
              },
              {
                icon: Rocket,
                title: "Un push déploie dès que la CI est verte",
                points: [
                  "Depuis la première version, chaque amélioration part en production dès que les tests passent.",
                  "Les images sont construites en CI, jamais sur le serveur.",
                  "Les fenêtres de déploiement évitent les horaires des cours en direct.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Une conformité pensée pour des mineurs",
                points: [
                  "Âge minimum de 13 ans, accord parental en dessous de 15 ans, connexion sans mot de passe (lien par email ou Google).",
                  "Registre des traitements et analyse d'impact RGPD documentés.",
                  "L'application Android ne vend rien\u00a0: toute offre s'efface quand elle tourne dans le conteneur Play.",
                ],
              },
            ]
          : [
              {
                icon: Swords,
                title: "A game refereed by the server",
                points: [
                  "Challenges between students and crew battles: the client displays, it decides neither the score nor the winner.",
                  "Battles are asynchronous, with no need for two teenagers online at the same moment.",
                  "The users are minors: reporting and blocking between students are part of the product.",
                ],
              },
              {
                icon: FlaskConical,
                title: "Several thousand automated tests",
                points: [
                  "They cover the API and the interface.",
                  "CI chains linting, type checking, tests, a full up-and-down run of the migrations and validation of the teaching content.",
                  "It ends with simulated deployments and rollbacks.",
                ],
              },
              {
                icon: Rocket,
                title: "A push deploys as soon as CI is green",
                points: [
                  "Since the first version, every improvement goes to production as soon as the tests pass.",
                  "Images are built in CI, never on the server.",
                  "Deployment windows avoid the live-class schedule.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Compliance designed for minors",
                points: [
                  "Minimum age of 13, parental consent under 15, passwordless sign-in (email link or Google).",
                  "A documented GDPR processing register and impact assessment.",
                  "The Android app sells nothing: every offer disappears when it runs inside the Play container.",
                ],
              },
            ]
      }
    />
  );
}
