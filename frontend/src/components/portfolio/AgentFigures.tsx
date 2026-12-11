import { Ban, Check, CircleDashed, Hand, Hourglass, Mic, Minus, Plug, X, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Canvas, HArrow, VArrow, Zone } from "./McpDiagrams";

/**
 * Visuals of the proactive agent's project page. The agent works on personal
 * data, so nothing here is a capture: the conversation is a reconstructed
 * example with invented content, and the diagrams are drawn with real text.
 * Colours come from the "agent" project theme (index.css): cyan for what the
 * agent does, amber for what waits for a decision.
 */

// ── Reconstructed conversation (header) ────────────────────────────────────

function Bubble({ me, children, time }: { me?: boolean; children: ReactNode; time: string }) {
  return (
    <li className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
          me ? "rounded-br-md bg-primary text-primary-fg" : "rounded-bl-md border border-border bg-panel-2 text-text"
        }`}
      >
        {children}
        <span className={`mt-1 block text-right font-mono text-[10px] ${me ? "text-primary-fg/70" : "text-muted"}`}>{time}</span>
      </div>
    </li>
  );
}

const WAVE = [5, 9, 14, 8, 12, 16, 7, 11, 15, 9, 6, 12, 8, 13, 6, 10, 5];

export function AgentChat({ fr }: { fr: boolean }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-panel shadow-e3">
        <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
          <span aria-hidden className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <p className="text-sm font-semibold text-text">{fr ? "Ma conversation avec l'agent" : "My conversation with the agent"}</p>
          <p className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {fr ? "exemple reconstitué" : "reconstructed example"}
          </p>
        </div>
        <ul className="space-y-3 px-4 py-5 sm:px-5">
          <Bubble time="09:12">
            {fr ? (
              <>
                Une personne autorisée demande de corriger une faute sur la page d'accueil du site. J'ai préparé la
                correction dans une pull request&nbsp;: 1 fichier, 2 lignes.
                <span className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-accent">
                  <Hand size={13} aria-hidden />
                  Je la fusionne&nbsp;?
                </span>
              </>
            ) : (
              <>
                An authorised person asks to fix a typo on the site's home page. I prepared the fix in a pull request:
                1 file, 2 lines.
                <span className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-accent">
                  <Hand size={13} aria-hidden />
                  Shall I merge it?
                </span>
              </>
            )}
          </Bubble>
          <Bubble me time="09:14">
            {fr ? "oui" : "yes"}
          </Bubble>
          <Bubble time="09:14">
            {fr
              ? "C'est fusionné, sur la version exacte que tu as validée."
              : "Merged, on the exact version you approved."}
          </Bubble>
          <Bubble me time="18:40">
            <span className="flex items-center gap-2.5">
              <Mic size={15} aria-hidden className="shrink-0" />
              <span aria-hidden className="flex items-center gap-[3px]">
                {WAVE.map((h, i) => (
                  <span key={i} style={{ height: h }} className="w-[2px] rounded-full bg-current opacity-80" />
                ))}
              </span>
              <span className="font-mono text-xs">0:14</span>
              <span className="sr-only">{fr ? "Note vocale de 14 secondes" : "14-second voice note"}</span>
            </span>
          </Bubble>
          <Bubble time="18:40">
            {fr
              ? "Noté dans ta mémoire\u00a0: réserver le train pour samedi."
              : "Saved to your memory: book the train for Saturday."}
          </Bubble>
        </ul>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Exemple reconstitué, sans donnée réelle."
          : "Reconstructed example, with no real data."}
      </figcaption>
    </figure>
  );
}

// ── The loop and the two containers ────────────────────────────────────────

type Who = "orchestrator" | "sandbox" | "me";

interface FlowStep {
  title: string;
  text: string;
  who: Who;
}

interface FlowCopy {
  steps: FlowStep[];
  who: Record<Who, string>;
  server: string;
  orchestrator: { title: string; lines: string[] };
  sandbox: { title: string; lines: string[] };
  task: string;
  proposal: string;
  caption: string;
}

const FLOW: Record<"fr" | "en", FlowCopy> = {
  fr: {
    steps: [
      {
        title: "Une demande arrive",
        text: "Un message sur WhatsApp, un mail dans ma boîte ou l'heure d'un rappel. L'agent lit l'archive des messages, en lecture seule.",
        who: "orchestrator",
      },
      {
        title: "Il prépare",
        text: "Claude Code prépare le travail sans rien publier\u00a0: une réponse, un brouillon de mail, une branche et sa pull request.",
        who: "sandbox",
      },
      {
        title: "Il me demande",
        text: "La proposition arrive dans ma conversation. Je réponds oui, non, ou je la fais changer d'une phrase.",
        who: "me",
      },
      {
        title: "Il exécute",
        text: "Du code déterministe fait exactement ce qui a été validé\u00a0: la fusion, l'envoi. Rien de plus.",
        who: "orchestrator",
      },
    ],
    who: { orchestrator: "Orchestrateur", sandbox: "Bac à sable", me: "Moi" },
    server: "Serveur · deux conteneurs",
    orchestrator: {
      title: "Orchestrateur, de confiance",
      lines: [
        "Code Python déterministe\u00a0: liste blanche, tri, demandes d'accord",
        "Exécuteurs GitHub, Gmail, Agenda et WhatsApp",
        "Détient les clés capables d'agir",
      ],
    },
    sandbox: {
      title: "Bac à sable",
      lines: [
        "Claude Code sans écran, lancé tâche par tâche",
        "Un dossier de travail, les connecteurs listés, pas de shell, pas de web",
        "Ne détient que son propre jeton",
      ],
    },
    task: "tâche",
    proposal: "proposition",
    caption:
      "Les quatre temps d'une demande, puis les deux conteneurs qui les portent. Le modèle travaille dans le bac à sable et ne détient aucune clé capable d'agir\u00a0: tout ce qui a un effet passe par l'orchestrateur, après mon accord.",
  },
  en: {
    steps: [
      {
        title: "A request comes in",
        text: "A WhatsApp message, an email in my inbox or a reminder falling due. The agent reads the message archive, read-only.",
        who: "orchestrator",
      },
      {
        title: "It prepares",
        text: "Claude Code prepares the work without publishing anything: a reply, an email draft, a branch and its pull request.",
        who: "sandbox",
      },
      {
        title: "It asks me",
        text: "The proposal lands in my own chat. I answer yes, no, or change it with a sentence.",
        who: "me",
      },
      {
        title: "It acts",
        text: "Deterministic code does exactly what was approved: the merge, the send. Nothing more.",
        who: "orchestrator",
      },
    ],
    who: { orchestrator: "Orchestrator", sandbox: "Sandbox", me: "Me" },
    server: "Server · two containers",
    orchestrator: {
      title: "Orchestrator, trusted",
      lines: [
        "Deterministic Python code: allowlist, triage, approval requests",
        "GitHub, Gmail, Calendar and WhatsApp executors",
        "Holds the keys that can act",
      ],
    },
    sandbox: {
      title: "Sandbox",
      lines: [
        "Headless Claude Code, started task by task",
        "One working folder, the listed connectors, no shell, no web",
        "Holds only its own token",
      ],
    },
    task: "task",
    proposal: "proposal",
    caption:
      "The four beats of a request, then the two containers that carry them. The model works in the sandbox and holds no key that can act: anything with an effect goes through the orchestrator, after my approval.",
  },
};

const WHO_CHIP: Record<Who, string> = {
  orchestrator: "border-primary/40 text-primary",
  sandbox: "border-border-strong text-muted-strong",
  me: "border-accent-border text-accent",
};

function Lines({ title, lines, inverse }: { title: string; lines: string[]; inverse?: boolean }) {
  return (
    <div
      className={`h-full rounded-xl border px-5 py-4 ${
        inverse ? "border-text bg-text" : "border-border-strong/70 bg-panel shadow-e1"
      }`}
    >
      <p className={`text-[15px] font-semibold ${inverse ? "text-bg" : "text-text"}`}>{title}</p>
      <ul className={`mt-2 space-y-1.5 text-[13px] leading-snug ${inverse ? "text-bg/80" : "text-muted-strong"}`}>
        {lines.map((l, i) => (
          <li key={l} className={i === lines.length - 1 ? "font-medium" : ""}>
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AgentFlow({ fr }: { fr: boolean }) {
  const c = FLOW[fr ? "fr" : "en"];
  return (
    <Canvas caption={c.caption}>
      <ol className="grid gap-y-0 xl:grid-cols-[1fr_40px_1fr_40px_1fr_40px_1fr] xl:items-stretch">
        {c.steps.map((s, i) => (
          <li key={s.title} className="contents">
            <div className="flex flex-col rounded-xl border border-border-strong/70 bg-panel px-5 py-4 shadow-e1">
              <p className="flex items-baseline gap-2.5 text-[15px] font-semibold text-text">
                <span className="font-mono text-xs font-normal text-primary">0{i + 1}</span>
                {s.title}
              </p>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-strong">{s.text}</p>
              <p
                className={`mt-3 self-start rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${WHO_CHIP[s.who]}`}
              >
                {c.who[s.who]}
              </p>
            </div>
            {i < c.steps.length - 1 && (
              <>
                <VArrow className="h-7 xl:hidden" />
                <HArrow className="hidden self-center px-1 xl:flex" />
              </>
            )}
          </li>
        ))}
      </ol>

      <Zone label={c.server} className="mt-6 px-4 pb-4 pt-10 sm:px-5 sm:pb-5 md:mt-8">
        <div className="grid gap-y-0 lg:grid-cols-[1fr_120px_1fr] lg:items-stretch">
          <Lines title={c.orchestrator.title} lines={c.orchestrator.lines} />
          <div className="flex flex-col justify-center gap-7 px-2 max-lg:hidden">
            <HArrow label={c.task} />
            <HArrow back label={c.proposal} />
          </div>
          <VArrow both className="h-9 lg:hidden" />
          <Lines inverse title={c.sandbox.title} lines={c.sandbox.lines} />
        </div>
      </Zone>
    </Canvas>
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
          examples: ["Lire, chercher, résumer", "Préparer une branche et sa pull request", "Écrire un brouillon de mail", "Ajouter un événement à mon agenda", "Prendre une note en mémoire"],
          Icon: Check,
          tone: "text-primary",
        },
        {
          name: "Validation",
          rule: "Visible par quelqu'un d'autre, ou difficile à défaire\u00a0: seulement après mon oui.",
          examples: ["Fusionner une pull request", "Envoyer un mail", "Écrire à quelqu'un sur WhatsApp"],
          Icon: Hand,
          tone: "text-accent",
        },
        {
          name: "Interdit",
          rule: "Jamais, même si je dis oui.",
          examples: ["Tout ce qui touche à la banque", "Toute suppression"],
          Icon: Ban,
          tone: "text-muted",
        },
      ]
    : [
        {
          name: "Free",
          rule: "Nothing anyone else can see, and easy to undo.",
          examples: ["Read, search, summarise", "Prepare a branch and its pull request", "Write an email draft", "Add an event to my calendar", "Save a note to memory"],
          Icon: Check,
          tone: "text-primary",
        },
        {
          name: "Approval",
          rule: "Visible to someone else, or hard to undo: only after my yes.",
          examples: ["Merge a pull request", "Send an email", "Message someone on WhatsApp"],
          Icon: Hand,
          tone: "text-accent",
        },
        {
          name: "Forbidden",
          rule: "Never, even if I say yes.",
          examples: ["Anything that touches the bank", "Any deletion"],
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
 *   planned   being written or planned, for his own agent;
 *   possible  the building block exists on his side, and he chose not to wire
 *             it to the agent (the bank connector);
 *   no        not possible;
 *   unknown   the sources say nothing;
 *   info      a plain description, no verdict.
 * A starred cell is what the author observed himself on the date given under
 * the table (he asked that the table does not speak of his "trial" of Muse).
 * Muse column, from his own use on 11 December 2026: WhatsApp in writing and
 * by voice, sending email, reading and changing his calendar, a morning
 * brief and a browser all work; no pull request yet; no access to his
 * training data or his bank account.
 * State on 11 December 2026. Sources: Anthropic's article of 10 December 2026
 * (Duet out of preview in 150+ countries, EEA, UK and Switzerland excluded),
 * TechCrunch of 8 September 2026 and the coverage of the EU launch of
 * 7 December 2026 for Muse.
 * The agent's training-data cell is "yes" at the owner's request: the reader
 * is in service, and needs his Intervals.icu key on the server to answer.
 */
type CellState = "yes" | "announced" | "planned" | "possible" | "no" | "unknown" | "info";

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
const planned = (note?: string): Cell => ({ state: "planned", note });
const possible = (note?: string): Cell => ({ state: "possible", note });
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
      planned: "En cours ou prévu",
      possible: "Possible, pas branché",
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
        agent: yes(),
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
        agent: yes(),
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
        agent: yes(),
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
        agent: possible("mon connecteur bancaire existe\u00a0; pas relié à l'agent, par choix"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "Navigateur web et achats",
        agent: planned("navigateur prévu, en lecture d'abord"),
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
        agent: info("Mon serveur, transcription des vocaux comprise\u00a0; seul Claude lit ce qu'une tâche demande"),
        duet: info("Le cloud d'Anthropic"),
        muse: info("Le cloud de Meta, une machine virtuelle par utilisateur"),
      },
    ],
    footnote: "Constaté le 11 décembre 2026, depuis la France.",
    caption:
      "État au 11 décembre 2026, depuis la France. Duet et Muse couvrent sur le papier bien plus de services que mon agent.",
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
      planned: "In progress or planned",
      possible: "Possible, not wired",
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
        agent: yes(),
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
        agent: yes(),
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
        agent: yes(),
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
        agent: possible("my bank connector exists; not wired to the agent, by choice"),
        duet: unknown(),
        muse: observedNo(),
      },
      {
        label: "Web browser and purchases",
        agent: planned("browser planned, read-only first"),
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
        agent: info("My server, voice transcription included; only Claude reads what a task requires"),
        duet: info("Anthropic's cloud"),
        muse: info("Meta's cloud, one virtual machine per user"),
      },
    ],
    footnote: "Observed on 11 December 2026, from France.",
    caption:
      "State on 11 December 2026, from France. On paper Duet and Muse cover far more services than my agent.",
    sources:
      "Sources: Anthropic's announcement of 10 December 2026; TechCrunch of 8 September 2026 and the coverage of Muse's European launch on 7 December 2026; WhatsApp's FAQ on Muse.",
  },
};

const STATE_ICON: Record<Exclude<CellState, "info">, { Icon: LucideIcon; tone: string }> = {
  yes: { Icon: Check, tone: "text-primary" },
  announced: { Icon: CircleDashed, tone: "text-muted-strong" },
  planned: { Icon: Hourglass, tone: "text-accent" },
  possible: { Icon: Plug, tone: "text-accent" },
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
    ? { yes: "Oui", announced: "Annoncé", planned: "En cours", possible: "Possible", no: "Non", unknown: "Non précisé" }
    : { yes: "Yes", announced: "Announced", planned: "In progress", possible: "Possible", no: "No", unknown: "Not stated" };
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
