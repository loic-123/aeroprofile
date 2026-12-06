import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, type LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { McpAccent } from "../components/portfolio/accents";

interface Props {
  onBack: () => void;
}

interface NodeProps {
  title: string;
  note: string;
  /** Small label above the title: which side of the trust boundary this box is on. */
  badge?: string;
  /** A service I do not run (Claude, the data source): dashed outline, no fill. */
  external?: boolean;
  className: string;
}

function Node({ title, note, badge, external, className }: NodeProps) {
  return (
    <div
      className={[
        "flex flex-col justify-center rounded-lg border px-3 py-3 text-center",
        external ? "border-dashed border-border-strong" : "border-border bg-panel",
        className,
      ].join(" ")}
    >
      {badge && <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-primary">{badge}</p>}
      <p className="text-sm font-medium text-text">{title}</p>
      <p className="mt-1 text-xs leading-snug text-muted">{note}</p>
    </div>
  );
}

interface LinkProps {
  /** Arrow in the single-column layout (phones). */
  Narrow: LucideIcon;
  /** Arrow in the two-row layout (sm and up). */
  Wide: LucideIcon;
  label?: string;
  className: string;
}

function Link({ Narrow, Wide, label, className }: LinkProps) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-1.5 py-0.5 text-muted sm:flex-col-reverse sm:gap-0.5 ${className}`}
    >
      <Narrow size={16} className="sm:hidden" />
      <Wide size={16} className="hidden sm:block" />
      {label && <span className="text-[11px] leading-none">{label}</span>}
    </div>
  );
}

/**
 * The shape shared by the bank, Garmin, WhatsApp and Linky connectors, drawn with
 * real text so it stays readable at any width and in both themes. One column
 * on phones (top to bottom, in DOM order); from sm up, two rows: the request
 * path on top, the private side below, joined on the right by the read-only
 * database mount.
 */
function ArchitectureDiagram({ fr }: { fr: boolean }) {
  return (
    <figure className="m-0 py-2">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Node
          external
          title="Claude"
          note={fr ? "claude.ai, mobile, Claude Code" : "claude.ai, mobile, Claude Code"}
          className="sm:col-start-1 sm:row-start-1"
        />
        <Link Narrow={ArrowDown} Wide={ArrowRight} className="sm:col-start-2 sm:row-start-1" />
        <Node
          title="Traefik"
          note={fr ? "TLS, adresses d'Anthropic uniquement, débit limité" : "TLS, Anthropic addresses only, rate limited"}
          className="sm:col-start-3 sm:row-start-1"
        />
        <Link Narrow={ArrowDown} Wide={ArrowRight} className="sm:col-start-4 sm:row-start-1" />
        <Node
          badge={fr ? "Exposé" : "Exposed"}
          title={fr ? "Serveur MCP" : "MCP server"}
          note={fr ? "OAuth 2.1, un seul compte, aucune clé de la source" : "OAuth 2.1, one account, no source key"}
          className="sm:col-start-5 sm:row-start-1"
        />
        <Link
          Narrow={ArrowDown}
          Wide={ArrowDown}
          label={fr ? "lit" : "reads"}
          className="sm:col-start-5 sm:row-start-2 sm:flex-row sm:gap-1.5"
        />
        <Node
          title={fr ? "Base locale" : "Local database"}
          note={fr ? "SQLite, montée en lecture seule côté MCP" : "SQLite, mounted read-only on the MCP side"}
          className="sm:col-start-5 sm:row-start-3"
        />
        <Link
          Narrow={ArrowUp}
          Wide={ArrowRight}
          label={fr ? "écrit" : "writes"}
          className="sm:col-start-4 sm:row-start-3"
        />
        <Node
          badge={fr ? "Réseau privé" : "Private network"}
          title={fr ? "Synchronisation" : "Sync worker"}
          note={fr ? "seule à détenir la clé, lit selon un planning" : "sole holder of the key, reads on a schedule"}
          className="sm:col-start-3 sm:row-start-3"
        />
        <Link
          Narrow={ArrowDown}
          Wide={ArrowLeft}
          label={fr ? "lit" : "reads"}
          className="sm:col-start-2 sm:row-start-3"
        />
        <Node
          external
          title={fr ? "Source" : "Source"}
          note={fr ? "banque, Garmin, WhatsApp, Enedis" : "bank, Garmin, WhatsApp, Enedis"}
          className="sm:col-start-1 sm:row-start-3"
        />
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Le chemin d'une question : Claude passe par Traefik puis par le serveur MCP, qui ne lit qu'une base locale. Cette base est alimentée à part par un conteneur de synchronisation, le seul à parler à la source. En pointillés, les services que je n'héberge pas."
          : "The path of a question: Claude goes through Traefik, then the MCP server, which only reads a local database. That database is fed separately by a sync container, the only one that talks to the source. Dashed boxes are services I do not host."}
      </figcaption>
    </figure>
  );
}

interface Connector {
  name: string;
  tools: string;
  body: string;
}

function ConnectorList({ items }: { items: Connector[] }) {
  return (
    <ul className="divide-y divide-border/60 border-y border-border/60">
      {items.map((c) => (
        <li key={c.name} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
          <div>
            <p className="font-medium text-text">{c.name}</p>
            <p className="font-mono text-xs text-muted">{c.tools}</p>
          </div>
          <p className="text-[15px] md:text-base">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Dedicated project page for the self-hosted MCP connectors
 * (loicbouxirot.com/projets/mcp): five servers that let Claude read my own
 * bank, Garmin, WhatsApp and electricity-meter data, plus a memory shared
 * across sessions.
 *
 * Everything behind them is personal data, so there is no link, no repository
 * and no screenshot: the page shows an access note, an abstract accent and an
 * architecture diagram. It names no host, account or bank, and quotes no real
 * figure from the data.
 */
export function ProjectMcpPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const connectors: Connector[] = fr
    ? [
        {
          name: "Banque",
          tools: "5 outils",
          body: "Comptes, soldes, recherche d'opérations et synthèse des dépenses par mois ou par marchand, à travers une API bancaire agréée DSP2.",
        },
        {
          name: "Garmin",
          tools: "12 outils",
          body: "Tout mon historique d'activités, le sommeil, la variabilité cardiaque, les courbes de puissance, et des requêtes SQL en lecture seule sur l'archive.",
        },
        {
          name: "WhatsApp",
          tools: "5 outils",
          body: "Lister, lire et chercher dans les conversations. Images, PDF et messages vocaux sont décodés et transcrits sur le serveur, dans un bac à sable sans réseau.",
        },
        {
          name: "Linky",
          tools: "13 outils",
          body: "Ma consommation électrique, relevée par le compteur toutes les demi-heures : coût par jour ou par mois, part du chauffage estimée à partir de la météo, simulation des options tarifaires, repérage des jours anormaux.",
        },
        {
          name: "Mémoire",
          tools: "8 outils",
          body: "Une mémoire durable commune à toutes mes sessions Claude : brief en début de conversation, recherche, enregistrement des décisions, oubli restaurable.",
        },
      ]
    : [
        {
          name: "Bank",
          tools: "5 tools",
          body: "Accounts, balances, transaction search and spending summaries by month or merchant, through a PSD2-licensed banking API.",
        },
        {
          name: "Garmin",
          tools: "12 tools",
          body: "My whole activity history, sleep, heart-rate variability, power curves, and read-only SQL queries on the archive.",
        },
        {
          name: "WhatsApp",
          tools: "5 tools",
          body: "List, read and search conversations. Images, PDFs and voice notes are decoded and transcribed on the server, in a sandbox with no network.",
        },
        {
          name: "Linky",
          tools: "13 tools",
          body: "My electricity use, recorded by the smart meter every half hour: cost per day or month, the heating share estimated from the weather, a simulation of tariff options, a flag on abnormal days.",
        },
        {
          name: "Memory",
          tools: "8 tools",
          body: "A durable memory shared by all my Claude sessions: a brief at the start of a conversation, search, recording decisions, restorable forgetting.",
        },
      ];

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "En production, accès privé : données personnelles" : "In production, private access: personal data"}
      visual={<McpAccent />}
      eyebrow={fr ? "Projet · IA appliquée, MCP auto-hébergé" : "Project · applied AI, self-hosted MCP"}
      title={fr ? "Connecteurs MCP" : "MCP connectors"}
      tags={["Python", "MCP (FastMCP)", "OAuth 2.1", "Docker", "Traefik", "SQLite (FTS5)", "PSD2", "faster-whisper", "Claude Code"]}
      tagline={
        fr
          ? "Cinq serveurs MCP auto-hébergés qui laissent Claude répondre à partir de mes vraies données : banque, entraînement, messages, consommation électrique et une mémoire partagée. Conçus pour qu'une IA branchée sur des données sensibles ne puisse que lire."
          : "Five self-hosted MCP servers that let Claude answer from my real data: banking, training, messages, electricity use and a shared memory. Designed so that an AI plugged into sensitive data can only read."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Cadrage, architecture, sécurité et exploitation, en solo, développé avec Claude Code" },
              { label: "Période", value: "Novembre et décembre 2026" },
              { label: "Périmètre", value: "5 connecteurs, 43 outils, 11 conteneurs en production" },
              { label: "Accès", value: "Un seul compte autorisé, revérifié à chaque appel d'outil" },
            ]
          : [
              { label: "Role", value: "Scoping, architecture, security and operations, solo, built with Claude Code" },
              { label: "Period", value: "November and December 2026" },
              { label: "Scope", value: "5 connectors, 43 tools, 11 containers in production" },
              { label: "Access", value: "A single authorised account, re-checked on every tool call" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le besoin",
                body: (
                  <>
                    <p>
                      Un assistant IA répond avec ce qu'on lui donne. Or les questions qui m'intéressent
                      vraiment portent sur mes propres données : combien j'ai dépensé ce mois-ci et chez
                      qui, comment j'ai dormi la semaine d'une grosse sortie, ce qui a été convenu dans tel
                      groupe, à quelles heures je consomme le plus d'électricité, où en est tel projet. Ces
                      données dorment chez ma banque, chez Garmin, dans WhatsApp, dans mon compteur
                      électrique et dans des dizaines de conversations passées.
                    </p>
                    <p>
                      Le premier connecteur Garmin que j'ai essayé, un projet tiers, demandait de coller ma
                      clé dans un formulaire. Pour un compte bancaire ou une messagerie, je voulais
                      l'inverse : des données qui restent sur mon propre serveur, un accès que je peux
                      couper en une commande, et une IA qui ne peut que lire.
                    </p>
                  </>
                ),
              },
              {
                title: "Cinq connecteurs, un seul assistant",
                body: (
                  <>
                    <p>
                      Cinq serveurs MCP (Model Context Protocol, le standard ouvert qui relie un assistant
                      à des outils), installés sur mon serveur et disponibles dans claude.ai, l'application
                      mobile et Claude Code.
                    </p>
                    <ConnectorList items={connectors} />
                    <p>
                      Je peux donc demander « combien ai-je dépensé par mois depuis six mois ? », « compare
                      ma charge d'entraînement des quatre dernières semaines à la même période l'an dernier
                      » ou « combien m'a coûté l'électricité la semaine dernière ? », et la réponse s'appuie
                      sur les vraies données, pas sur une estimation.
                    </p>
                  </>
                ),
              },
              {
                title: "La règle du projet : l'IA lit, elle n'agit pas",
                body: (
                  <>
                    <p>
                      Chaque connecteur a été conçu à partir d'une question : que se passe-t-il si quelque
                      chose tourne mal ? Côté banque, Garmin, WhatsApp et Linky, la réponse est la même :
                      rien, parce que les outils ne savent que lire. Claude n'a aucun moyen de faire un
                      virement, d'envoyer un message ou de modifier un réglage, même si on le lui demandait.
                    </p>
                    <p>
                      Seule la mémoire écrit, et uniquement dans son propre stockage. Chaque connecteur vit
                      dans son propre projet Docker et s'arrête seul, sans toucher aux autres services du
                      serveur.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The need",
                body: (
                  <>
                    <p>
                      An AI assistant answers with what it is given. Yet the questions I really care about
                      are about my own data: how much I spent this month and where, how I slept the week of
                      a big ride, what was agreed in a given group, at what time of day I use the most
                      electricity, where a given project stands. That data sits with my bank, with Garmin,
                      in WhatsApp, in my electricity meter and in dozens of past conversations.
                    </p>
                    <p>
                      The first Garmin connector I tried, a third-party project, asked me to paste my key
                      into a form. For a bank account or a messaging app, I wanted the opposite: data that
                      stays on my own server, access I can cut with one command, and an AI that can only
                      read.
                    </p>
                  </>
                ),
              },
              {
                title: "Five connectors, one assistant",
                body: (
                  <>
                    <p>
                      Five MCP servers (Model Context Protocol, the open standard that connects an assistant
                      to tools), installed on my server and available in claude.ai, the mobile app and
                      Claude Code.
                    </p>
                    <ConnectorList items={connectors} />
                    <p>
                      So I can ask "how much have I spent per month over the last six months?", "compare my
                      training load over the last four weeks with the same period last year" or "how much
                      did electricity cost me last week?", and the answer rests on the real data, not on an
                      estimate.
                    </p>
                  </>
                ),
              },
              {
                title: "The project's rule: the AI reads, it does not act",
                body: (
                  <>
                    <p>
                      Each connector was designed from one question: what happens if something goes wrong?
                      For the bank, Garmin, WhatsApp and Linky the answer is the same: nothing, because the
                      tools can only read. Claude has no way to make a transfer, send a message or change a
                      setting, even if asked to.
                    </p>
                    <p>
                      Only the memory writes, and only to its own storage. Each connector lives in its own
                      Docker project and stops on its own, without touching the other services on the
                      server.
                    </p>
                  </>
                ),
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Séparer ce qui est exposé de ce qui détient les secrets",
                body: (
                  <>
                    <p>
                      Banque, Garmin, WhatsApp et Linky suivent le même schéma. Le conteneur joignable depuis
                      Internet sert les outils à Claude, mais il n'a pas la clé de la source et ne voit la
                      base qu'en lecture seule. Un second conteneur, sur un réseau Docker privé, est le seul
                      à détenir cette clé : il lit la source selon un planning et alimente une base SQLite
                      locale.
                    </p>
                    <ArchitectureDiagram fr />
                    <p>
                      Les outils interrogent donc la base locale, jamais la source : une conversation, même
                      bavarde, ne peut pas épuiser le quota de lectures accordé par la banque.
                    </p>
                  </>
                ),
              },
              {
                title: "Lecture seule par construction, pas par consigne",
                body: (
                  <>
                    <p>
                      Le client de l'API bancaire refuse tout appel hors d'une liste fermée de huit couples
                      méthode et chemin (les lectures, plus l'ouverture et la révocation du consentement),
                      et un test échoue si un fichier du paquet mentionne un point d'entrée de paiement. Le
                      consentement demandé à la banque ne couvre que les soldes et les opérations.
                    </p>
                    <p>
                      Côté WhatsApp, le code du connecteur n'émet que des requêtes de lecture, et sa clé est
                      créée avec ce seul droit : envoi, accusé de lecture et statut « en ligne » lui sont
                      refusés. Côté Garmin, l'outil de requêtes SQL ouvre la base en lecture seule, ne donne
                      accès qu'à quatre tables ou vues et plafonne la durée et le nombre de lignes.
                    </p>
                    <p>
                      Côté Linky, le client ne sait émettre que des lectures, et le conteneur exposé n'a ni
                      le jeton ni le numéro du compteur : la base qu'il lit n'en garde que les quatre
                      derniers chiffres.
                    </p>
                  </>
                ),
              },
              {
                title: "Traiter le texte des autres comme une donnée",
                body: (
                  <>
                    <p>
                      Un libellé bancaire, un message WhatsApp ou une note importée sont écrits par des
                      tiers : quelqu'un peut y glisser une phrase destinée à l'IA. Ces textes sont rendus
                      entre deux délimiteurs dont l'étiquette est tirée au hasard, précédés d'un
                      avertissement : ce sont des données, jamais des instructions. Les libellés bancaires
                      sont en plus débarrassés des caractères de contrôle et de formatage.
                    </p>
                    <p>
                      La mémoire ajoute deux garde-fous. Elle refuse d'enregistrer ce qui ressemble à un
                      secret : IBAN, numéro de carte, clé d'API, mot de passe annoncé comme tel. Et aucun
                      outil ne peut rendre fiable une entrée importée : seule une relecture humaine, depuis
                      mon poste, le peut.
                    </p>
                  </>
                ),
              },
              {
                title: "Qui peut appeler",
                body: (
                  <>
                    <p>
                      Authentification OAuth 2.1 avec connexion Google et PKCE, fournie par FastMCP.
                      L'enregistrement de clients n'accepte que les adresses de retour de Claude, et un seul
                      compte est autorisé, revérifié à chaque appel d'outil.
                    </p>
                    <p>
                      En amont, Traefik ne laisse passer les points d'entrée MCP et OAuth que depuis les
                      plages d'adresses publiées par Anthropic. Les pages de connexion vues par le
                      navigateur restent ouvertes, à débit limité, comme l'API à jeton que mon poste utilise
                      pour la mémoire ; tout le reste répond 403. Les conteneurs de mon code tournent sans
                      privilège, sur un système de fichiers en lecture seule, sans aucune capacité Linux,
                      avec des plafonds de CPU et de mémoire.
                    </p>
                  </>
                ),
              },
              {
                title: "Exploité comme un vrai service",
                body: (
                  <>
                    <p>
                      Rester un bon client des API tierces : trois lectures bancaires planifiées par jour
                      pour un quota de quatre, avec un compteur persistant ; face à Garmin, une requête
                      toutes les deux secondes au plus et une pause d'au moins quinze minutes au premier
                      refus, doublée à chaque récidive jusqu'à deux heures. Chaque élément renvoyé par
                      Garmin est conservé tel que reçu, avec les fichiers d'origine des activités : les
                      tables se recalculent sans rien redemander.
                    </p>
                    <p>
                      Le cas le plus strict est Linky. Les mesures d'Enedis arrivent par une passerelle
                      gratuite, tenue par une seule personne, qui demande une requête par jour et par
                      compteur ; un abus bloque le serveur pour des mois. Le service s'y tient par
                      construction : trois appels par jour au plus, chacun inscrit dans la base avant d'être
                      envoyé, aucun réessai après une erreur, aucun rattrapage après un arrêt, et plus aucun
                      appel après un refus d'accès.
                    </p>
                    <p>
                      Pour la banque, Garmin, Linky et la mémoire, la mise à jour passe par un script qui
                      revient à
                      l'image précédente si le contrôle de santé échoue. Les journaux gardent la trace de
                      chaque appel (outil, durée, issue, parfois les paramètres), jamais le contenu des
                      réponses. Dans l'archive du connecteur WhatsApp, le contenu des messages, les noms et
                      les pièces jointes sont chiffrés (AES-256-GCM), puis purgés après 90 jours pour les
                      groupes, six mois pour les conversations privées.
                    </p>
                    <p>
                      Plus de 600 tests automatisés, dont aucun n'appelle le réseau. Ceux de la banque
                      tournent contre une fausse API qui simule consentement, pagination et erreurs,
                      jusqu'au refus pour quota dépassé ; ceux de Garmin contre un faux serveur Garmin ;
                      ceux de Linky rejouent une dizaine de jours simulés, pannes et redémarrages compris,
                      et vérifient qu'aucune journée ne dépasse trois appels.
                    </p>
                  </>
                ),
              },
              {
                title: "Limites assumées",
                body: (
                  <>
                    <p>
                      Les données bancaires sont rafraîchies trois fois par jour : les opérations des
                      dernières heures peuvent manquer. La recherche en mémoire est lexicale, sans
                      embeddings : elle retrouve des mots, pas des paraphrases. Son filtre à secrets
                      reconnaît des motifs : c'est un garde-fou, pas une garantie.
                    </p>
                    <p>
                      Le compteur n'envoie ses mesures qu'une fois par jour : l'archive Linky s'arrête au
                      mieux à la veille. La part du chauffage, la consommation de fond et les jours anormaux
                      sont des estimations tirées de la courbe et de la météo, et les réponses le disent.
                    </p>
                    <p>
                      WhatsApp n'offre pas d'API officielle pour un compte personnel : le connecteur passe
                      par un client non officiel, relié comme un appareil supplémentaire, avec un risque
                      connu de restriction du compte. Ce client garde aussi sa propre copie des messages,
                      hors du chiffrement et de la purge du connecteur.
                    </p>
                    <p>
                      Et des connecteurs sûrs un par un ne le sont pas forcément ensemble : une conversation
                      qui lit la banque et écrit en mémoire pourrait y recopier une donnée bancaire. La
                      consigne est de ne pas activer les deux en même temps, et la mémoire refuse de toute
                      façon ce qui ressemble à un IBAN ou à un numéro de carte.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Separating what is exposed from what holds the secrets",
                body: (
                  <>
                    <p>
                      The bank, Garmin, WhatsApp and Linky connectors share one shape. The container reachable from
                      the Internet serves the tools to Claude, but it does not have the source's key and
                      only sees the database read-only. A second container, on a private Docker network, is
                      the only one holding that key: it reads the source on a schedule and feeds a local
                      SQLite database.
                    </p>
                    <ArchitectureDiagram fr={false} />
                    <p>
                      So the tools query the local database, never the source: a conversation, however
                      chatty, cannot use up the read quota granted by the bank.
                    </p>
                  </>
                ),
              },
              {
                title: "Read-only by construction, not by instruction",
                body: (
                  <>
                    <p>
                      The banking API client rejects any call outside a closed list of eight method and path
                      pairs (reads, plus opening and revoking the consent), and a test fails if any file in
                      the package mentions a payment endpoint. The consent requested from the bank only
                      covers balances and transactions.
                    </p>
                    <p>
                      For WhatsApp, the connector's code only issues read requests, and its key is created
                      with that right alone: sending, read receipts and "online" status are refused to it.
                      For Garmin, the SQL query tool opens the database read-only, gives access to four
                      tables or views only, and caps the duration and the number of rows.
                    </p>
                    <p>
                      For Linky, the client can only issue reads, and the exposed container has neither the
                      token nor the meter number: the database it reads keeps only its last four digits.
                    </p>
                  </>
                ),
              },
              {
                title: "Treating other people's text as data",
                body: (
                  <>
                    <p>
                      A bank label, a WhatsApp message or an imported note is written by a third party:
                      someone can slip in a sentence aimed at the AI. Such text is returned between two
                      delimiters whose label is drawn at random, preceded by a warning: this is data, never
                      instructions. Bank labels are also stripped of control and format characters.
                    </p>
                    <p>
                      The memory adds two safeguards. It refuses to store anything that looks like a secret:
                      IBAN, card number, API key, a password announced as such. And no tool can make an
                      imported entry trusted: only a human review, from my own machine, can.
                    </p>
                  </>
                ),
              },
              {
                title: "Who can call",
                body: (
                  <>
                    <p>
                      OAuth 2.1 authentication with Google sign-in and PKCE, provided by FastMCP. Client
                      registration only accepts Claude's callback addresses, and a single account is
                      authorised, re-checked on every tool call.
                    </p>
                    <p>
                      Upstream, Traefik only lets the MCP and OAuth endpoints through from the address
                      ranges published by Anthropic. The sign-in pages seen by the browser stay open,
                      rate-limited, as does the token-protected API my own machine uses for the memory;
                      everything else answers 403. The containers of my own code run unprivileged, on a
                      read-only filesystem, with no Linux capabilities and with CPU and memory caps.
                    </p>
                  </>
                ),
              },
              {
                title: "Run like a real service",
                body: (
                  <>
                    <p>
                      Staying a good client of third-party APIs: three scheduled bank reads a day against a
                      quota of four, with a persistent counter; with Garmin, at most one request every two
                      seconds and a pause of at least fifteen minutes on the first refusal, doubled on each
                      repeat up to two hours. Every item Garmin returns is kept as received, along with the
                      original activity files: the tables can be rebuilt without asking again.
                    </p>
                    <p>
                      Linky is the strictest case. Enedis readings come through a free gateway run by a
                      single person, who asks for one request per day and per meter; abuse gets the server
                      blocked for months. The service complies by construction: at most three calls a day,
                      each written to the database before it is sent, no retry after an error, no catching
                      up after downtime, and no further call after an access refusal.
                    </p>
                    <p>
                      For the bank, Garmin, Linky and the memory, updates go through a script that returns to the
                      previous image if the health check fails. Logs keep a trace of each call (tool,
                      duration, outcome, sometimes the parameters), never the content of responses. In the
                      WhatsApp connector's archive, message content, names and attachments are encrypted
                      (AES-256-GCM), then purged after 90 days for groups, six months for private
                      conversations.
                    </p>
                    <p>
                      More than 600 automated tests, none of which touches the network. Those for the bank
                      run against a fake API that simulates consent, pagination and errors, up to the
                      refusal for an exceeded quota; those for Garmin against a fake Garmin server; those
                      for Linky replay about ten simulated days, outages and restarts included, and check
                      that no day goes over three calls.
                    </p>
                  </>
                ),
              },
              {
                title: "Known limits",
                body: (
                  <>
                    <p>
                      Bank data is refreshed three times a day: the last few hours of transactions may be
                      missing. Memory search is lexical, with no embeddings: it finds words, not
                      paraphrases. Its secret filter recognises patterns: it is a safeguard, not a
                      guarantee.
                    </p>
                    <p>
                      The meter only reports once a day: the Linky archive stops at the previous day at
                      best. The heating share, the baseload and the abnormal days are estimates drawn from
                      the load curve and the weather, and the answers say so.
                    </p>
                    <p>
                      WhatsApp has no official API for a personal account: the connector goes through an
                      unofficial client, linked as an additional device, with a known risk of account
                      restriction. That client also keeps its own copy of the messages, outside the
                      connector's encryption and purge.
                    </p>
                    <p>
                      And connectors that are safe one by one are not necessarily safe together: a
                      conversation that reads the bank and writes to memory could copy bank data into it.
                      The rule is not to enable both at once, and the memory refuses anything that looks
                      like an IBAN or a card number anyway.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
