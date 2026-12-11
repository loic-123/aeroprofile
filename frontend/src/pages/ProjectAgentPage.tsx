import {
  CalendarDays,
  FolderSearch,
  GitMerge,
  GitPullRequest,
  Hand,
  KeyRound,
  Mail,
  MessageCircle,
  Plug,
  RefreshCw,
  Sunrise,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { FigureNote, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import {
  AgentChat,
  AgentComparison,
  AgentLevels,
  AgentLoop,
  AgentSovereign,
  AgentStages,
} from "../components/portfolio/AgentFigures";

interface Props {
  onBack: () => void;
}

/** What it does day to day, one tile per job, with the rule it follows. */
function tiles(fr: boolean): Tile[] {
  const ask = { chipTone: "accent" as const, chipIcon: Hand };
  return fr
    ? [
        {
          icon: MessageCircle,
          title: "Prépare mes réponses WhatsApp",
          text: "Quelqu'un m'écrit : la réponse arrive rédigée dans mon style. En groupe, seulement si l'on me nomme.",
          chip: "envoi après mon oui",
          ...ask,
        },
        {
          icon: Mail,
          title: "Surveille mes mails",
          text: "Il signale ce qui compte et prépare le brouillon, avec ma signature.",
          chip: "envoi après mon oui",
          ...ask,
        },
        {
          icon: CalendarDays,
          title: "Tient mon agenda",
          text: "Tous mes agendas sont lus avant d'accepter un horaire. Il y ajoute mes événements.",
          chip: "libre",
        },
        {
          icon: Sunrise,
          title: "Brief à 7 h 30",
          text: "Le programme du jour, les rappels et ce qui attend ma réponse.",
          chip: "libre",
        },
        {
          icon: GitPullRequest,
          title: "Travaille sur mes 56 dépôts",
          text: "Il trouve le bon dépôt, prépare la branche et sa pull request.",
          chip: "fusion après mon oui",
          ...ask,
        },
        {
          icon: FolderSearch,
          title: "Retrouve et lit pour moi",
          text: "Un fichier de mon Drive, mon entraînement, une note vocale, un groupe à résumer.",
          chip: "libre",
        },
      ]
    : [
        {
          icon: MessageCircle,
          title: "Drafts my WhatsApp replies",
          text: "Someone writes to me: the reply arrives drafted in my style. In a group, only when I am named.",
          chip: "sent after my yes",
          ...ask,
        },
        {
          icon: Mail,
          title: "Watches my inbox",
          text: "It flags what matters and prepares the draft, with my signature.",
          chip: "sent after my yes",
          ...ask,
        },
        {
          icon: CalendarDays,
          title: "Keeps my calendar",
          text: "All my calendars are read before a time is accepted. It adds my events.",
          chip: "free",
        },
        {
          icon: Sunrise,
          title: "Brief at 7:30",
          text: "The day's schedule, the reminders and what is waiting for my answer.",
          chip: "free",
        },
        {
          icon: GitPullRequest,
          title: "Works on my 56 repositories",
          text: "It finds the right repository, prepares the branch and its pull request.",
          chip: "merged after my yes",
          ...ask,
        },
        {
          icon: FolderSearch,
          title: "Finds and reads for me",
          text: "A file in my Drive, my training, a voice note, a group to summarise.",
          chip: "free",
        },
      ];
}

/**
 * Dedicated project page for the proactive agent (/projets/agent): a personal
 * assistant driven from WhatsApp, running on Loïc's own server. Started while
 * Anthropic's Claude Duet was still a waitlisted preview; Duet left preview on
 * 10 December 2026 in 150+ countries, the EEA, the UK and Switzerland excluded.
 *
 * Keep this page in step with the agent's repository (read-only source):
 * what is in service, the executors, the counts of tests and decisions. Last
 * aligned on 11 December 2026, in the evening (AP_PHASE full, 441 tests, 63
 * decisions, numbered up to D65; Drive and Intervals.icu readers, D59 and D61;
 * a time-only reply to named contacts leaves after ten silent minutes, D64).
 *
 * Personal data behind everything: no link, no repository, no capture. The
 * page never names the people or groups the agent listens to, and it states
 * the rollout stage: the last one, acting after approval (said to be in
 * service by the owner on 10 December 2026, for the next morning).
 */
export function ProjectAgentPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Données personnelles : pas de démo publique" : "Personal data: no public demo"}
      aside={<AgentChat fr={fr} />}
      eyebrow={fr ? "Projet · mon assistant personnel" : "Project · my personal assistant"}
      title="Agent proactif"
      tags={["Python", "Claude Code (headless)", "MCP", "WhatsApp", "GitHub API", "Gmail API", "Google Calendar API", "Google Drive API", "Whisper", "Docker", "pytest"]}
      tagline={
        fr
          ? "Mon Jarvis : il tourne en continu sur mon serveur, prépare le travail qu'on me demande sur WhatsApp et n'agit qu'après mon accord."
          : "My own Jarvis: it runs around the clock on my server, prepares the work people ask of me on WhatsApp and only acts after my approval."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conçu et développé en solo, avec Claude Code" },
              { label: "Période", value: "Depuis décembre 2026" },
              { label: "État", value: "En service" },
            ]
          : [
              { label: "Role", value: "Designed and built solo, with Claude Code" },
              { label: "Period", value: "Since December 2026" },
              { label: "Status", value: "In service" },
            ]
      }
      stats={
        fr
          ? [
              { value: "24 h/24", label: "sur mon propre serveur" },
              { value: "0", label: "clé capable d'agir entre les mains du modèle" },
              { value: "441", label: "tests de bout en bout, sans réseau" },
              { value: "63", label: "décisions de conception consignées" },
            ]
          : [
              { value: "24/7", label: "on my own server" },
              { value: "0", label: "keys that can act in the model's hands" },
              { value: "441", label: "end-to-end tests, with no network" },
              { value: "63", label: "design decisions on record" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Ce qu'il fait au quotidien",
                lead: "Six tâches qu'il prend en charge. Ce qui sort de chez moi attend mon oui.",
                figure: <TileGrid tiles={tiles(true)} />,
              },
              {
                title: "Le parcours d'une demande",
                lead: "Quatre temps, deux conteneurs. Le modèle prépare, le code exécute, et je décide entre les deux.",
                figure: <AgentLoop fr />,
              },
              {
                title: "Rien d'important sans mon accord",
                lead: "Chaque action appartient à l'un de trois niveaux. Celle qui ne figure dans aucune liste est interdite.",
                figure: (
                  <>
                    <AgentLevels fr />
                    <FigureNote icon={Hand}>
                      Une seule exception, que j'ai décidée&nbsp;: pour quelques proches que je nomme, une réponse qui ne
                      donne qu'un jour ou une heure part seule après dix minutes sans réaction de ma part.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "Une solution souveraine",
                lead: "Tout tourne sur un serveur que j'administre, transcription des vocaux comprise. Une seule chose en sort.",
                figure: <AgentSovereign fr />,
              },
              {
                title: "Face à Claude Duet et à Meta Muse",
                lead: "J'ai commencé le mien quand Duet était encore sur liste d'attente. Duet n'est toujours pas disponible en France ; Muse l'est, mais ne lit pas ce qu'on m'écrit et n'y répond pas à ma place.",
                figure: <AgentComparison fr />,
              },
              {
                title: "Une mise en service par paliers",
                lead: "Un agent qui écrit à ma place ne se branche pas d'un coup. Chaque palier a été ma décision, pas un réglage que l'agent peut changer.",
                figure: <AgentStages fr />,
              },
            ]
          : [
              {
                title: "What it does day to day",
                lead: "Six jobs it takes on. Whatever leaves my hands waits for my yes.",
                figure: <TileGrid tiles={tiles(false)} />,
              },
              {
                title: "The path of a request",
                lead: "Four beats, two containers. The model prepares, code acts, and I decide in between.",
                figure: <AgentLoop fr={false} />,
              },
              {
                title: "Nothing that matters without my approval",
                lead: "Every action belongs to one of three levels. One that appears on no list is forbidden.",
                figure: (
                  <>
                    <AgentLevels fr={false} />
                    <FigureNote icon={Hand}>
                      One exception, which I decided myself: for a few relatives I name, a reply that only gives a day or
                      a time leaves on its own after ten minutes without a reaction from me.
                    </FigureNote>
                  </>
                ),
              },
              {
                title: "A sovereign setup",
                lead: "Everything runs on a server I administer, voice transcription included. One thing leaves it.",
                figure: <AgentSovereign fr={false} />,
              },
              {
                title: "Next to Claude Duet and Meta Muse",
                lead: "I started mine while Duet was still a waitlisted preview. Duet is still not available in France; Muse is, but it does not read what people write to me, nor reply for me.",
                figure: <AgentComparison fr={false} />,
              },
              {
                title: "A rollout in stages",
                lead: "An agent that writes on my behalf is not switched on in one go. Each stage was my decision, not a setting the agent can change.",
                figure: <AgentStages fr={false} />,
              },
            ]
      }
      technicalLead={
        fr ? "Quatre choix techniques qui rendent l'ensemble sûr." : "Four technical choices that make the whole thing safe."
      }
      hood={
        fr
          ? [
              {
                icon: KeyRound,
                title: "Le modèle ne détient aucune clé capable d'agir",
                points: [
                  "Claude tourne dans un bac à sable : ni shell, ni web, son seul jeton.",
                  "Tout effet passe par l'orchestrateur, du code Python déterministe.",
                  "Un message qui cherche à le manipuler ne lui donne rien pour agir.",
                ],
              },
              {
                icon: GitMerge,
                title: "Exécuter exactement ce qui a été validé",
                points: [
                  "Fusion verrouillée sur le commit exact que j'ai approuvé.",
                  "Un oui ne vaut que pour la question qui vient d'être posée.",
                  "L'arrêt d'urgence est relu avant chaque effet.",
                ],
              },
              {
                icon: RefreshCw,
                title: "Tenir tout seul, sans rien laisser traîner",
                points: [
                  "Il repart seul après un redémarrage et retrouve les demandes en attente.",
                  "État chiffré, journaux sans le contenu des messages.",
                  "441 tests rejouent des scénarios complets ; 63 décisions consignées.",
                ],
              },
              {
                icon: Plug,
                title: "Branché sur mes connecteurs MCP",
                points: [
                  "L'archive WhatsApp, en lecture seule, et la mémoire partagée.",
                  "Les notes vocales sont transcrites sur le serveur.",
                  "La banque est hors de portée : son connecteur n'est sur aucun réseau que l'agent peut joindre.",
                ],
              },
            ]
          : [
              {
                icon: KeyRound,
                title: "The model holds no key that can act",
                points: [
                  "Claude runs in a sandbox: no shell, no web, only its own token.",
                  "Anything with an effect goes through the orchestrator, deterministic Python code.",
                  "A message that tries to manipulate it gives it nothing to act with.",
                ],
              },
              {
                icon: GitMerge,
                title: "Doing exactly what was approved",
                points: [
                  "The merge is locked on the exact commit I approved.",
                  "A yes only counts for the question that was just asked.",
                  "The emergency stop is re-read before every effect.",
                ],
              },
              {
                icon: RefreshCw,
                title: "Running on its own, leaving nothing lying around",
                points: [
                  "It comes back by itself after a restart and finds the pending requests again.",
                  "Encrypted state, logs without the content of messages.",
                  "441 tests replay full scenarios; 63 decisions on record.",
                ],
              },
              {
                icon: Plug,
                title: "Plugged into my MCP connectors",
                points: [
                  "The WhatsApp archive, read-only, and the shared memory.",
                  "Voice notes are transcribed on the server.",
                  "The bank is out of reach: its connector sits on no network the agent can join.",
                ],
              },
            ]
      }
    />
  );
}
