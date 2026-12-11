import {
  Activity,
  BookOpen,
  Brain,
  Eye,
  Gauge,
  KeyRound,
  Landmark,
  MessageCircle,
  PenLine,
  Power,
  Search,
  Sparkles,
  TextQuote,
  TriangleAlert,
  Undo2,
  UserCheck,
  Watch,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { McpAccent } from "../components/portfolio/accents";
import { DiagramLoopMap, DiagramNeed, DiagramOverview } from "../components/portfolio/McpDiagrams";

interface Props {
  onBack: () => void;
}

/** The five connectors, what each one answers, then the assistant they serve. */
function connectorTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Landmark,
          title: "Banque",
          text: "Comptes, soldes, opérations et dépenses par mois ou par marchand, par une API bancaire agréée DSP2.",
          chip: "5 outils",
        },
        {
          icon: Watch,
          title: "Garmin",
          text: "Activités, sommeil, variabilité cardiaque, courbes de puissance, et requêtes SQL en lecture seule.",
          chip: "12 outils",
        },
        {
          icon: MessageCircle,
          title: "WhatsApp",
          text: "Lire et chercher dans les conversations. Images, PDF et vocaux sont transcrits sur le serveur, sans réseau.",
          chip: "5 outils",
        },
        {
          icon: Zap,
          title: "Linky",
          text: "Ma consommation électrique par demi-heure\u00a0: coût, part du chauffage, options tarifaires, jours anormaux.",
          chip: "13 outils",
        },
        {
          icon: Brain,
          title: "Mémoire",
          text: "Une mémoire commune à toutes mes sessions Claude\u00a0: brief, recherche, décisions, oubli restaurable.",
          chip: "8 outils",
        },
        {
          icon: Sparkles,
          title: "Un seul assistant",
          text: "Dans claude.ai, l'application mobile et Claude Code. Il répond à partir de mes propres données.",
          chip: "43 outils",
        },
      ]
    : [
        {
          icon: Landmark,
          title: "Bank",
          text: "Accounts, balances, transactions and spending by month or merchant, through a PSD2-licensed banking API.",
          chip: "5 tools",
        },
        {
          icon: Watch,
          title: "Garmin",
          text: "Activities, sleep, heart-rate variability, power curves, and read-only SQL queries.",
          chip: "12 tools",
        },
        {
          icon: MessageCircle,
          title: "WhatsApp",
          text: "Read and search conversations. Images, PDFs and voice notes are transcribed on the server, with no network.",
          chip: "5 tools",
        },
        {
          icon: Zap,
          title: "Linky",
          text: "My electricity use by the half hour: cost, heating share, tariff options, abnormal days.",
          chip: "13 tools",
        },
        {
          icon: Brain,
          title: "Memory",
          text: "One memory shared by all my Claude sessions: brief, search, decisions, restorable forgetting.",
          chip: "8 tools",
        },
        {
          icon: Sparkles,
          title: "One assistant",
          text: "In claude.ai, the mobile app and Claude Code. It answers from my own data.",
          chip: "43 tools",
        },
      ];
}

/** The project's rule, and what it means for each kind of connector. */
function ruleTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Eye,
          title: "Les outils ne savent que lire",
          text: "Banque, Garmin, WhatsApp, Linky : Claude n'a aucun moyen de faire un virement, d'envoyer un message ou de modifier un réglage, même si on le lui demandait.",
        },
        {
          icon: PenLine,
          title: "Seule la mémoire écrit",
          text: "Et uniquement dans son propre stockage.",
        },
        {
          icon: Power,
          title: "Chaque connecteur s'arrête séparément",
          text: "Il a son propre projet Docker, et je peux le couper sans toucher aux autres services du serveur.",
        },
      ]
    : [
        {
          icon: Eye,
          title: "The tools can only read",
          text: "Bank, Garmin, WhatsApp, Linky: Claude has no way to make a transfer, send a message or change a setting, even if asked to.",
        },
        {
          icon: PenLine,
          title: "Only the memory writes",
          text: "And only to its own storage.",
        },
        {
          icon: Power,
          title: "Each connector stops separately",
          text: "It has its own Docker project, and I can stop it without touching the other services on the server.",
        },
      ];
}

/** The fifth connector: what the shared memory does, and its safeguards. */
function memoryTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: BookOpen,
          title: "Un brief en début de conversation",
          text: "Claude part de ce qu'il doit savoir, sans que j'aie à lui réexpliquer le contexte.",
        },
        {
          icon: PenLine,
          title: "Les décisions sont enregistrées",
          text: "En notes datées, dans le stockage du connecteur.",
        },
        {
          icon: Search,
          title: "Une recherche par mots",
          text: "Lexicale, sans embeddings\u00a0: elle retrouve des mots, pas des paraphrases.",
        },
        {
          icon: Undo2,
          title: "Un oubli restaurable",
          text: "Une entrée oubliée peut être restaurée.",
        },
        {
          icon: KeyRound,
          title: "Pas de secret en mémoire",
          text: "Elle refuse ce qui ressemble à un IBAN, un numéro de carte, une clé d'API ou un mot de passe. Le filtre reconnaît des motifs, sans garantie.",
        },
        {
          icon: UserCheck,
          title: "Une entrée importée reste à relire",
          text: "Aucun outil ne peut la rendre fiable\u00a0: seule une relecture humaine, depuis mon poste, le peut.",
        },
      ]
    : [
        {
          icon: BookOpen,
          title: "A brief at the start of a conversation",
          text: "Claude starts from what it needs to know, without my explaining the context again.",
        },
        {
          icon: PenLine,
          title: "Decisions are recorded",
          text: "As dated notes, in the connector's own storage.",
        },
        {
          icon: Search,
          title: "A search by words",
          text: "Lexical, with no embeddings: it finds words, not paraphrases.",
        },
        {
          icon: Undo2,
          title: "Forgetting can be undone",
          text: "A forgotten entry can be restored.",
        },
        {
          icon: KeyRound,
          title: "No secret in memory",
          text: "It refuses anything that looks like an IBAN, a card number, an API key or a password. The filter recognises patterns, with no guarantee.",
        },
        {
          icon: UserCheck,
          title: "An imported entry stays to be reviewed",
          text: "No tool can make it trusted: only a human review, from my own machine, can.",
        },
      ];
}

/** Read-only by construction: where the limit is written, connector by connector. */
function lockTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Landmark,
          title: "Banque",
          text: "Une liste fermée de huit appels, lectures et consentement. Un test échoue si le code mentionne un paiement.",
        },
        {
          icon: Watch,
          title: "Garmin",
          text: "Base ouverte en lecture seule, quatre tables ou vues, durée et nombre de lignes plafonnés.",
        },
        {
          icon: MessageCircle,
          title: "WhatsApp",
          text: "Sa clé n'a que le droit de lire\u00a0: envoi, accusé de lecture et statut «\u00a0en ligne\u00a0» lui sont refusés.",
        },
        {
          icon: Zap,
          title: "Linky",
          text: "Le conteneur exposé n'a ni le jeton ni le numéro du compteur\u00a0: seulement ses quatre derniers chiffres.",
        },
      ]
    : [
        {
          icon: Landmark,
          title: "Bank",
          text: "A closed list of eight calls, reads and consent. A test fails if the code mentions a payment.",
        },
        {
          icon: Watch,
          title: "Garmin",
          text: "Database opened read-only, four tables or views, capped duration and row count.",
        },
        {
          icon: MessageCircle,
          title: "WhatsApp",
          text: 'Its key only has the right to read: sending, read receipts and "online" status are refused to it.',
        },
        {
          icon: Zap,
          title: "Linky",
          text: "The exposed container has neither the token nor the meter number: only its last four digits.",
        },
      ];
}

/**
 * Dedicated project page for the self-hosted MCP connectors
 * (loicbouxirot.com/projets/mcp): five servers that let Claude read my own
 * bank, Garmin, WhatsApp and electricity-meter data, plus a memory shared
 * across sessions.
 *
 * Everything behind them is personal data, so there is no link, no repository
 * and no screenshot: the page shows an access note, an abstract accent and
 * three diagrams (components/portfolio/McpDiagrams.tsx). It names no host,
 * account or bank, and quotes no real figure from the data.
 */
export function ProjectMcpPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Accès privé : données personnelles" : "Private access: personal data"}
      visual={<McpAccent />}
      eyebrow={fr ? "Projet · IA appliquée, MCP auto-hébergé" : "Project · applied AI, self-hosted MCP"}
      title={fr ? "Connecteurs MCP" : "MCP connectors"}
      tags={["Python", "MCP (FastMCP)", "OAuth 2.1", "Docker", "Traefik", "SQLite (FTS5)", "PSD2", "faster-whisper", "Claude Code"]}
      tagline={
        fr
          ? "Cinq serveurs MCP auto-hébergés qui laissent Claude répondre à partir de mes propres données, conçus pour qu'une IA branchée sur des données sensibles ne puisse que lire."
          : "Five self-hosted MCP servers that let Claude answer from my own data, designed so that an AI plugged into sensitive data can only read."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conçu, sécurisé et exploité en solo, avec Claude Code" },
              { label: "Période", value: "Novembre et décembre 2026" },
              { label: "État", value: "En production" },
            ]
          : [
              { label: "Role", value: "Designed, secured and run solo, with Claude Code" },
              { label: "Period", value: "November and December 2026" },
              { label: "Status", value: "In production" },
            ]
      }
      stats={
        fr
          ? [
              { value: "5", label: "connecteurs auto-hébergés" },
              { value: "43", label: "outils disponibles dans Claude" },
              { value: "11", label: "conteneurs en production" },
              { value: "600+", label: "tests automatisés, aucun sur le réseau" },
            ]
          : [
              { value: "5", label: "self-hosted connectors" },
              { value: "43", label: "tools available in Claude" },
              { value: "11", label: "containers in production" },
              { value: "600+", label: "automated tests, none on the network" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le besoin",
                lead: "Un assistant IA répond avec ce qu'on lui donne. Or les questions qui m'intéressent portent sur mes propres données, qui se trouvent ailleurs.",
                figure: <DiagramNeed fr />,
              },
              {
                title: "Cinq connecteurs, un seul assistant",
                lead: "Cinq serveurs MCP (Model Context Protocol, le standard ouvert qui relie un assistant à des outils), installés sur mon serveur.",
                figure: (
                  <>
                    <TileGrid tiles={connectorTiles(true)} />
                    <div className="mt-8 md:mt-10">
                      <DiagramOverview fr />
                    </div>
                  </>
                ),
              },
              {
                title: "La règle du projet : l'IA ne peut que lire",
                lead: "J'ai conçu chaque connecteur en me demandant ce qui se passe si quelque chose tourne mal. Pour quatre d'entre eux, la réponse est la même : rien.",
                figure: <TileGrid tiles={ruleTiles(true)} />,
              },
              {
                title: "Une mémoire commune à toutes mes sessions Claude",
                lead: "Le cinquième connecteur est le seul qui écrit. Il donne la même mémoire à claude.ai, à l'application mobile et à Claude Code.",
                figure: <TileGrid tiles={memoryTiles(true)} />,
              },
            ]
          : [
              {
                title: "The need",
                lead: "An AI assistant answers with what it is given. Yet the questions I care about are about my own data, which sits elsewhere.",
                figure: <DiagramNeed fr={false} />,
              },
              {
                title: "Five connectors, one assistant",
                lead: "Five MCP servers (Model Context Protocol, the open standard that connects an assistant to tools), installed on my server.",
                figure: (
                  <>
                    <TileGrid tiles={connectorTiles(false)} />
                    <div className="mt-8 md:mt-10">
                      <DiagramOverview fr={false} />
                    </div>
                  </>
                ),
              },
              {
                title: "The project's rule: the AI can only read",
                lead: "I designed each connector by asking what happens if something goes wrong. For four of them the answer is the same: nothing.",
                figure: <TileGrid tiles={ruleTiles(false)} />,
              },
              {
                title: "One memory shared by all my Claude sessions",
                lead: "The fifth connector is the only one that writes. It gives claude.ai, the mobile app and Claude Code the same memory.",
                figure: <TileGrid tiles={memoryTiles(false)} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Séparer ce qui est exposé de ce qui détient les secrets",
                lead: "Banque, Garmin, WhatsApp et Linky suivent le même schéma. Les outils interrogent une copie locale, jamais la source : une conversation, même très longue, ne peut pas épuiser le quota de lectures accordé par la banque.",
                figure: <DiagramLoopMap fr />,
              },
              {
                title: "Lecture seule par construction, pas par consigne",
                lead: "La limite tient au code et aux droits demandés à chaque source, connecteur par connecteur.",
                figure: <TileGrid tiles={lockTiles(true)} columns={2} />,
              },
            ]
          : [
              {
                title: "Separating what is exposed from what holds the secrets",
                lead: "The bank, Garmin, WhatsApp and Linky connectors share one shape. The tools query a local copy, never the source: a conversation, however long, cannot use up the read quota granted by the bank.",
                figure: <DiagramLoopMap fr={false} />,
              },
              {
                title: "Read-only by construction, not by instruction",
                lead: "The limit sits in the code and in the rights requested from each source, connector by connector.",
                figure: <TileGrid tiles={lockTiles(false)} columns={2} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: TextQuote,
                title: "Le texte des autres reste une donnée",
                points: [
                  "Un libellé bancaire ou un message peut contenir une phrase destinée à l'IA.",
                  "Il est rendu entre deux délimiteurs tirés au hasard, pour que Claude le traite comme une donnée.",
                ],
              },
              {
                icon: KeyRound,
                title: "Qui peut appeler",
                points: [
                  "OAuth 2.1 avec connexion Google et PKCE\u00a0; un seul compte autorisé, revérifié à chaque appel.",
                  "Les points d'entrée MCP ne répondent qu'aux plages d'adresses publiées par Anthropic.",
                  "Conteneurs sans privilège, fichiers en lecture seule, CPU et mémoire plafonnés.",
                ],
              },
              {
                icon: Gauge,
                title: "Des appels limités vers les API tierces",
                points: [
                  "Banque\u00a0: trois lectures par jour pour un quota de quatre.",
                  "Garmin\u00a0: une requête toutes les deux secondes au plus, pause doublée à chaque refus.",
                  "Linky\u00a0: trois appels par jour au plus, aucun réessai après une erreur.",
                ],
              },
              {
                icon: Activity,
                title: "Exploité comme un service en production",
                points: [
                  "Mise à jour par script, avec retour à l'image précédente si le contrôle de santé échoue.",
                  "Les journaux gardent la trace de chaque appel, sans le contenu des réponses.",
                  "Archive WhatsApp chiffrée (AES-256-GCM), purgée après 90 jours pour les groupes, six mois pour les conversations privées.",
                  "Plus de 600 tests sur de fausses API\u00a0: aucun n'appelle le réseau.",
                ],
              },
              {
                icon: TriangleAlert,
                title: "Limites et risques assumés",
                points: [
                  "Pas de temps réel\u00a0: la banque est rafraîchie trois fois par jour, Linky s'arrête à la veille.",
                  "WhatsApp passe par un client non officiel, avec un risque connu de restriction du compte.",
                  "Des connecteurs sûrs un par un ne le sont pas forcément ensemble\u00a0: la consigne est de ne pas activer banque et mémoire en même temps.",
                ],
              },
            ]
          : [
              {
                icon: TextQuote,
                title: "Other people's text stays data",
                points: [
                  "A bank label or a message can carry a sentence aimed at the AI.",
                  "It is returned between two delimiters drawn at random, so that Claude treats it as data.",
                ],
              },
              {
                icon: KeyRound,
                title: "Who can call",
                points: [
                  "OAuth 2.1 with Google sign-in and PKCE; a single account authorised, re-checked on every call.",
                  "The MCP endpoints only answer the address ranges published by Anthropic.",
                  "Unprivileged containers, read-only files, capped CPU and memory.",
                ],
              },
              {
                icon: Gauge,
                title: "Capped calls to third-party APIs",
                points: [
                  "Bank: three reads a day against a quota of four.",
                  "Garmin: at most one request every two seconds, the pause doubled on each refusal.",
                  "Linky: at most three calls a day, no retry after an error.",
                ],
              },
              {
                icon: Activity,
                title: "Run as a production service",
                points: [
                  "Updates by script, returning to the previous image if the health check fails.",
                  "Logs keep a trace of each call, without the content of responses.",
                  "WhatsApp archive encrypted (AES-256-GCM), purged after 90 days for groups, six months for private conversations.",
                  "More than 600 tests against fake APIs: none calls the network.",
                ],
              },
              {
                icon: TriangleAlert,
                title: "Limits and risks I accept",
                points: [
                  "No real time: the bank is refreshed three times a day, Linky stops at the previous day.",
                  "WhatsApp goes through an unofficial client, with a known risk of account restriction.",
                  "Connectors that are safe one by one are not necessarily safe together: the rule is not to enable bank and memory at once.",
                ],
              },
            ]
      }
    />
  );
}
