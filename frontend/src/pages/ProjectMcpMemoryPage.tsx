import {
  Archive,
  BookOpen,
  Brush,
  ClipboardList,
  Clock,
  DoorOpen,
  FileText,
  Fish,
  FolderTree,
  GitCompare,
  History,
  Hourglass,
  KeyRound,
  ListChecks,
  LogOut,
  Pin,
  Play,
  Plug,
  Replace,
  Search,
  ShieldCheck,
  Tags,
  Timer,
  TriangleAlert,
  Undo2,
  UserCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { StepLine, TileGrid, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { McpAccent } from "../components/portfolio/accents";
import { DiagramMemory } from "../components/portfolio/McpDiagrams";
import { projectPath } from "../components/portfolio/routes";

interface Props {
  onBack: () => void;
}

/** What Claude does with the memory, one tile per tool or rule. */
function abilityTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: BookOpen,
          title: "Un brief en début de conversation",
          text: "8 000 caractères au plus : qui je suis, mes règles, les travaux en cours, les décisions récentes. Claude part de là, je n'ai pas à réexpliquer le contexte.",
        },
        {
          icon: FileText,
          title: "Une idée par entrée",
          text: "Un fait, une décision, une préférence, une personne, une tâche. Chaque entrée est un fichier Markdown daté, avec sa source.",
        },
        {
          icon: Replace,
          title: "Remplacer sans effacer",
          text: "Une nouvelle entrée peut en remplacer une périmée. L'ancienne et ses révisions restent consultables.",
        },
        {
          icon: Search,
          title: "Une recherche par mots",
          text: "Accents et pluriels sont ignorés. Elle retrouve des mots-clés, elle ne comprend pas les paraphrases.",
        },
        {
          icon: Undo2,
          title: "Un oubli restaurable",
          text: "Une entrée oubliée reste restaurable 30 jours, puis elle est purgée.",
        },
        {
          icon: Pin,
          title: "Quelques entrées épinglées",
          text: "Six au plus, affichées en entier en tête de chaque brief. C'est la place de mon profil et des règles permanentes.",
        },
      ]
    : [
        {
          icon: BookOpen,
          title: "A brief at the start of a conversation",
          text: "8,000 characters at most: who I am, my rules, the work in progress, the recent decisions. Claude starts from there, and I do not explain the context again.",
        },
        {
          icon: FileText,
          title: "One idea per entry",
          text: "A fact, a decision, a preference, a person, a task. Each entry is a dated Markdown file, with its source.",
        },
        {
          icon: Replace,
          title: "Replacing without erasing",
          text: "A new entry can replace an outdated one. The old entry and its revisions can still be read.",
        },
        {
          icon: Search,
          title: "A search by words",
          text: "Accents and plurals are ignored. It finds keywords and does not understand paraphrases.",
        },
        {
          icon: Undo2,
          title: "Forgetting can be undone",
          text: "A forgotten entry can be restored for 30 days, then it is purged.",
        },
        {
          icon: Pin,
          title: "A few pinned entries",
          text: "Six at most, shown in full at the top of every brief. That is where my profile and my standing rules go.",
        },
      ];
}

/** The two tiers, side by side. */
function tierTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Archive,
          title: "La mémoire durable",
          text: "Ce qui reste vrai d'une semaine à l'autre : faits, décisions, préférences, personnes, tâches. Une entrée n'est jamais écrasée sans laisser de trace.",
          chip: "Sans date de fin",
        },
        {
          icon: Timer,
          title: "La mémoire de travail",
          text: "Une note par projet : où j'en suis, les prochaines étapes, les questions ouvertes. Elle est remplacée à chaque écriture et s'affiche en tête du brief, sur le téléphone comme dans Claude Code.",
          chip: "Expire après 7 jours",
          chipTone: "accent",
        },
      ]
    : [
        {
          icon: Archive,
          title: "The durable memory",
          text: "What stays true from one week to the next: facts, decisions, preferences, people, tasks. An entry is never overwritten without leaving a trace.",
          chip: "No end date",
        },
        {
          icon: Timer,
          title: "The working memory",
          text: "One note per project: where I am, the next steps, the open questions. It is replaced at each write and shown at the top of the brief, on the phone as in Claude Code.",
          chip: "Expires after 7 days",
          chipTone: "accent",
        },
      ];
}

/** The writing rules of 12 December 2026, and the clean-up that runs alone. */
function tidyTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: FolderTree,
          title: "Une liste fermée de projets",
          text: "Chaque projet a un nom et des alias. Un nom inconnu est refusé à l'écriture, avec la liste et les noms les plus proches.",
        },
        {
          icon: ClipboardList,
          title: "Des fiches de préférences",
          text: "Une fiche par thème et une par projet remplacent les préférences éparpillées. Une préférence isolée est refusée quand sa fiche existe.",
        },
        {
          icon: Hourglass,
          title: "Les projets classés par le temps passé",
          text: "Le brief range les projets actifs selon les heures mesurées par Goldfish. Ce n'est qu'un ordre de grandeur.",
        },
        {
          icon: Brush,
          title: "Un ménage mensuel, borné par du code",
          text: "Une fois par mois, Claude Code tourne sans fenêtre avec les seuls outils mémoire : il fusionne les doublons et oublie les notes périmées. Le relais local limite ce passage à 15 oublis et 8 réécritures, hors entrées épinglées, et une commande l'annule.",
        },
      ]
    : [
        {
          icon: FolderTree,
          title: "A closed list of projects",
          text: "Each project has a name and aliases. An unknown name is refused at write time, with the list and the closest names.",
        },
        {
          icon: ClipboardList,
          title: "Preference sheets",
          text: "One sheet per theme and one per project replace scattered preferences. A lone preference is refused once its sheet exists.",
        },
        {
          icon: Hourglass,
          title: "Projects ranked by time spent",
          text: "The brief orders active projects by the hours Goldfish measured. It is only an order of magnitude.",
        },
        {
          icon: Brush,
          title: "A monthly clean-up, bounded by code",
          text: "Once a month, Claude Code runs headless with the memory tools only: it merges duplicates and forgets stale notes. The local relay caps the pass at 15 forgets and 8 rewrites, pinned entries excluded, and one command undoes it.",
        },
      ];
}

/** What keeps an observation from being read as a validated fact. */
function trustTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Tags,
          title: "Un texte observé est étiqueté",
          text: "Il est rendu entre deux balises dont le nom change à chaque réponse, et les lignes qui ressemblent à des instructions en sont retirées.",
        },
        {
          icon: UserCheck,
          title: "Aucun outil ne peut valider une entrée",
          text: "Seule une relecture depuis mon PC, avec un jeton séparé, la rend fiable. Une IA qui lit un texte piégé ne peut donc pas le valider elle-même.",
        },
        {
          icon: ListChecks,
          title: "Le validé passe en premier",
          text: "Le brief place les entrées validées avant les observations, dont le nombre est plafonné.",
        },
        {
          icon: KeyRound,
          title: "Pas de secret en mémoire",
          text: "L'écriture refuse ce qui ressemble à un IBAN, un numéro de carte, une clé d'API ou un mot de passe. Le filtre reconnaît des motifs, sans garantie.",
        },
      ]
    : [
        {
          icon: Tags,
          title: "Observed text is labelled",
          text: "It is returned between two tags whose name changes with every response, and the lines that look like instructions are removed from it.",
        },
        {
          icon: UserCheck,
          title: "No tool can validate an entry",
          text: "Only a review from my PC, with a separate token, makes it trusted. So an AI that reads a booby-trapped text cannot validate it itself.",
        },
        {
          icon: ListChecks,
          title: "Validated entries come first",
          text: "The brief puts validated entries before observations, and caps how many observations it shows.",
        },
        {
          icon: KeyRound,
          title: "No secret in memory",
          text: "Writing refuses anything that looks like an IBAN, a card number, an API key or a password. The filter recognises patterns, with no guarantee.",
        },
      ];
}

/** A Claude Code session, from start to end, then the hourly task. */
function hookSteps(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: Play,
          label: "Au démarrage",
          title: "Le brief est injecté",
          text: "En deux messages : le brief général, puis mes règles pour Claude Code et ce que la mémoire sait du projet, reconnu à son dossier.",
        },
        {
          icon: Plug,
          label: "Pendant",
          title: "Les mêmes huit outils",
          text: "Un relais MCP local les transmet à l'API du serveur, avec les mêmes garde-fous que dans claude.ai.",
        },
        {
          icon: LogOut,
          label: "À la fin",
          title: "Un résumé factuel",
          text: "Les demandes, les fichiers modifiés et le dernier message, extraits sans appeler de modèle.",
        },
        {
          icon: Clock,
          label: "Chaque heure",
          title: "Une tâche planifiée",
          text: "Elle synchronise Goldfish, envoie les résumés en attente, rapatrie la sauvegarde du jour et lance le ménage du mois.",
          tone: "accent",
        },
      ]
    : [
        {
          icon: Play,
          label: "At start",
          title: "The brief is injected",
          text: "In two messages: the general brief, then my rules for Claude Code and what the memory knows about the project, recognised from its folder.",
        },
        {
          icon: Plug,
          label: "During",
          title: "The same eight tools",
          text: "A local MCP relay forwards them to the server's API, with the same safeguards as in claude.ai.",
        },
        {
          icon: LogOut,
          label: "At the end",
          title: "A factual summary",
          text: "The requests, the files changed and the last message, extracted without calling a model.",
        },
        {
          icon: Clock,
          label: "Every hour",
          title: "A scheduled task",
          text: "It syncs Goldfish, sends the summaries still waiting, pulls the day's backup and starts the monthly clean-up.",
          tone: "accent",
        },
      ];
}

/** The two ways in, and what each one checks. */
function doorTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: DoorOpen,
          title: "L'entrée MCP, pour claude.ai",
          text: "Elle ne répond qu'aux plages d'adresses publiées par Anthropic. Connexion Google, une seule adresse autorisée, revérifiée à chaque appel d'outil.",
          chip: "OAuth",
        },
        {
          icon: KeyRound,
          title: "L'API, pour mon PC",
          text: "Elle demande un jeton, comparé en temps constant. Vingt échecs en dix minutes bloquent l'appelant, le débit et la taille des envois sont limités.",
          chip: "Jeton",
        },
      ]
    : [
        {
          icon: DoorOpen,
          title: "The MCP endpoint, for claude.ai",
          text: "It only answers the address ranges published by Anthropic. Google sign-in, a single address authorised, re-checked on every tool call.",
          chip: "OAuth",
        },
        {
          icon: KeyRound,
          title: "The API, for my PC",
          text: "It asks for a token, compared in constant time. Twenty failures in ten minutes block the caller, and the rate and size of requests are limited.",
          chip: "Token",
        },
      ];
}

/**
 * Sub-page of the MCP connectors (loicbouxirot.com/projets/mcp/memoire): the
 * fifth connector, a durable memory shared by claude.ai, the mobile app and
 * Claude Code.
 *
 * Same constraints as its parent: personal data behind it, so no link, no
 * repository and no screenshot. The page names no host, path, token or
 * account, and quotes nothing from the memory itself.
 */
export function ProjectMcpMemoryPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backHref={projectPath("mcp")}
      backLabel={fr ? "Connecteurs MCP" : "MCP connectors"}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Accès privé : données personnelles" : "Private access: personal data"}
      visual={<McpAccent />}
      eyebrow={fr ? "Connecteurs MCP · le cinquième connecteur" : "MCP connectors · the fifth connector"}
      title={fr ? "Mémoire unifiée" : "Unified memory"}
      tags={["Python", "MCP (FastMCP)", "SQLite (FTS5)", "Markdown", "OAuth 2.1", "Docker", "Traefik", "Hooks Claude Code", "Goldfish"]}
      tagline={
        fr
          ? "Une mémoire durable, hébergée sur mon serveur, que claude.ai, l'application mobile et Claude Code lisent et alimentent. Je commence une tâche sur le téléphone et je la reprends dans Claude Code sans rien réexpliquer."
          : "A durable memory, hosted on my server, that claude.ai, the mobile app and Claude Code all read and feed. I start a task on the phone and pick it up in Claude Code without explaining anything again."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conçue, sécurisée et exploitée en solo, avec Claude Code" },
              { label: "Période", value: "Décembre 2026" },
              { label: "État", value: "En production" },
            ]
          : [
              { label: "Role", value: "Designed, secured and run solo, with Claude Code" },
              { label: "Period", value: "December 2026" },
              { label: "Status", value: "In production" },
            ]
      }
      stats={
        fr
          ? [
              { value: "8", label: "outils, les mêmes dans claude.ai et dans Claude Code" },
              { value: "30 j", label: "pour restaurer une entrée oubliée" },
              { value: "171", label: "tests automatisés, serveur et client" },
            ]
          : [
              { value: "8", label: "tools, the same in claude.ai and in Claude Code" },
              { value: "30 d", label: "to restore a forgotten entry" },
              { value: "171", label: "automated tests, server and client" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le besoin",
                lead: "Claude n'a pas de mémoire commune entre claude.ai et Claude Code. Ce que j'ai décidé dans une conversation, la suivante l'ignore, et je réexpliquais le même contexte à chaque fois.",
              },
              {
                title: "Une mémoire pour toutes mes sessions Claude",
                lead: "Un serveur MCP installé sur mon serveur. claude.ai et Claude Code y lisent et y écrivent avec les mêmes huit outils, et Goldfish, l'application qui résume mon activité sur l'ordinateur, y verse ses résumés.",
                figure: <DiagramMemory fr />,
              },
              {
                title: "Ce que la mémoire sait faire",
                lead: "Elle donne un brief à Claude au début d'une conversation, enregistre ce que je décide, et retrouve une entrée quand une question porte sur mon propre contexte.",
                figure: <TileGrid tiles={abilityTiles(true)} />,
              },
              {
                title: "La mémoire durable et la mémoire de travail",
                lead: "Une décision doit rester. L'état d'un travail en cours, lui, change tous les jours. Les deux n'ont pas la même durée de vie, alors la mémoire les range à part.",
                figure: <TileGrid tiles={tierTiles(true)} columns={2} />,
              },
              {
                title: "Garder la mémoire rangée",
                lead: "Après neuf jours, elle comptait 606 entrées et 66 noms de projet pour une trentaine de projets réels. J'ai changé les règles d'écriture, et le ménage se fait maintenant sans moi.",
                figure: <TileGrid tiles={tidyTiles(true)} columns={2} />,
              },
              {
                title: "Ce qui vient d'ailleurs reste une observation",
                lead: "Les résumés de Goldfish et les imports peuvent être faux, ou contenir un texte écrit par quelqu'un d'autre. Ils arrivent non fiables et le restent tant que je ne les ai pas relus.",
                figure: <TileGrid tiles={trustTiles(true)} columns={2} />,
              },
            ]
          : [
              {
                title: "The need",
                lead: "Claude has no memory shared between claude.ai and Claude Code. What I decided in one conversation, the next one does not know, and I kept explaining the same context every time.",
              },
              {
                title: "One memory for all my Claude sessions",
                lead: "An MCP server installed on my server. claude.ai and Claude Code read and write to it with the same eight tools, and Goldfish, the app that summarises my activity on the computer, feeds it its summaries.",
                figure: <DiagramMemory fr={false} />,
              },
              {
                title: "What the memory can do",
                lead: "It gives Claude a brief at the start of a conversation, records what I decide, and finds an entry when a question is about my own context.",
                figure: <TileGrid tiles={abilityTiles(false)} />,
              },
              {
                title: "The durable memory and the working memory",
                lead: "A decision has to stay. The state of work in progress changes every day. The two do not live as long, so the memory keeps them apart.",
                figure: <TileGrid tiles={tierTiles(false)} columns={2} />,
              },
              {
                title: "Keeping the memory tidy",
                lead: "After nine days it held 606 entries and 66 project names for about thirty real projects. I changed the writing rules, and the clean-up now runs without me.",
                figure: <TileGrid tiles={tidyTiles(false)} columns={2} />,
              },
              {
                title: "What comes from elsewhere stays an observation",
                lead: "Goldfish summaries and imports can be wrong, or contain text written by someone else. They arrive untrusted and stay so until I have reviewed them.",
                figure: <TileGrid tiles={trustTiles(false)} columns={2} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Claude Code y est branché par des hooks",
                lead: "Claude Code n'a pas le connecteur de claude.ai. Trois hooks, un relais local et une tâche planifiée lui donnent la même mémoire.",
                figure: <StepLine steps={hookSteps(true)} />,
              },
              {
                title: "Deux entrées, et un refus pour tout le reste",
                lead: "Le serveur n'a que deux points d'entrée, chacun avec son propre contrôle. Toute autre requête reçoit un refus.",
                figure: <TileGrid tiles={doorTiles(true)} columns={2} />,
              },
            ]
          : [
              {
                title: "Claude Code is plugged in through hooks",
                lead: "Claude Code does not have the claude.ai connector. Three hooks, a local relay and a scheduled task give it the same memory.",
                figure: <StepLine steps={hookSteps(false)} />,
              },
              {
                title: "Two ways in, and a refusal for everything else",
                lead: "The server has only two entry points, each with its own check. Any other request is refused.",
                figure: <TileGrid tiles={doorTiles(false)} columns={2} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: History,
                title: "Stockage et sauvegardes",
                points: [
                  "Les fichiers Markdown font foi ; l'index de recherche est reconstruit à partir d'eux au démarrage.",
                  "Une révision n'est gardée que si le contenu change.",
                  "Un instantané par jour sur le serveur, et une copie rapatriée chaque jour sur mon PC.",
                ],
              },
              {
                icon: Timer,
                title: "Durées de conservation",
                points: [
                  "Une note de travail expire 7 jours après sa dernière mise à jour.",
                  "Une entrée oubliée est purgée après 30 jours.",
                  "Résumés de session et résumés d'activité du jour : 180 jours.",
                ],
              },
              {
                icon: Fish,
                title: "Goldfish, à sens unique",
                points: [
                  "Seuls des résumés entrent : l'activité de la journée et le temps passé par projet.",
                  "Ni captures d'écran ni sessions brutes.",
                  "La mémoire n'écrit jamais dans Goldfish, dont les 16 outils MCP ne font que lire.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Conteneur et journaux",
                points: [
                  "Conteneur en lecture seule, sans capacité Linux ni port publié.",
                  "Les journaux gardent des identifiants et des compteurs, jamais le texte d'une entrée.",
                  "Les jetons de mon PC sont dans le gestionnaire d'identifiants de Windows.",
                ],
              },
              {
                icon: GitCompare,
                title: "Par rapport aux mémoires d'agents publiées",
                points: [
                  "Un petit bloc toujours en contexte et une archive cherchée à la demande, comme les blocs mémoire de MemGPT et Letta.",
                  "On remplace sans supprimer, comme les fenêtres de validité de Zep et Graphiti.",
                  "Source notée à l'écriture, relecture humaine et historique : les défenses décrites contre l'empoisonnement d'une mémoire (MemPoison, MemoryDojo).",
                ],
              },
              {
                icon: TriangleAlert,
                title: "Limites assumées",
                points: [
                  "Ni recherche sémantique ni liens entre entrées : à revoir au-delà de quelques milliers d'entrées.",
                  "Pas de chiffrement au repos sur le serveur, et la sauvegarde hors serveur dépend de mon PC allumé.",
                  "Le résumé d'une session dit ce qui a été demandé et modifié, pas ce qui a été décidé.",
                  "Goldfish est en bêta : si ses outils changent, la synchronisation s'arrête jusqu'à ce que j'adapte le script.",
                ],
              },
            ]
          : [
              {
                icon: History,
                title: "Storage and backups",
                points: [
                  "The Markdown files are the source of truth; the search index is rebuilt from them at start-up.",
                  "A revision is kept only when the content changes.",
                  "One snapshot a day on the server, and a copy pulled to my PC every day.",
                ],
              },
              {
                icon: Timer,
                title: "Retention",
                points: [
                  "A working note expires 7 days after its last update.",
                  "A forgotten entry is purged after 30 days.",
                  "Session summaries and daily activity summaries: 180 days.",
                ],
              },
              {
                icon: Fish,
                title: "Goldfish, one way only",
                points: [
                  "Only summaries come in: the day's activity and the time spent per project.",
                  "No screenshots and no raw sessions.",
                  "The memory never writes to Goldfish, whose 16 MCP tools only read.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Container and logs",
                points: [
                  "Read-only container, with no Linux capability and no published port.",
                  "Logs keep identifiers and counters, never the text of an entry.",
                  "My PC's tokens are in the Windows Credential Manager.",
                ],
              },
              {
                icon: GitCompare,
                title: "Compared with published agent memories",
                points: [
                  "A small block always in context and an archive searched on demand, like the memory blocks of MemGPT and Letta.",
                  "Replacing without deleting, like the validity windows of Zep and Graphiti.",
                  "Source recorded at write time, human review and history: the defences described against memory poisoning (MemPoison, MemoryDojo).",
                ],
              },
              {
                icon: TriangleAlert,
                title: "Limits I accept",
                points: [
                  "No semantic search and no links between entries: to revisit beyond a few thousand entries.",
                  "No encryption at rest on the server, and the off-server backup depends on my PC being on.",
                  "A session summary says what was asked and changed, not what was decided.",
                  "Goldfish is in beta: if its tools change, the sync stops until I adapt the script.",
                ],
              },
            ]
      }
    />
  );
}
