import {
  AudioLines,
  CalendarDays,
  FileSpreadsheet,
  FolderSearch,
  GitMerge,
  GitPullRequest,
  GitPullRequestArrow,
  Globe,
  Hand,
  KeyRound,
  Landmark,
  Mail,
  MessageCircle,
  Plug,
  RefreshCw,
  Route,
  ShieldCheck,
  Smartphone,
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
          text: "Quand quelqu'un m'écrit, la réponse arrive rédigée dans mon style. En groupe, seulement si l'on me nomme.",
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
          text: "Il lit tous mes agendas avant d'accepter un horaire. À ma demande, il ajoute, modifie ou retire un événement, et cherche l'adresse d'un lieu public que je nomme.",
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
          icon: GitPullRequestArrow,
          title: "Relit la pull request d'un autre",
          text: "Il la retrouve sur GitHub. Claude la lit sans pouvoir lancer de code, puis me donne son avis et les risques.",
          chip: "fusion après mon oui",
          ...ask,
        },
        {
          icon: FolderSearch,
          title: "Retrouve et lit pour moi",
          text: "Un fichier de mon Drive, Word et PDF compris, mon entraînement, une note vocale, ou la conversation WhatsApp que je lui désigne, groupe compris.",
          chip: "libre",
        },
        {
          icon: Globe,
          title: "Cherche sur le web",
          text: "Il cherche et lit des pages, sans cliquer ni rien saisir. La recherche ne reçoit que quelques mots de ma demande, rien de privé.",
          chip: "lecture seule",
        },
        {
          icon: FileSpreadsheet,
          title: "Fabrique des fichiers",
          text: "Un PDF, un tableur ou un graphique, envoyé dans ma seule conversation. Claude en décrit le contenu et du code le dessine.",
          chip: "libre",
        },
        {
          icon: Landmark,
          title: "Répond sur mes comptes",
          text: "Il répond à mes questions sur mes soldes et mes dépenses. Du code fait les sommes, sur une base ouverte en lecture seule. Aucun paiement n'est possible.",
          chip: "lecture seule",
        },
        {
          icon: Smartphone,
          title: "M'écrit depuis son propre numéro",
          text: "Ses messages arrivent d'un compte WhatsApp à lui, et je le vois écrire. Il continue de lire par mon compte, et ce qui part en mon nom part du mien.",
          chip: "n'écrit qu'à moi",
        },
        {
          icon: AudioLines,
          title: "Répond en vocal",
          text: "Une réponse peut m'arriver en note vocale, dite par une voix de synthèse qui tourne sur mon serveur. Ce qui attend mon oui reste écrit.",
          chip: "pour moi seul",
        },
      ]
    : [
        {
          icon: MessageCircle,
          title: "Drafts my WhatsApp replies",
          text: "When someone writes to me, the reply arrives drafted in my style. In a group, only when I am named.",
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
          text: "It reads all my calendars before accepting a time. At my request it adds, changes or removes an event, and looks up the address of a public place I name.",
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
          icon: GitPullRequestArrow,
          title: "Reviews someone else's pull request",
          text: "It finds it on GitHub. Claude reads it with no way to run code, then gives me its opinion and the risks.",
          chip: "merged after my yes",
          ...ask,
        },
        {
          icon: FolderSearch,
          title: "Finds and reads for me",
          text: "A file in my Drive, Word and PDF included, my training, a voice note, or the WhatsApp conversation I point it to, groups included.",
          chip: "free",
        },
        {
          icon: Globe,
          title: "Searches the web",
          text: "It searches and reads pages, without clicking or typing anything. The search only receives a few words of my request, nothing private.",
          chip: "read-only",
        },
        {
          icon: FileSpreadsheet,
          title: "Makes files",
          text: "A PDF, a spreadsheet or a chart, sent to my conversation only. Claude describes the content and code draws it.",
          chip: "free",
        },
        {
          icon: Landmark,
          title: "Answers about my accounts",
          text: "It answers my questions about my balances and my spending. Code does the sums, on a database opened read-only. No payment is possible.",
          chip: "read-only",
        },
        {
          icon: Smartphone,
          title: "Writes to me from its own number",
          text: "Its messages come from a WhatsApp account of its own, and I see it typing. It still reads through my account, and anything sent in my name leaves from mine.",
          chip: "writes to me only",
        },
        {
          icon: AudioLines,
          title: "Answers with a voice note",
          text: "A reply can reach me as a voice note, spoken by a synthetic voice that runs on my server. Anything waiting for my yes stays in writing.",
          chip: "for me alone",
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
 * aligned late on 12 December 2026 (AP_PHASE full, 1,766 tests collected by
 * pytest, 91 decisions, numbered up to D94 with D89, D90 and D92 not yet on
 * the main branch). In service since that day: the agent's own WhatsApp
 * account (D79; it only writes to the owner, and the number is never shown),
 * any conversation he points to (D83), the address of a public place for a
 * calendar entry (D84, once the web reading was repaired by D93), a voice
 * note said by a local voice (D85), the review of somebody else's pull
 * request (D86; an unfavourable opinion proposes no merge, D91), blue ticks,
 * typing dots and answers in English (D88). Left out on purpose: Canva (D87),
 * whose account is connected and whose tools are classified, but whose
 * journey is not in the engine yet; D89, D90 and D92. The rule for when a
 * voice note is used was changing that evening, so the page only says that a
 * reply can come as one. The evening recap is gone (D94) and was never on the
 * page. The bank and the owner's home are never named.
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
      title={fr ? "Agent proactif" : "Proactive agent"}
      tags={["Python", "Claude Code (headless)", "MCP", "WhatsApp", "GitHub API", "Gmail API", "Google Calendar API", "Google Drive API", "Playwright MCP", "Whisper", "Piper", "Docker", "pytest"]}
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
              { value: "0", label: "clé capable d'agir entre les mains du modèle" },
              { value: "1 766", label: "tests automatisés, rejoués sans réseau" },
            ]
          : [
              { value: "0", label: "keys that can act in the model's hands" },
              { value: "1,766", label: "automated tests, run with no network" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Ce qu'il fait au quotidien",
                lead: "L'envoi d'un message ou d'un mail et la fusion d'une pull request attendent mon oui.",
                figure: <TileGrid tiles={tiles(true)} />,
              },
              {
                title: "Le parcours d'une demande",
                lead: "Claude prépare dans un conteneur, du code Python exécute dans un autre, et je décide entre les deux.",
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
                lead: "L'agent stocke et traite tout sur un serveur que j'administre, transcription des vocaux et synthèse de sa voix comprises. Seul Claude, par mon abonnement, lit ce qu'une tâche lui demande de lire.",
                figure: <AgentSovereign fr />,
              },
              {
                title: "Face à Claude Duet et à Meta Muse",
                lead: "J'ai commencé le mien quand Duet était encore sur liste d'attente. Duet n'est toujours pas disponible en France ; Muse l'est, mais ne lit pas ce qu'on m'écrit et n'y répond pas à ma place.",
                figure: <AgentComparison fr />,
              },
              {
                title: "Une mise en service par paliers",
                lead: "Comme l'agent écrit à ma place, je ne l'ai pas branché d'un coup. J'ai décidé de chaque palier, et l'agent ne peut pas en changer lui-même.",
                figure: <AgentStages fr />,
              },
            ]
          : [
              {
                title: "What it does day to day",
                lead: "Sending a message or an email and merging a pull request wait for my yes.",
                figure: <TileGrid tiles={tiles(false)} />,
              },
              {
                title: "The path of a request",
                lead: "Claude prepares in one container, Python code acts in another, and I decide in between.",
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
                lead: "The agent stores and processes everything on a server I administer, voice transcription and speech synthesis included. Only Claude, through my subscription, reads what a task asks it to read.",
                figure: <AgentSovereign fr={false} />,
              },
              {
                title: "Next to Claude Duet and Meta Muse",
                lead: "I started mine while Duet was still a waitlisted preview. Duet is still not available in France; Muse is, but it does not read what people write to me, nor reply for me.",
                figure: <AgentComparison fr={false} />,
              },
              {
                title: "A rollout in stages",
                lead: "Because the agent writes on my behalf, I did not switch it on in one go. I decided each stage, and the agent cannot change stage by itself.",
                figure: <AgentStages fr={false} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: KeyRound,
                title: "Le modèle ne détient aucune clé capable d'agir",
                points: [
                  "Claude tourne dans un bac à sable, sans shell, avec son seul jeton.",
                  "Tout effet passe par l'orchestrateur, du code Python déterministe.",
                  "Pour un fichier aussi : Claude en décrit le contenu, et un processus à part le dessine, sans secret ni réseau.",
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
                icon: GitPullRequestArrow,
                title: "Relire la pull request d'un autre",
                points: [
                  "L'orchestrateur la retrouve sur GitHub et copie son dernier commit. Claude le lit avec des outils de lecture seuls, sans connecteur ni commande, et son avis précise que les tests n'ont pas été lancés.",
                  "Sa réponse ne contient ni dépôt, ni numéro, ni commit : le code construit la proposition, et refuse la fusion si un commit est arrivé depuis la lecture.",
                  "Un avis défavorable retire la proposition : le modèle peut retenir une fusion, jamais en provoquer une. Un fork ou un brouillon sont refusés avant toute lecture.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Ce qui est lu ailleurs reste une donnée",
                points: [
                  "Une réponse à une question, nourrie par une page web, un fichier ou une conversation, ne peut porter aucune action : le code la retire.",
                  "Quand des personnes hors de ma liste ont écrit dans la conversation que je lui fais lire, la préparation n'a aucun connecteur et ne peut ni modifier ni retirer un événement de mon agenda.",
                  "Pour l'adresse d'un lieu, le travail qui lit le web ne reçoit que le nom du lieu, et le code ne garde sa réponse que si elle se lit comme une adresse. En rejeu, 14 bonnes adresses sur 14, contre 2 avant.",
                  "Le navigateur n'a que cinq outils, sans clic ni saisie. Le bac à sable ne sort que par un relais, en HTTPS et vers des adresses publiques.",
                ],
              },
              {
                icon: Route,
                title: "Une consigne courte par métier",
                points: [
                  "Le code choisit le métier : agenda, messages, questions, dépôts ou documents. Chacun n'a que ses types d'action.",
                  "La consigne fait 7 900 caractères en moyenne, contre 12 000 avant.",
                  "50 demandes rejouées, dont 31 réelles : 89 rejeux réussis sur 95, contre 83 avant. Un écart de cette taille peut venir du hasard d'une passe à l'autre.",
                ],
              },
              {
                icon: Plug,
                title: "Branché sur mes connecteurs MCP",
                points: [
                  "L'archive WhatsApp, en lecture seule, et la mémoire partagée.",
                  "Les notes vocales sont transcrites sur le serveur.",
                  "Pour mes comptes, le code lit la base locale de mon connecteur bancaire, ouverte en lecture seule. Claude n'a aucun outil bancaire, et l'agent n'a ni clé ni session auprès de la banque.",
                ],
              },
              {
                icon: Smartphone,
                title: "Un numéro et une voix à lui",
                points: [
                  "Son compte WhatsApp ne sert qu'à m'écrire. S'il ne répond plus pendant deux minutes, ses messages repassent par mon compte.",
                  "La voix est un modèle local, Piper : aucun texte ne quitte le serveur pour être dit.",
                  "La synthèse tourne dans un processus à part, sans aucun secret, limité en mémoire et en temps de calcul. 40 secondes de parole se calculent en 7 secondes.",
                ],
              },
              {
                icon: RefreshCw,
                title: "Redémarrage, chiffrement et tests",
                points: [
                  "Il repart seul après un redémarrage et retrouve les demandes en attente.",
                  "État chiffré, journaux sans le contenu des messages.",
                  "1 766 tests automatisés, sans réseau ; 91 décisions consignées.",
                ],
              },
            ]
          : [
              {
                icon: KeyRound,
                title: "The model holds no key that can act",
                points: [
                  "Claude runs in a sandbox with no shell and only its own token.",
                  "Anything with an effect goes through the orchestrator, deterministic Python code.",
                  "The same goes for a file: Claude describes its content, and a separate process draws it, with no secret and no network.",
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
                icon: GitPullRequestArrow,
                title: "Reviewing someone else's pull request",
                points: [
                  "The orchestrator finds it on GitHub and copies its latest commit. Claude reads it with read-only tools, no connector and no command, and its opinion states that the tests were not run.",
                  "Its answer holds no repository, no number and no commit: the code builds the proposal, and refuses the merge if a commit has arrived since the reading.",
                  "An unfavourable opinion withdraws the proposal: the model can hold a merge back, never cause one. A fork or a draft is refused before any reading.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "What is read elsewhere stays data",
                points: [
                  "An answer to a question, fed by a web page, a file or a conversation, cannot carry any action: the code strips it.",
                  "When people outside my list have written in the conversation I ask it to read, the preparation has no connector and can neither change nor remove an event in my calendar.",
                  "For the address of a place, the job that reads the web only receives the name of the place, and the code keeps its answer only if it reads like an address. In replay, 14 right addresses out of 14, against 2 before.",
                  "The browser has only five tools, with no click and no typing. The sandbox only gets out through a relay, over HTTPS and to public addresses.",
                ],
              },
              {
                icon: Route,
                title: "One short brief per trade",
                points: [
                  "The code picks the trade: calendar, messages, questions, repositories or documents. Each one only has its own action types.",
                  "The brief is 7,900 characters on average, down from 12,000.",
                  "50 requests replayed, 31 of them real: 89 replays passed out of 95, against 83 before. A gap of that size can come from run-to-run chance.",
                ],
              },
              {
                icon: Plug,
                title: "Plugged into my MCP connectors",
                points: [
                  "The WhatsApp archive, read-only, and the shared memory.",
                  "Voice notes are transcribed on the server.",
                  "For my accounts, the code reads the local database of my bank connector, opened read-only. Claude has no banking tool, and the agent holds no key and no session with the bank.",
                ],
              },
              {
                icon: Smartphone,
                title: "A number and a voice of its own",
                points: [
                  "Its WhatsApp account only writes to me. If it stops answering for two minutes, its messages go through my account again.",
                  "The voice is a local model, Piper: no text leaves the server to be spoken.",
                  "Synthesis runs in a separate process, with no secret, limited in memory and in computing time. 40 seconds of speech take 7 seconds to compute.",
                ],
              },
              {
                icon: RefreshCw,
                title: "Restart, encryption and tests",
                points: [
                  "It comes back by itself after a restart and finds the pending requests again.",
                  "Encrypted state, logs without the content of messages.",
                  "1,766 automated tests, with no network; 91 decisions on record.",
                ],
              },
            ]
      }
    />
  );
}
