import {
  Ban,
  Bot,
  Brain,
  Check,
  CheckCheck,
  CircleDashed,
  Hand,
  Inbox,
  KeyRound,
  MessagesSquare,
  Mic,
  Minus,
  PenLine,
  ScrollText,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Block, HArrow, VArrow, Zone } from "./McpDiagrams";
import { Sheet, StepLine, type Tone } from "./ProjectBlocks";

/**
 * Visuals of the proactive agent's project page. The agent works on personal
 * data, so nothing here is a capture: the conversation is a reconstructed
 * example with invented content, and the diagrams are drawn with real text.
 * Colours come from the "agent" project theme (index.css): cyan for what the
 * agent does, amber for what waits for a decision. The conversation alone
 * has its own palette (.wa-chat in index.css): it is drawn like WhatsApp,
 * light or dark with the page.
 */

// ── Reconstructed conversation (header) ────────────────────────────────────

function Bubble({
  me,
  children,
  time,
  sources,
}: {
  me?: boolean;
  children: ReactNode;
  time: string;
  /** What the agent looked at to answer, shown as small labels. */
  sources?: string[];
}) {
  return (
    <li className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[86%] rounded-lg px-3 pb-1.5 pt-2 text-[14.5px] leading-[1.38] text-[color:var(--wa-text)] shadow-[0_1px_0.5px_rgba(11,20,26,0.2)] ${
          me ? "rounded-tr-none bg-[var(--wa-out)]" : "rounded-tl-none bg-[var(--wa-in)]"
        }`}
      >
        {children}
        {sources && (
          <span className="mt-2 flex flex-wrap gap-1.5">
            {sources.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[color:var(--wa-line)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[color:var(--wa-meta)]"
              >
                {s}
              </span>
            ))}
          </span>
        )}
        <span className={`mt-0.5 flex items-center justify-end gap-1 text-[11px] ${me ? "text-[color:var(--wa-meta-out)]" : "text-[color:var(--wa-meta)]"}`}>
          {time}
          {me && <CheckCheck size={15} aria-hidden className="text-[color:var(--wa-tick)]" />}
        </span>
      </div>
    </li>
  );
}

/**
 * Two exchanges with invented content. In the morning the agent writes first:
 * it tells what is waiting for an answer, after crossing his messages, his
 * mail, his calendar and GitHub, and waits for his yes before sending. In the
 * evening he asks a short question that takes several steps to answer (his
 * calendar, the web, his memory), and the agent offers a reminder.
 */
interface Exchange {
  /** His question, when he is the one who opens the exchange. */
  ask?: string;
  text: string;
  question: string;
  sources: string[];
  reply: string;
  done: string;
}

interface ChatCopy {
  title: string;
  name: string;
  status: string;
  today: string;
  field: string;
  tag: string;
  caption: string;
  morning: Exchange;
  evening: Exchange;
}

const CHAT: Record<"fr" | "en", ChatCopy> = {
  fr: {
    title: "Ma conversation avec l'agent",
    name: "Jarvis",
    status: "en ligne",
    today: "Aujourd'hui",
    field: "Message",
    tag: "exemple reconstitué",
    caption: "Exemple reconstitué, sans donnée réelle. Les étiquettes disent ce que l'agent a consulté.",
    morning: {
      text: "Bonjour. Trois personnes attendent ta réponse. Une amie veut décaler le dîner de jeudi\u00a0: tu es libre vendredi soir, la réponse est prête. Un mail te propose trois créneaux de réunion\u00a0: seul mardi à 10\u00a0h tient dans ton agenda, le brouillon est prêt. Une pull request attend ta relecture\u00a0: je l'ai lue, rien de risqué.",
      question: "J'envoie les deux réponses\u00a0?",
      sources: ["WhatsApp", "Mails", "Agenda", "GitHub"],
      reply: "oui",
      done: "C'est envoyé. La pull request attend ton oui pour être fusionnée.",
    },
    evening: {
      ask: "Je pars à quelle heure samedi pour être à l'heure à la course\u00a0?",
      text: "À 6\u00a0h\u00a040. Le départ est à 9\u00a0h\u00a030 d'après ton agenda, il y a 1\u00a0h\u00a020 de route avec le trafic prévu samedi matin, et tu aimes arriver une heure et demie avant.",
      question: "Je te mets un rappel à 6\u00a0h\u00a015\u00a0?",
      sources: ["Agenda", "Web", "Mémoire"],
      reply: "oui",
      done: "C'est noté\u00a0: rappel samedi à 6\u00a0h\u00a015.",
    },
  },
  en: {
    title: "My conversation with the agent",
    name: "Jarvis",
    status: "online",
    today: "Today",
    field: "Message",
    tag: "reconstructed example",
    caption: "Reconstructed example, with no real data. The labels say what the agent looked at.",
    morning: {
      text: "Good morning. Three people are waiting for your reply. A friend wants to move Thursday's dinner: you are free on Friday evening, the reply is ready. An email offers three meeting slots: only Tuesday at 10 fits your calendar, the draft is ready. A pull request is waiting for your review: I read it, nothing risky.",
      question: "Shall I send the two replies?",
      sources: ["WhatsApp", "Email", "Calendar", "GitHub"],
      reply: "yes",
      done: "Sent. The pull request waits for your yes to be merged.",
    },
    evening: {
      ask: "What time do I leave on Saturday to be on time for the race?",
      text: "At 6:40. The start is at 9:30 according to your calendar, the drive takes 1 h 20 with the traffic forecast for Saturday morning, and you like to arrive an hour and a half early.",
      question: "Shall I set a reminder for 6:15?",
      sources: ["Calendar", "Web", "Memory"],
      reply: "yes",
      done: "Done: reminder on Saturday at 6:15.",
    },
  },
};

/**
 * The agent's picture on its WhatsApp account, at the owner's request: the
 * pixel mascot of Claude Code, redrawn here as a few rectangles.
 */
function JarvisAvatar() {
  return (
    <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f4efe6]">
      <svg viewBox="0 0 22 17" className="w-[25px]" shapeRendering="crispEdges">
        <path
          fill="#d97757"
          d="M2 0h18v13H2zM0 4h2v4H0zM20 4h2v4h-2zM2 13h2.5v4H2zM6 13h2.5v4H6zM13.5 13H16v4h-2.5zM17.5 13H20v4h-2.5z"
        />
        <path fill="#111111" d="M4 4h2v2H4zM16 4h2v2h-2z" />
      </svg>
    </span>
  );
}

/** His question if he opens, what the agent proposes, his answer, and what it then did. */
function ExchangeBubbles({ exchange, times }: { exchange: Exchange; times: string[] }) {
  const [asked, proposed, answered, done] = exchange.ask ? times : ["", ...times];
  return (
    <>
      {exchange.ask && (
        <Bubble me time={asked}>
          {exchange.ask}
        </Bubble>
      )}
      <Bubble time={proposed} sources={exchange.sources}>
        {exchange.text}
        <span className="mt-2 flex items-center gap-1.5 text-[13.5px] font-medium text-[color:var(--wa-ask)]">
          <Hand size={13} aria-hidden />
          {exchange.question}
        </span>
      </Bubble>
      <Bubble me time={answered}>
        {exchange.reply}
      </Bubble>
      <Bubble time={done}>{exchange.done}</Bubble>
    </>
  );
}

export function AgentChat({ fr }: { fr: boolean }) {
  const c = CHAT[fr ? "fr" : "en"];
  return (
    <figure className="m-0" aria-label={c.title}>
      <div className="wa-chat overflow-hidden rounded-2xl border border-[color:var(--wa-line)] bg-[var(--wa-bg)] shadow-e3">
        <div className="flex items-center gap-3 bg-[var(--wa-bar)] px-4 py-2.5">
          <JarvisAvatar />
          <p className="min-w-0 leading-tight">
            <span className="block text-[15.5px] font-medium text-[color:var(--wa-text)]">{c.name}</span>
            <span className="block text-[12.5px] text-[color:var(--wa-meta)]">{c.status}</span>
          </p>
          <p className="ml-auto text-right font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--wa-meta)]">{c.tag}</p>
        </div>
        <ul className="space-y-2 px-3 py-4 sm:px-4">
          <li className="flex justify-center pb-1">
            <span className="rounded-md bg-[var(--wa-pill)] px-3 py-1 text-[11.5px] uppercase tracking-wide text-[color:var(--wa-meta)]">
              {c.today}
            </span>
          </li>
          <ExchangeBubbles exchange={c.morning} times={["07:30", "07:34", "07:34"]} />
          <ExchangeBubbles exchange={c.evening} times={["18:05", "18:05", "18:06", "18:06"]} />
        </ul>
        <div aria-hidden className="flex items-center gap-2 bg-[var(--wa-bar)] px-3 py-2">
          <span className="flex-1 rounded-full bg-[var(--wa-field)] px-4 py-2 text-[14.5px] text-[color:var(--wa-meta)]">{c.field}</span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#00a884] text-[color:var(--wa-on-green)]">
            <Mic size={19} />
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{c.caption}</figcaption>
    </figure>
  );
}

// ── The path of a request, and the three containers ─────────────────────────

type Who = "orchestrator" | "sandbox" | "me";

interface LoopCopy {
  steps: { title: string; text: string; who: Who }[];
  who: Record<Who, string>;
  server: string;
  orchestrator: { title: string; note: string };
  sandbox: { title: string; note: string };
  relay: { title: string; note: string };
  exit: string;
  task: string;
  proposal: string;
  caption: string;
}

const LOOP: Record<"fr" | "en", LoopCopy> = {
  fr: {
    steps: [
      { title: "Une demande arrive", text: "Un message WhatsApp, un mail ou l'heure d'un rappel.", who: "orchestrator" },
      { title: "Il prépare", text: "Une réponse, un brouillon, une pull request. Rien n'est publié.", who: "sandbox" },
      { title: "Il me demande", text: "Je réponds oui, non, ou je fais changer la proposition.", who: "me" },
      { title: "Il exécute", text: "Du code déterministe fait exactement ce qui a été validé.", who: "orchestrator" },
    ],
    who: { orchestrator: "Orchestrateur", sandbox: "Bac à sable", me: "Moi" },
    server: "Mon serveur · trois conteneurs",
    orchestrator: { title: "Orchestrateur", note: "Code Python déterministe. Détient les clés capables d'agir." },
    sandbox: { title: "Bac à sable", note: "Claude Code, tâche par tâche. Ne détient que son propre jeton." },
    relay: { title: "Relais de sortie", note: "La seule sortie du bac à sable. HTTPS, vers des adresses publiques uniquement." },
    exit: "sortie",
    task: "tâche",
    proposal: "proposition",
    caption: "Tout ce qui a un effet passe par l'orchestrateur, après mon accord. Le bac à sable ne joint Internet que par le relais. Le compte WhatsApp de l'agent tourne à part, dans un quatrième conteneur, et ne sert qu'à m'écrire.",
  },
  en: {
    steps: [
      { title: "A request comes in", text: "A WhatsApp message, an email or a reminder falling due.", who: "orchestrator" },
      { title: "It prepares", text: "A reply, a draft, a pull request. Nothing is published.", who: "sandbox" },
      { title: "It asks me", text: "I answer yes, no, or have the proposal changed.", who: "me" },
      { title: "It acts", text: "Deterministic code does exactly what was approved.", who: "orchestrator" },
    ],
    who: { orchestrator: "Orchestrator", sandbox: "Sandbox", me: "Me" },
    server: "My server · three containers",
    orchestrator: { title: "Orchestrator", note: "Deterministic Python code. Holds the keys that can act." },
    sandbox: { title: "Sandbox", note: "Claude Code, task by task. Holds only its own token." },
    relay: { title: "Exit relay", note: "The sandbox's only way out. HTTPS, to public addresses only." },
    exit: "way out",
    task: "task",
    proposal: "proposal",
    caption: "Anything with an effect goes through the orchestrator, after my approval. The sandbox only reaches the Internet through the relay. The agent's WhatsApp account runs apart, in a fourth container, and only writes to me.",
  },
};

const STEP_ICON: LucideIcon[] = [Inbox, PenLine, Hand, Zap];
const WHO_TONE: Record<Who, Tone> = { orchestrator: "primary", sandbox: "muted", me: "accent" };

export function AgentLoop({ fr }: { fr: boolean }) {
  const c = LOOP[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <StepLine
        steps={c.steps.map((s, i) => ({
          icon: STEP_ICON[i],
          title: s.title,
          text: s.text,
          label: c.who[s.who],
          tone: WHO_TONE[s.who],
        }))}
      />
      <Zone label={c.server} className="mt-9 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
        <div className="grid gap-y-0 lg:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)_96px_minmax(0,1fr)] lg:items-stretch">
          <Block title={c.orchestrator.title} note={c.orchestrator.note} />
          <div className="flex flex-col justify-center gap-7 px-2 max-lg:hidden">
            <HArrow label={c.task} />
            <HArrow back label={c.proposal} />
          </div>
          <VArrow both className="h-9 lg:hidden" />
          <Block tone="claude" title={c.sandbox.title} note={c.sandbox.note} />
          <HArrow label={c.exit} className="self-center px-2 max-lg:hidden" />
          <VArrow className="h-9 lg:hidden" />
          <Block title={c.relay.title} note={c.relay.note} />
        </div>
      </Zone>
    </Sheet>
  );
}

// ── What stays on the server ───────────────────────────────────────────────

interface SovereignCopy {
  server: string;
  items: { title: string; note?: string }[];
  out: string;
  claude: string;
  direct: string;
  services: string[];
  none: string[];
  caption: string;
}

const SOVEREIGN: Record<"fr" | "en", SovereignCopy> = {
  fr: {
    server: "Mon serveur",
    items: [
      { title: "L'agent" },
      { title: "L'archive de mes messages" },
      { title: "Sa mémoire" },
      { title: "Son journal", note: "sans contenu de message" },
      { title: "Ses clés", note: "état chiffré" },
      { title: "La transcription et la voix", note: "modèles locaux" },
    ],
    out: "ce qu'une tâche demande de lire",
    claude: "Le modèle, par mon abonnement.",
    direct: "en direct, sans intermédiaire",
    services: ["WhatsApp", "Gmail", "Google Agenda", "GitHub"],
    none: ["Aucune plateforme d'automatisation", "Aucun service de transcription ni de synthèse vocale", "Aucune base hébergée ailleurs"],
    caption:
      "WhatsApp, Gmail, Google Agenda et GitHub sont les services où mes données se trouvent déjà\u00a0; l'agent s'y connecte en direct, sans intermédiaire. Une recherche sur le web part dans une tâche à part, qui ne reçoit que quelques mots de ma demande.",
  },
  en: {
    server: "My server",
    items: [
      { title: "The agent" },
      { title: "The archive of my messages" },
      { title: "Its memory" },
      { title: "Its log", note: "no message content" },
      { title: "Its keys", note: "encrypted state" },
      { title: "Transcription and voice", note: "local models" },
    ],
    out: "what a task needs it to read",
    claude: "The model, through my subscription.",
    direct: "directly, with nothing in between",
    services: ["WhatsApp", "Gmail", "Google Calendar", "GitHub"],
    none: ["No automation platform", "No transcription or text-to-speech service", "No database hosted elsewhere"],
    caption:
      "WhatsApp, Gmail, Google Calendar and GitHub are the services where my data already is; the agent connects to them directly, with nothing in between. A web search runs in a separate job, which only receives a few words of my request.",
  },
};

const SOVEREIGN_ICON: LucideIcon[] = [Bot, MessagesSquare, Brain, ScrollText, KeyRound, Mic];

export function AgentSovereign({ fr }: { fr: boolean }) {
  const c = SOVEREIGN[fr ? "fr" : "en"];
  return (
    <Sheet caption={c.caption}>
      <div className="grid gap-y-0 lg:grid-cols-[1fr_240px_280px] lg:items-center">
        <Zone label={c.server} className="px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <ul className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {c.items.map(({ title, note }, i) => {
              const Icon = SOVEREIGN_ICON[i];
              return (
                <li key={title} className="flex items-start gap-3 rounded-xl border border-border-strong/70 bg-panel px-4 py-3 shadow-e1">
                  <Icon size={17} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                  <span>
                    <span className="block text-[15px] font-semibold leading-snug text-text">{title}</span>
                    {note && <span className="block text-[13px] leading-snug text-muted">{note}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </Zone>
        <HArrow label={c.out} className="px-3 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <p className="py-1.5 text-center text-[13px] text-muted-strong lg:hidden">{c.out}</p>
        <Block tone="claude" title="Claude" note={c.claude} className="py-6" />
      </div>
      <VArrow both className="h-9 lg:hidden" />
      <p className="py-1.5 text-center text-[13px] text-muted-strong lg:hidden">{c.direct}</p>
      <VArrow both label={c.direct} className="h-12 max-lg:hidden lg:mx-0 lg:ml-[20%]" />
      <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:pr-[520px]">
        {c.services.map((name) => (
          <li key={name}>
            <Block tone="external" title={name} className="py-2.5" />
          </li>
        ))}
      </ul>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border-strong/50 pt-5">
        {c.none.map((n) => (
          <li key={n} className="flex items-center gap-2 text-sm text-muted-strong">
            <X size={14} strokeWidth={2.5} aria-hidden className="text-muted" />
            {n}
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

// ── Three levels of authorisation ──────────────────────────────────────────

interface Level {
  name: string;
  rule: string;
  examples: string[];
  Icon: LucideIcon;
  tone: string;
}

export function AgentLevels({ fr }: { fr: boolean }) {
  const levels: Level[] = fr
    ? [
        {
          name: "Libre",
          rule: "Sans effet visible par quelqu'un d'autre, et facile à défaire.",
          examples: ["Lire, chercher, résumer", "Préparer une branche et sa pull request", "Écrire un brouillon de mail", "Ajouter un événement à mon agenda, le modifier ou le retirer à ma demande", "Fabriquer un fichier, pour moi seul", "Prendre une note en mémoire"],
          Icon: Check,
          tone: "text-primary",
        },
        {
          name: "Validation",
          rule: "Visible par quelqu'un d'autre, ou difficile à défaire\u00a0: seulement après mon oui.",
          examples: ["Fusionner une pull request", "Envoyer un mail", "Écrire à quelqu'un sur WhatsApp", "Modifier un design original dans Canva"],
          Icon: Hand,
          tone: "text-accent",
        },
        {
          name: "Interdit",
          rule: "Jamais, même si je dis oui.",
          examples: ["Payer ou virer de l'argent", "Appeler un outil bancaire, ou un outil qui supprime"],
          Icon: Ban,
          tone: "text-muted",
        },
      ]
    : [
        {
          name: "Free",
          rule: "Nothing anyone else can see, and easy to undo.",
          examples: ["Read, search, summarise", "Prepare a branch and its pull request", "Write an email draft", "Add an event to my calendar, change or remove it at my request", "Make a file, for me alone", "Save a note to memory"],
          Icon: Check,
          tone: "text-primary",
        },
        {
          name: "Approval",
          rule: "Visible to someone else, or hard to undo: only after my yes.",
          examples: ["Merge a pull request", "Send an email", "Message someone on WhatsApp", "Change an original design in Canva"],
          Icon: Hand,
          tone: "text-accent",
        },
        {
          name: "Forbidden",
          rule: "Never, even if I say yes.",
          examples: ["Pay or transfer money", "Call a banking tool, or a tool that deletes"],
          Icon: Ban,
          tone: "text-muted",
        },
      ];
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
      {levels.map(({ name, rule, examples, Icon, tone }) => (
        <li key={name} className="bg-panel px-6 py-6 md:px-7 md:py-7">
          <p className={`flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] ${tone}`}>
            <Icon size={15} aria-hidden />
            {name}
          </p>
          <p className="mt-3 text-[17px] font-medium leading-snug text-text">{rule}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-muted-strong">
            {examples.map((e) => (
              <li key={e} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-current opacity-50" />
                {e}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// ── Rollout in stages ──────────────────────────────────────────────────────

export function AgentStages({ fr }: { fr: boolean }) {
  const stages = fr
    ? [
        { name: "Observer", text: "Il lit, prépare, et écrit seulement ce qu'il ferait. Rien n'est publié.", state: "Fait" },
        { name: "Préparer", text: "Les actions sans impact sont réelles\u00a0: branches, pull requests, brouillons. Aucune fusion, aucun envoi.", state: "Fait" },
        { name: "Agir après accord", text: "Les actions à impact s'exécutent après mon oui.", state: "En service" },
      ]
    : [
        { name: "Observe", text: "It reads, prepares, and only writes down what it would do. Nothing is published.", state: "Done" },
        { name: "Prepare", text: "Actions with no impact are real: branches, pull requests, drafts. No merge, no send.", state: "Done" },
        { name: "Act after approval", text: "Actions with an impact run after my yes.", state: "In service" },
      ];
  return (
    <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
      {stages.map((s, i) => {
        const current = i === 2;
        return (
          <li
            key={s.name}
            aria-current={current ? "step" : undefined}
            className={`rounded-2xl border px-6 py-5 ${
              current ? "border-primary/60 bg-primary/[0.08]" : "border-border bg-panel"
            }`}
          >
            <p className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                  current ? "border-primary/50 text-primary" : "border-border-strong text-muted"
                }`}
              >
                {s.state}
              </span>
            </p>
            <p className="mt-3 text-lg font-semibold text-text">{s.name}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-strong">{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

// ── Next to Claude Duet and Meta Muse ──────────────────────────────────────

/**
 * What each cell claims, and on what grounds:
 *   yes       in service (his own agent), or available;
 *   announced stated by the publisher or the press, not tested by the author
 *             (for Claude Duet: not available where he lives);
 *   no        not possible;
 *   unknown   the sources say nothing;
 *   info      a plain description, no verdict.
 * A starred cell is what the author observed himself on the date given under
 * the table (he asked that the table does not speak of his "trial" of Muse).
 * Muse column, from his own use on 11 December 2026: WhatsApp in writing and
 * by voice, sending email, reading and changing his calendar, a morning
 * brief and a browser all work; no pull request yet; no access to his
 * training data or his bank account.
 * The agent's column is its state on the evening of 12 December 2026 (calendar
 * changes, the read-only browser, the read-only bank database, its own
 * WhatsApp number, voice replies and the review of somebody else's pull
 * request are in service); the Duet
 * and Muse columns are their state on 11 December 2026. Sources: Anthropic's
 * article of 10 December 2026 (Duet out of preview in 150+ countries, EEA, UK
 * and Switzerland excluded), TechCrunch of 8 September 2026 and the coverage
 * of the EU launch of 7 December 2026 for Muse.
 * The agent's training-data cell is "yes" at the owner's request: the reader
 * is in service, and needs his Intervals.icu key on the server to answer.
 */
type CellState = "yes" | "announced" | "no" | "unknown" | "info";

interface Cell {
  state: CellState;
  note?: string;
  /** Observed by the author on the date of the footnote. */
  star?: boolean;
}

interface ComparisonRow {
  label: string;
  agent: Cell;
  duet: Cell;
  muse: Cell;
}

interface ComparisonCopy {
  columns: { agent: string; duet: string; muse: string };
  sub: { agent: string; duet: string; muse: string };
  what: string;
  legend: Record<Exclude<CellState, "info">, string>;
  rows: ComparisonRow[];
  footnote: string;
  caption: string;
  sources: string;
}

const yes = (note?: string): Cell => ({ state: "yes", note });
const announced = (note?: string): Cell => ({ state: "announced", note });
const no = (note?: string): Cell => ({ state: "no", note });
/** What the author observed himself, dated by the footnote. */
const observedYes = (note?: string): Cell => ({ state: "yes", note, star: true });
const observedNo = (note?: string): Cell => ({ state: "no", note, star: true });
const unknown = (note?: string): Cell => ({ state: "unknown", note });
const info = (note: string): Cell => ({ state: "info", note });

const COMPARISON: Record<"fr" | "en", ComparisonCopy> = {
  fr: {
    columns: { agent: "Mon agent", duet: "Claude Duet", muse: "Meta Muse" },
    sub: { agent: "En service", duet: "Indisponible en France", muse: "En France depuis le 7 déc." },
    what: "Ce que je peux lui demander",
    legend: {
      yes: "Oui",
      announced: "Annoncé par l'éditeur, pas testé",
      no: "Non",
      unknown: "Non précisé",
    },
    rows: [
      {
        label: "Disponible en France",
        agent: yes("sur mon propre serveur"),
        duet: no("EEE, Royaume-Uni et Suisse exclus du lancement"),
        muse: yes("depuis le 7 décembre 2026"),
      },
      {
        label: "Je lui parle dans WhatsApp, à l'écrit ou en vocal",
        agent: yes("il répond depuis son propre numéro, par écrit ou en vocal"),
        duet: no("dans son application\u00a0; messageries annoncées pour plus tard"),
        muse: observedYes("à l'écrit et en vocal"),
      },
      {
        label: "Lit les messages qu'on m'envoie et prépare ma réponse",
        agent: yes("dans mon style\u00a0; envoi après mon oui"),
        duet: unknown("suit «\u00a0les conversations connectées\u00a0», sans détail"),
        muse: no("ne voit que sa propre conversation (FAQ WhatsApp)"),
      },
      {
        label: "Mails\u00a0: surveille, prépare la réponse, envoie après accord",
        agent: yes(),
        duet: announced(),
        muse: observedYes("envoie des mails"),
      },
      {
        label: "Agenda\u00a0: lit mes agendas, ajoute un événement",
        agent: yes("le modifie ou le retire aussi, à ma demande"),
        duet: announced(),
        muse: observedYes("lit et modifie mon agenda"),
      },
      {
        label: "Brief du matin et rappels programmés",
        agent: yes("brief à 7\u00a0h\u00a030"),
        duet: announced("un brief chaque matin"),
        muse: observedYes("propose un brief du matin"),
      },
      {
        label: "GitHub\u00a0: prépare une pull request, fusionne après accord",
        agent: yes("relit aussi la pull request d'un autre"),
        duet: announced("par son catalogue de connecteurs"),
        muse: observedNo("pas encore de pull request"),
      },
      {
        label: "Mes données d'entraînement (Garmin, Intervals.icu)",
        agent: yes("en lecture, par Intervals.icu"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "Mon compte bancaire",
        agent: yes("en lecture\u00a0: soldes et dépenses\u00a0; aucun paiement possible"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "Navigateur web et achats",
        agent: yes("en lecture seule\u00a0: cherche et lit, sans clic ni achat"),
        duet: announced("navigateur distant\u00a0; paiements après accord"),
        muse: observedYes("navigateur\u00a0; achats annoncés, après accord"),
      },
      {
        label: "Accord avant d'agir",
        agent: info("Pour toute action visible de l'extérieur\u00a0; seul un horaire confirmé à un proche que je nomme part sans mon oui, après dix minutes"),
        duet: info("Pour les actions à risque\u00a0: paiements, suppressions"),
        muse: info("Avant un mail ou un achat"),
      },
      {
        label: "Où il tourne, où sont mes données",
        agent: info("Mon serveur, transcription et voix comprises\u00a0; seul Claude lit ce qu'une tâche demande"),
        duet: info("Le cloud d'Anthropic"),
        muse: info("Le cloud de Meta, une machine virtuelle par utilisateur"),
      },
    ],
    footnote: "Constaté le 11 décembre 2026, depuis la France.",
    caption:
      "Mon agent au 12 décembre 2026\u00a0; Duet et Muse au 11 décembre, depuis la France. Duet et Muse couvrent sur le papier bien plus de services que mon agent.",
    sources:
      "Sources\u00a0: annonce d'Anthropic du 10 décembre 2026\u00a0; TechCrunch du 8 septembre 2026 et la presse du lancement européen de Muse, le 7 décembre 2026\u00a0; la FAQ de WhatsApp sur Muse.",
  },
  en: {
    columns: { agent: "My agent", duet: "Claude Duet", muse: "Meta Muse" },
    sub: { agent: "In service", duet: "Not available in France", muse: "In France since 7 Dec." },
    what: "What I can ask of it",
    legend: {
      yes: "Yes",
      announced: "Announced by the publisher, not tested",
      no: "No",
      unknown: "Not stated",
    },
    rows: [
      {
        label: "Available in France",
        agent: yes("on my own server"),
        duet: no("EEA, United Kingdom and Switzerland left out of the launch"),
        muse: yes("since 7 December 2026"),
      },
      {
        label: "I talk to it in WhatsApp, in writing or by voice",
        agent: yes("it answers from its own number, in writing or by voice"),
        duet: no("in its own app; messaging platforms announced for later"),
        muse: observedYes("in writing and by voice"),
      },
      {
        label: "Reads the messages people send me and drafts my reply",
        agent: yes("in my style; sent after my yes"),
        duet: unknown("follows \"connected chats\", no further detail"),
        muse: no("only sees its own chat with me (WhatsApp FAQ)"),
      },
      {
        label: "Email: watches, drafts the reply, sends after approval",
        agent: yes(),
        duet: announced(),
        muse: observedYes("sends emails"),
      },
      {
        label: "Calendar: reads my calendars, adds an event",
        agent: yes("also changes or removes it, at my request"),
        duet: announced(),
        muse: observedYes("reads and changes my calendar"),
      },
      {
        label: "Morning brief and scheduled reminders",
        agent: yes("brief at 7:30"),
        duet: announced("a brief every morning"),
        muse: observedYes("offers a morning brief"),
      },
      {
        label: "GitHub: prepares a pull request, merges after approval",
        agent: yes("also reviews someone else's pull request"),
        duet: announced("through its catalogue of connectors"),
        muse: observedNo("no pull request yet"),
      },
      {
        label: "My training data (Garmin, Intervals.icu)",
        agent: yes("read-only, through Intervals.icu"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "My bank account",
        agent: yes("read-only: balances and spending; no payment possible"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "Web browser and purchases",
        agent: yes("read-only: searches and reads, no click and no purchase"),
        duet: announced("remote browser; payments after approval"),
        muse: observedYes("browser; purchases announced, after approval"),
      },
      {
        label: "Approval before acting",
        agent: info("For any action visible from outside; only a time confirmed to a relative I name leaves without my yes, after ten minutes"),
        duet: info("For higher-risk actions: payments, deletions"),
        muse: info("Before an email or a purchase"),
      },
      {
        label: "Where it runs, where my data is",
        agent: info("My server, transcription and voice included; only Claude reads what a task requires"),
        duet: info("Anthropic's cloud"),
        muse: info("Meta's cloud, one virtual machine per user"),
      },
    ],
    footnote: "Observed on 11 December 2026, from France.",
    caption:
      "My agent on 12 December 2026; Duet and Muse on 11 December, from France. On paper Duet and Muse cover far more services than my agent.",
    sources:
      "Sources: Anthropic's announcement of 10 December 2026; TechCrunch of 8 September 2026 and the coverage of Muse's European launch on 7 December 2026; WhatsApp's FAQ on Muse.",
  },
};

const STATE_ICON: Record<Exclude<CellState, "info">, { Icon: LucideIcon; tone: string }> = {
  yes: { Icon: Check, tone: "text-primary" },
  announced: { Icon: CircleDashed, tone: "text-muted-strong" },
  no: { Icon: X, tone: "text-muted" },
  unknown: { Icon: Minus, tone: "text-muted" },
};

function ComparisonCell({ cell, legend }: { cell: Cell; legend: ComparisonCopy["legend"] }) {
  if (cell.state === "info") {
    return <span className="block text-[13px] leading-snug text-muted-strong">{cell.note}</span>;
  }
  const { Icon, tone } = STATE_ICON[cell.state];
  return (
    <span className="flex items-start gap-2">
      <Icon size={16} strokeWidth={2.25} aria-hidden className={`mt-0.5 shrink-0 ${tone}`} />
      <span className="text-[13px] leading-snug">
        <span className={`font-medium ${cell.state === "yes" ? "text-text" : "text-muted-strong"}`}>
          {legend[cell.state]}
          {cell.star && <span aria-hidden>*</span>}
        </span>
        {cell.note && <span className="block text-muted">{cell.note}</span>}
      </span>
    </span>
  );
}

/** Short verdict used inside the cells; the full wording is in the legend. */
function shortLegend(fr: boolean): ComparisonCopy["legend"] {
  return fr
    ? { yes: "Oui", announced: "Annoncé", no: "Non", unknown: "Non précisé" }
    : { yes: "Yes", announced: "Announced", no: "No", unknown: "Not stated" };
}

export function AgentComparison({ fr }: { fr: boolean }) {
  const c = COMPARISON[fr ? "fr" : "en"];
  const short = shortLegend(fr);
  const keys = ["agent", "duet", "muse"] as const;
  return (
    <figure className="m-0">
      {/* Wide screens: a real table. */}
      <div className="hidden overflow-hidden rounded-2xl border border-border-strong bg-panel shadow-e1 md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-strong">
              <th scope="col" className="w-[31%] px-5 py-4 align-bottom text-[11px] font-semibold uppercase tracking-widest text-muted">
                {c.what}
              </th>
              {keys.map((k) => (
                <th
                  key={k}
                  scope="col"
                  className={`w-[23%] px-5 py-4 align-bottom ${k === "agent" ? "bg-primary/[0.07]" : ""}`}
                >
                  <span className={`block text-[15px] font-semibold ${k === "agent" ? "text-primary" : "text-text"}`}>
                    {c.columns[k]}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-muted">
                    {c.sub[k]}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-b-0">
                <th scope="row" className="px-5 py-3.5 align-top text-sm font-medium leading-snug text-text">
                  {row.label}
                </th>
                {keys.map((k) => (
                  <td key={k} className={`px-5 py-3.5 align-top ${k === "agent" ? "bg-primary/[0.07]" : ""}`}>
                    <ComparisonCell cell={row[k]} legend={short} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per question, the three answers under it. */}
      <ul className="space-y-3 md:hidden">
        {c.rows.map((row) => (
          <li key={row.label} className="rounded-xl border border-border-strong/70 bg-panel px-4 py-4 shadow-e1">
            <p className="text-sm font-semibold leading-snug text-text">{row.label}</p>
            <dl className="mt-3 space-y-2.5">
              {keys.map((k) => (
                <div key={k} className="grid grid-cols-[92px_1fr] gap-3">
                  <dt className={`text-[13px] font-medium ${k === "agent" ? "text-primary" : "text-muted-strong"}`}>
                    {c.columns[k]}
                  </dt>
                  <dd className="m-0">
                    <ComparisonCell cell={row[k]} legend={short} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {(Object.keys(STATE_ICON) as Exclude<CellState, "info">[]).map((state) => {
          const { Icon, tone } = STATE_ICON[state];
          return (
            <li key={state} className="flex items-center gap-1.5 text-xs text-muted-strong">
              <Icon size={14} strokeWidth={2.25} aria-hidden className={tone} />
              {c.legend[state]}
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        <span className="block text-muted-strong">* {c.footnote}</span>
        {c.caption} {c.sources}
      </figcaption>
    </figure>
  );
}
