import { Brain, Check, Database, Landmark, MessageCircle, Watch, Zap, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/**
 * Diagrams of the MCP connectors, drawn with real text and CSS boxes so they
 * stay sharp and readable at any width and in both themes:
 *
 *  - DiagramOverview: the five connectors side by side, layer by layer;
 *  - DiagramLoopMap: the shape one connector follows, the question along the
 *    top, the data along the bottom, meeting at the local database;
 *  - DiagramNeed: the questions I wanted answered, where their data sits,
 *    and what I wanted from a connector;
 *  - DiagramMemory: who reads and feeds the shared memory, and where an
 *    entry is kept (its own sub-page, ProjectMcpMemoryPage).
 *
 * Arrows and their labels are decorative (aria-hidden): each figure carries
 * a caption that states the same flow in words.
 */

type Tone = "default" | "external" | "claude" | "store";

const TONE: Record<Tone, string> = {
  default: "border-border-strong/70 bg-panel shadow-e1",
  // A service I do not run: dashed outline, no fill.
  external: "border-dashed border-muted/60",
  // The assistant: the one inverted block of the figure.
  claude: "border-text bg-text",
  // The local copy, where both paths meet.
  store: "border-accent-border bg-panel shadow-e1",
};

interface BlockProps {
  title: string;
  note?: string;
  tone?: Tone;
  className?: string;
}

export function Block({ title, note, tone = "default", className = "" }: BlockProps) {
  const inverse = tone === "claude";
  return (
    <div className={`flex flex-col justify-center rounded-xl border px-4 py-3.5 text-center ${TONE[tone]} ${className}`}>
      <p
        className={`flex items-center justify-center gap-2 text-[15px] font-semibold leading-snug ${
          inverse ? "text-bg" : "text-text"
        }`}
      >
        {tone === "store" && <Database size={15} className="shrink-0 text-accent" aria-hidden />}
        {title}
      </p>
      {note && <p className={`mt-1 text-[13px] leading-snug ${inverse ? "text-bg/75" : "text-muted"}`}>{note}</p>}
    </div>
  );
}

interface ZoneProps {
  label?: string;
  /** The private Docker network, nested in the server zone. */
  inner?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Zone({ label, inner, className = "", style, children }: ZoneProps) {
  return (
    <div
      style={style}
      className={`relative border ${
        inner ? "rounded-xl border-dashed border-primary/50 bg-primary/[0.07]" : "rounded-2xl border-primary/25 bg-primary/[0.06]"
      } ${className}`}
    >
      {label && (
        <p className="absolute left-4 top-3 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-primary">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}

function Head({ className = "" }: { className?: string }) {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" className={`shrink-0 ${className}`}>
      <path d="M0 .5 8 5 0 9.5z" fill="currentColor" />
    </svg>
  );
}

interface ArrowProps {
  label?: string;
  /** Points up (vertical) or left (horizontal) instead of down or right. */
  back?: boolean;
  /** A head at both ends. */
  both?: boolean;
  className?: string;
  labelClassName?: string;
}

/** Vertical link, label on its right. `className` sets its height. */
export function VArrow({ label, back, both, className = "h-11" }: ArrowProps) {
  return (
    <div aria-hidden className={`relative mx-auto flex w-2.5 flex-col items-center text-primary ${className}`}>
      {(back || both) && <Head className="-rotate-90" />}
      <span className="w-[1.5px] flex-1 bg-current" />
      {(!back || both) && <Head className="rotate-90" />}
      {label && (
        <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-[13px] text-muted-strong">
          {label}
        </span>
      )}
    </div>
  );
}

/** Horizontal link, label above. */
export function HArrow({ label, back, both, className = "", labelClassName = "inset-x-0" }: ArrowProps) {
  return (
    <div aria-hidden className={`relative flex items-center text-primary ${className}`}>
      {(back || both) && <Head className="rotate-180" />}
      <span className="h-[1.5px] flex-1 bg-current" />
      {(!back || both) && <Head />}
      {label && (
        <span className={`absolute bottom-full mb-1.5 text-center text-xs leading-tight text-muted-strong ${labelClassName}`}>
          {label}
        </span>
      )}
    </div>
  );
}

/** Frame shared by the figures: a quiet dotted sheet, then the caption. */
export function Canvas({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="m-0">
      <div className="rounded-2xl border border-border bg-bg-elev px-5 py-8 [background-image:radial-gradient(rgb(var(--c-border-strong)/0.5)_1px,transparent_1px)] [background-size:18px_18px] sm:px-8 md:px-10 md:py-12">
        {children}
      </div>
      <figcaption className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

function PathTitle({ n, className = "", children }: { n: string; className?: string; children: ReactNode }) {
  return (
    <p className={`flex items-baseline gap-2.5 whitespace-nowrap text-[15px] font-semibold text-text ${className}`}>
      <span className="font-mono text-xs font-normal text-primary">{n}</span>
      {children}
    </p>
  );
}

interface Copy {
  claudeNote: string;
  vps: string;
  privateNet: string;
  path1: string;
  path2: string;
  ask: string;
  pass: string;
  reads: string;
  writes: string;
  pulls: string;
  traefik: string;
  traefikNote: string;
  mcp: string;
  mcpNote: string;
  store: string;
  storeNote: string;
  sync: string;
  syncNote: string;
  source: string;
  sourceNote: string;
}

const COPY: Record<"fr" | "en", Copy> = {
  fr: {
    claudeNote: "claude.ai, application mobile, Claude Code",
    vps: "Mon serveur",
    privateNet: "Réseau Docker privé",
    path1: "Le chemin d'une question",
    path2: "D'où vient la copie",
    ask: "pose une question",
    pass: "laisse passer",
    reads: "lit seulement",
    writes: "écrit la copie",
    pulls: "lit, selon un planning",
    traefik: "Traefik, l'entrée unique",
    traefikNote: "Connexion chiffrée, adresses d'Anthropic uniquement, débit limité.",
    mcp: "Serveur MCP, le seul exposé",
    mcpNote: "Connexion OAuth 2.1, un seul compte autorisé, aucune clé de la source.",
    store: "Base SQLite",
    storeNote: "La copie locale, celle que Claude consulte.",
    sync: "Synchronisation",
    syncNote: "La seule à détenir la clé de la source. Injoignable depuis Internet.",
    source: "La source",
    sourceNote: "Banque, Garmin, WhatsApp, Enedis. Accès en lecture uniquement.",
  },
  en: {
    claudeNote: "claude.ai, mobile app, Claude Code",
    vps: "My server",
    privateNet: "Private Docker network",
    path1: "The path of a question",
    path2: "Where the copy comes from",
    ask: "asks a question",
    pass: "lets through",
    reads: "reads only",
    writes: "writes the copy",
    pulls: "reads, on a schedule",
    traefik: "Traefik, the single entry",
    traefikNote: "Encrypted connection, Anthropic addresses only, rate limited.",
    mcp: "MCP server, the only one exposed",
    mcpNote: "OAuth 2.1 sign-in, a single authorised account, no source key.",
    store: "SQLite database",
    storeNote: "The local copy, the one Claude queries.",
    sync: "Sync worker",
    syncNote: "The only holder of the source's key. Unreachable from the Internet.",
    source: "The source",
    sourceNote: "Bank, Garmin, WhatsApp, Enedis. Read access only.",
  },
};

// ───────────────────────────────────────────────────────────────────────────
// The shape of one connector
// ───────────────────────────────────────────────────────────────────────────

export function DiagramLoopMap({ fr }: { fr: boolean }) {
  const c = COPY[fr ? "fr" : "en"];
  // A link that crosses the edge of the server zone keeps its label outside.
  const crossing = "left-0 right-5";
  return (
    <Canvas
      caption={
        fr
          ? "En haut, le chemin d'une question : Claude, Traefik, puis le serveur MCP, qui ne lit qu'une base locale. En bas, le chemin des données : un conteneur de synchronisation, seul à détenir la clé, lit la source et alimente cette base. Les deux chemins ne se rejoignent que sur la base. En pointillés, ce que je n'héberge pas."
          : "Top, the path of a question: Claude, Traefik, then the MCP server, which only reads a local database. Bottom, the path of the data: a sync container, the only holder of the key, reads the source and feeds that database. The two paths only meet at the database. Dashed, what I do not host."
      }
    >
      {/* lg and up: one grid. The server zone is a backdrop spanning the
          cells of everything I host; the two outside blocks stay on its left. */}
      <div className="mx-auto hidden max-w-[1040px] grid-cols-[minmax(0,1fr)_128px_20px_minmax(0,1fr)_112px_minmax(0,1fr)_20px] grid-rows-[44px_auto_64px_auto_20px] lg:grid">
        <Zone label={c.vps} className="col-start-3 col-end-8 row-start-1 row-end-6" />

        <PathTitle n="1" className="col-start-1 row-start-1 self-center">
          {c.path1}
        </PathTitle>
        <Block tone="claude" title="Claude" note={c.claudeNote} className="col-start-1 row-start-2" />
        <HArrow label={c.ask} labelClassName={crossing} className="z-10 col-start-2 col-end-4 row-start-2 self-center pl-2" />
        <Block title={c.traefik} note={c.traefikNote} className="z-10 col-start-4 row-start-2" />
        <HArrow label={c.pass} className="z-10 col-start-5 row-start-2 self-center px-2" />
        <Block title={c.mcp} note={c.mcpNote} className="z-10 col-start-6 row-start-2" />

        <PathTitle n="2" className="col-start-1 row-start-3 self-end pb-3">
          {c.path2}
        </PathTitle>
        <VArrow label={c.reads} className="z-10 col-start-6 row-start-3 my-2" />

        <Block tone="external" title={c.source} note={c.sourceNote} className="col-start-1 row-start-4 self-center" />
        <HArrow back label={c.pulls} labelClassName={crossing} className="z-10 col-start-2 col-end-4 row-start-4 self-center pl-2" />
        <Zone inner label={c.privateNet} className="z-10 col-start-4 row-start-4 px-3 py-9">
          <Block title={c.sync} note={c.syncNote} />
        </Zone>
        <HArrow label={c.writes} className="z-10 col-start-5 row-start-4 self-center px-2" />
        <Block tone="store" title={c.store} note={c.storeNote} className="z-10 col-start-6 row-start-4 self-center" />
      </div>

      {/* Below lg: the same blocks, top to bottom. */}
      <div className="mx-auto max-w-[460px] lg:hidden">
        <Block tone="claude" title="Claude" note={c.claudeNote} className="mx-4" />
        <VArrow label={c.ask} />
        <Zone label={c.vps} className="px-3 pb-3 pt-10">
          <Block title={c.traefik} note={c.traefikNote} />
          <VArrow label={c.pass} />
          <Block title={c.mcp} note={c.mcpNote} />
          <VArrow label={c.reads} />
          <Block tone="store" title={c.store} note={c.storeNote} />
          <VArrow back label={c.writes} />
          <Zone inner label={c.privateNet} className="px-3 pb-3 pt-10">
            <Block title={c.sync} note={c.syncNote} />
          </Zone>
        </Zone>
        <VArrow label={c.pulls} />
        <Block tone="external" title={c.source} note={c.sourceNote} className="mx-4" />
      </div>
    </Canvas>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// Overview of the five connectors
// ───────────────────────────────────────────────────────────────────────────

interface Connector {
  Icon: LucideIcon;
  name: string;
  tools: number;
  store: string;
  /** How the copy is refreshed; absent for the memory, which has no outside source. */
  sync?: string;
  source?: string;
}

const CONNECTORS: Record<"fr" | "en", Connector[]> = {
  fr: [
    { Icon: Landmark, name: "Banque", tools: 5, store: "Soldes et opérations", sync: "3 lectures par jour", source: "API bancaire agréée DSP2" },
    { Icon: Watch, name: "Garmin", tools: 12, store: "Activités, sommeil, variabilité cardiaque", sync: "Toutes les heures", source: "API officielle de Garmin" },
    { Icon: MessageCircle, name: "WhatsApp", tools: 5, store: "Messages chiffrés, purgés après 90 jours à 6 mois", sync: "À chaque message reçu", source: "Client relié comme un appareil" },
    { Icon: Zap, name: "Linky", tools: 13, store: "Courbe de charge, température", sync: "1 passage par jour", source: "Enedis, par une passerelle" },
    { Icon: Brain, name: "Mémoire", tools: 8, store: "Notes datées, index de recherche" },
  ],
  en: [
    { Icon: Landmark, name: "Bank", tools: 5, store: "Balances and transactions", sync: "3 reads a day", source: "PSD2-licensed banking API" },
    { Icon: Watch, name: "Garmin", tools: 12, store: "Activities, sleep, heart-rate variability", sync: "Every hour", source: "Garmin's official API" },
    { Icon: MessageCircle, name: "WhatsApp", tools: 5, store: "Encrypted messages, purged after 90 days to 6 months", sync: "On every message received", source: "Client linked as a device" },
    { Icon: Zap, name: "Linky", tools: 13, store: "Load curve, temperature", sync: "1 pass a day", source: "Enedis, through a gateway" },
    { Icon: Brain, name: "Memory", tools: 8, store: "Dated notes, search index" },
  ],
};

/** A cell of the overview grid: smaller than a Block, same vocabulary. */
function Cell({ title, note, tone = "default", className = "", style }: BlockProps & { style?: CSSProperties }) {
  return (
    <div
      style={style}
      className={`flex flex-col justify-center rounded-lg border px-2.5 py-2.5 text-center ${TONE[tone]} ${className}`}
    >
      <p className="text-[13px] font-semibold leading-snug text-text">{title}</p>
      {note && <p className="mt-0.5 text-xs leading-snug text-muted">{note}</p>}
    </div>
  );
}

function RowLabel({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <p
      style={style}
      className={`self-center pr-3 font-mono text-[10px] uppercase leading-tight tracking-[0.14em] text-muted ${className}`}
    >
      {children}
    </p>
  );
}

const OVERVIEW_COLS = "grid grid-cols-[92px_repeat(5,minmax(0,1fr))] gap-x-3";
/** Grid row of the private network, the last one inside the server zone. */
const SYNC_ROW = 7;

export function DiagramOverview({ fr }: { fr: boolean }) {
  const c = COPY[fr ? "fr" : "en"];
  const list = CONNECTORS[fr ? "fr" : "en"];
  const tools = (n: number) => (fr ? `${n} outils` : `${n} tools`);
  const noSource = fr
    ? "Pas de source externe : la mémoire écrit dans son propre stockage."
    : "No outside source: the memory writes to its own storage.";

  return (
    <Canvas
      caption={
        fr
          ? "Claude ne parle qu'aux serveurs MCP, à travers Traefik. Chaque serveur lit une copie locale ; cette copie est alimentée par un conteneur de synchronisation, isolé sur un réseau privé, le seul à parler à la source. La mémoire fait exception : elle n'a pas de source externe et écrit dans son propre stockage."
          : "Claude only talks to the MCP servers, through Traefik. Each server reads a local copy; that copy is fed by a sync container, isolated on a private network, the only one that talks to the source. The memory is the exception: it has no outside source and writes to its own storage."
      }
    >
      {/* xl and up: a grid, one column per connector, one row per layer.
          Rows 1 to 6 fill in order; the private-network row is placed by
          hand, so that its dashed band can sit behind four of its cells. */}
      <div className="mx-auto hidden max-w-[1180px] xl:block">
        <Block tone="claude" title="Claude" note={c.claudeNote} className="mx-auto max-w-[360px]" />
        <VArrow label={c.ask} />
        <Zone label={c.vps} className="px-5 pb-5 pt-10">
          <div className={OVERVIEW_COLS}>
            <RowLabel>{fr ? "Entrée unique" : "Single entry"}</RowLabel>
            <Cell title="Traefik" note={c.traefikNote} className="col-span-5" />

            <span />
            {list.map((k) => (
              <VArrow key={k.name} className="h-8" />
            ))}

            <RowLabel>{fr ? "Exposé" : "Exposed"}</RowLabel>
            {list.map((k) => (
              <div key={k.name} className={`flex flex-col rounded-lg border px-2.5 pb-2.5 pt-3 text-center ${TONE.default}`}>
                <k.Icon size={18} className="mx-auto mb-1.5 text-primary" aria-hidden />
                <p className="text-sm font-semibold leading-snug text-text">{k.name}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted">
                  {fr ? "Serveur MCP" : "MCP server"} · {tools(k.tools)}
                </p>
              </div>
            ))}

            <span />
            {list.map((k) =>
              k.sync ? (
                <VArrow key={k.name} className="h-9" label={fr ? "lit" : "reads"} />
              ) : (
                <VArrow key={k.name} both className="h-9" label={fr ? "lit, écrit" : "reads, writes"} />
              ),
            )}

            <RowLabel>{fr ? "Copie locale" : "Local copy"}</RowLabel>
            {list.map((k) => (
              <Cell
                key={k.name}
                tone="store"
                title={k.sync ? "SQLite" : fr ? "Fichiers et SQLite" : "Files and SQLite"}
                note={k.store}
              />
            ))}

            <span />
            {list.map((k) =>
              k.sync ? <VArrow key={k.name} back className="h-9" label={fr ? "écrit" : "writes"} /> : <span key={k.name} />,
            )}

            <RowLabel className="text-primary" style={{ gridRow: SYNC_ROW, gridColumn: 1 }}>
              {fr ? "Réseau privé" : "Private network"}
            </RowLabel>
            <Zone inner style={{ gridRow: SYNC_ROW, gridColumn: "2 / 6" }} />
            {list.map((k, i) =>
              k.sync ? (
                <Cell
                  key={k.name}
                  title={c.sync}
                  note={k.sync}
                  className="relative m-2"
                  style={{ gridRow: SYNC_ROW, gridColumn: i + 2 }}
                />
              ) : (
                <p
                  key={k.name}
                  style={{ gridRow: SYNC_ROW, gridColumn: i + 2 }}
                  className="self-center px-1 text-center text-xs leading-snug text-muted"
                >
                  {noSource}
                </p>
              ),
            )}
          </div>
        </Zone>
        <div className={`${OVERVIEW_COLS} px-[21px]`}>
          <span />
          {list.map((k) =>
            k.sync ? <VArrow key={k.name} back className="h-9" label={fr ? "lit" : "reads"} /> : <span key={k.name} />,
          )}
          <RowLabel>{fr ? "Source" : "Source"}</RowLabel>
          {list.map((k) => (k.source ? <Cell key={k.name} tone="external" title={k.source} /> : <span key={k.name} />))}
        </div>
      </div>

      {/* Below xl: one card per connector, the same layers as lines. */}
      <div className="mx-auto max-w-[760px] xl:hidden">
        <Block tone="claude" title="Claude" note={c.claudeNote} className="mx-4" />
        <VArrow label={c.ask} />
        <Zone label={c.vps} className="px-3 pb-3 pt-10">
          <Block title="Traefik" note={c.traefikNote} />
          <VArrow />
          <ul className="grid gap-3 sm:grid-cols-2">
            {list.map((k, i) => (
              <li
                key={k.name}
                // An odd count leaves the last card alone on its row: it takes the row.
                className={`rounded-xl border px-4 py-3.5 ${TONE.default} ${
                  i === list.length - 1 && list.length % 2 ? "sm:col-span-2" : ""
                }`}
              >
                <p className="flex items-center gap-2 text-[15px] font-semibold text-text">
                  <k.Icon size={16} className="text-primary" aria-hidden />
                  {k.name}
                  <span className="ml-auto text-xs font-normal text-muted">{tools(k.tools)}</span>
                </p>
                <dl className="mt-2 space-y-1 text-[13px] leading-snug">
                  {(
                    [
                      [fr ? "Copie locale" : "Local copy", k.store],
                      [fr ? "Synchronisation" : "Sync", k.sync],
                      [fr ? "Source" : "Source", k.source],
                    ] as const
                  ).map(([label, value]) =>
                    value ? (
                      <div key={label} className="flex gap-2">
                        <dt className="w-[6.5rem] shrink-0 text-muted">{label}</dt>
                        <dd className="text-muted-strong">{value}</dd>
                      </div>
                    ) : null,
                  )}
                </dl>
                {!k.sync && <p className="mt-1 text-[13px] leading-snug text-muted">{noSource}</p>}
              </li>
            ))}
          </ul>
        </Zone>
      </div>
    </Canvas>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// The need: my questions, and where their data sits
// ───────────────────────────────────────────────────────────────────────────

interface NeedCopy {
  asked: string;
  sits: string;
  rows: { question: string; source: string }[];
  wanted: string;
  wants: string[];
  caption: string;
}

const NEED: Record<"fr" | "en", NeedCopy> = {
  fr: {
    asked: "Les questions qui m'intéressent",
    sits: "Où se trouvent ces données",
    rows: [
      { question: "Combien ai-je dépensé ce mois-ci, et chez qui ?", source: "Ma banque" },
      { question: "Comment ai-je dormi la semaine d'une grosse sortie ?", source: "Garmin" },
      { question: "Qu'est-ce qui a été convenu dans tel groupe ?", source: "WhatsApp" },
      { question: "À quelles heures est-ce que je consomme le plus d'électricité ?", source: "Mon compteur électrique" },
      { question: "Où en est tel projet ?", source: "Des dizaines de conversations passées" },
    ],
    wanted: "Ce que je voulais",
    wants: [
      "Des données qui restent sur mon propre serveur",
      "Un accès que je peux couper en une commande",
      "Une IA qui ne peut que lire",
    ],
    caption:
      "Le premier connecteur Garmin que j'ai essayé, un projet tiers, demandait de coller ma clé dans un formulaire ; pour un compte bancaire ou une messagerie, je voulais l'inverse.",
  },
  en: {
    asked: "The questions I care about",
    sits: "Where that data sits",
    rows: [
      { question: "How much did I spend this month, and where?", source: "My bank" },
      { question: "How did I sleep the week of a big ride?", source: "Garmin" },
      { question: "What was agreed in a given group?", source: "WhatsApp" },
      { question: "At what time of day do I use the most electricity?", source: "My electricity meter" },
      { question: "Where does a given project stand?", source: "Dozens of past conversations" },
    ],
    wanted: "What I wanted",
    wants: ["Data that stays on my own server", "Access I can cut with one command", "An AI that can only read"],
    caption:
      "The first Garmin connector I tried, a third-party project, asked me to paste my key into a form; for a bank account or a messaging app, I wanted the opposite.",
  },
};

const NEED_ICON: LucideIcon[] = [Landmark, Watch, MessageCircle, Zap, Brain];
/** A question, a link, the place its data sits; stacked below lg. */
const NEED_COLS = "lg:grid lg:grid-cols-[minmax(0,1fr)_120px_minmax(0,340px)] lg:items-center";

export function DiagramNeed({ fr }: { fr: boolean }) {
  const c = NEED[fr ? "fr" : "en"];
  const heading = "font-mono text-[10px] uppercase leading-none tracking-[0.16em]";
  return (
    <Canvas caption={c.caption}>
      <div className="mx-auto max-w-[1040px]">
        <div className={`mb-3 hidden ${NEED_COLS}`}>
          <p className={`${heading} text-muted`}>{c.asked}</p>
          <span />
          <p className={`${heading} text-center text-muted`}>{c.sits}</p>
        </div>
        <ul className="space-y-5 lg:space-y-3">
          {c.rows.map((r, i) => {
            const Icon = NEED_ICON[i];
            return (
              <li key={r.source} className={NEED_COLS}>
                <p
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-[15px] font-semibold leading-snug text-text ${TONE.default}`}
                >
                  <Icon size={17} className="shrink-0 text-primary" aria-hidden />
                  {r.question}
                </p>
                <HArrow className="px-3 max-lg:hidden" />
                <VArrow className="h-6 lg:hidden" />
                <Block tone="external" title={r.source} className="py-2.5" />
              </li>
            );
          })}
        </ul>
        <div className="mt-8 border-t border-border-strong/50 pt-6">
          <p className={`${heading} text-primary`}>{c.wanted}</p>
          <ul className="mt-3 grid gap-2.5 md:grid-cols-3">
            {c.wants.map((w) => (
              <li
                key={w}
                className="flex items-start gap-2.5 rounded-xl border border-primary/40 bg-panel px-4 py-3.5 text-[15px] font-semibold leading-snug text-text shadow-e1"
              >
                <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Canvas>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// The shared memory: who reads it, who feeds it, where an entry is kept
// ───────────────────────────────────────────────────────────────────────────

const MEMORY_COPY = {
  fr: {
    vps: "Mon serveur",
    claudeNote: "Web, ordinateur et mobile. Un connecteur MCP, avec connexion Google.",
    codeNote: "Brief au démarrage, résumé en fin de session, outils par un relais local.",
    goldfishNote: "Une application tierce, qui résume mon activité sur l'ordinateur.",
    server: "Serveur mémoire",
    serverNote: "Huit outils MCP et une API à jeton. Il refuse les secrets et étiquette ce que je n'ai pas validé.",
    files: "Fichiers Markdown",
    filesNote: "Une entrée par fichier, datée, avec sa source. Ce sont eux qui font foi.",
    index: "Index de recherche",
    indexNote: "SQLite FTS5, reconstruit à partir des fichiers.",
    readsWrites: "lit et écrit",
    summaries: "résumés seulement",
    indexed: "indexés",
    searches: "cherche",
    caption:
      "claude.ai et Claude Code lisent et écrivent dans la même mémoire, par le même serveur. Goldfish n'y verse que des résumés, à sens unique. Chaque entrée est un fichier Markdown, et l'index de recherche est reconstruit à partir de ces fichiers. En pointillés, ce que je n'ai pas écrit.",
  },
  en: {
    vps: "My server",
    claudeNote: "Web, desktop and mobile. An MCP connector, with Google sign-in.",
    codeNote: "Brief at start, summary at the end of a session, tools through a local relay.",
    goldfishNote: "A third-party app that summarises my activity on the computer.",
    server: "Memory server",
    serverNote: "Eight MCP tools and a token API. It refuses secrets and labels what I have not validated.",
    files: "Markdown files",
    filesNote: "One entry per file, dated, with its source. They are the source of truth.",
    index: "Search index",
    indexNote: "SQLite FTS5, rebuilt from the files.",
    readsWrites: "reads and writes",
    summaries: "summaries only",
    indexed: "indexed",
    searches: "searches",
    caption:
      "claude.ai and Claude Code read and write to the same memory, through the same server. Goldfish only feeds it summaries, one way. Each entry is a Markdown file, and the search index is rebuilt from those files. Dashed, what I did not write.",
  },
};

export function DiagramMemory({ fr }: { fr: boolean }) {
  const c = MEMORY_COPY[fr ? "fr" : "en"];
  // A link that crosses the edge of the server zone keeps its label outside.
  const crossing = "left-0 right-5";
  const entering = "z-10 col-start-2 col-end-4 self-center pl-2";
  return (
    <Canvas caption={c.caption}>
      {/* lg and up: the three sources on the left, the server in the middle,
          its two stores on the right. The server zone is a backdrop. */}
      <div className="mx-auto hidden max-w-[1080px] grid-cols-[minmax(0,1fr)_132px_20px_minmax(0,1fr)_124px_minmax(0,1fr)_20px] grid-rows-[28px_auto_auto_auto_8px] gap-y-4 lg:grid">
        <Zone label={c.vps} className="col-start-3 col-end-8 row-start-1 row-end-6" />

        <Block tone="claude" title="claude.ai" note={c.claudeNote} className="col-start-1 row-start-2" />
        <HArrow both label={c.readsWrites} labelClassName={crossing} className={`${entering} row-start-2`} />
        <Block tone="claude" title="Claude Code" note={c.codeNote} className="col-start-1 row-start-3" />
        <HArrow both label={c.readsWrites} labelClassName={crossing} className={`${entering} row-start-3`} />
        <Block tone="external" title="Goldfish" note={c.goldfishNote} className="col-start-1 row-start-4" />
        <HArrow label={c.summaries} labelClassName={crossing} className={`${entering} row-start-4`} />

        <Block title={c.server} note={c.serverNote} className="z-10 col-start-4 row-start-2 row-end-5" />

        <HArrow both label={c.readsWrites} className="z-10 col-start-5 row-start-2 self-center px-2" />
        <Block tone="store" title={c.files} note={c.filesNote} className="z-10 col-start-6 row-start-2" />
        <VArrow label={c.indexed} className="z-10 col-start-6 row-start-3 min-h-[44px]" />
        <HArrow label={c.searches} className="z-10 col-start-5 row-start-4 self-center px-2" />
        <Block title={c.index} note={c.indexNote} className="z-10 col-start-6 row-start-4" />
      </div>

      {/* Below lg: the same blocks, top to bottom. */}
      <div className="mx-auto max-w-[460px] lg:hidden">
        <div className="mx-4 space-y-3">
          <Block tone="claude" title="claude.ai" note={c.claudeNote} />
          <Block tone="claude" title="Claude Code" note={c.codeNote} />
          <Block tone="external" title="Goldfish" note={c.goldfishNote} />
        </div>
        <VArrow />
        <Zone label={c.vps} className="px-3 pb-3 pt-10">
          <Block title={c.server} note={c.serverNote} />
          <VArrow both label={c.readsWrites} />
          <Block tone="store" title={c.files} note={c.filesNote} />
          <VArrow label={c.indexed} />
          <Block title={c.index} note={c.indexNote} />
        </Zone>
      </div>
    </Canvas>
  );
}
