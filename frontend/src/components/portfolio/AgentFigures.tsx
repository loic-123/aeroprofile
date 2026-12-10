import { Ban, Check, Hand, Mic, type LucideIcon } from "lucide-react";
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
              ? "Noté dans ta mémoire\u00a0: relancer l'imprimeur jeudi matin."
              : "Saved to your memory: chase the printer on Thursday morning."}
          </Bubble>
        </ul>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Exemple reconstitué, sans donnée réelle. L'exécution après accord est le dernier palier de la mise en service."
          : "Reconstructed example, with no real data. Acting after approval is the last stage of the rollout."}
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
        text: "Une personne que j'ai autorisée écrit sur WhatsApp. L'agent lit l'archive des messages, en lecture seule.",
        who: "orchestrator",
      },
      {
        title: "Il prépare",
        text: "Claude Code prépare le travail sans rien publier\u00a0: une branche et sa pull request, un brouillon de mail.",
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
        "Exécuteurs GitHub, Gmail et WhatsApp",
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
        text: "Someone I have authorised writes on WhatsApp. The agent reads the message archive, read-only.",
        who: "orchestrator",
      },
      {
        title: "It prepares",
        text: "Claude Code prepares the work without publishing anything: a branch and its pull request, an email draft.",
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
        "GitHub, Gmail and WhatsApp executors",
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
          examples: ["Lire, chercher, résumer", "Préparer une branche et sa pull request", "Écrire un brouillon de mail", "Prendre une note en mémoire"],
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
          examples: ["Read, search, summarise", "Prepare a branch and its pull request", "Write an email draft", "Save a note to memory"],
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
        { name: "Préparer", text: "Les actions sans impact sont réelles\u00a0: branches, pull requests, brouillons. Aucune fusion, aucun envoi.", state: "En cours" },
        { name: "Agir après accord", text: "Les actions à impact s'exécutent après mon oui.", state: "Palier suivant" },
      ]
    : [
        { name: "Observe", text: "It reads, prepares, and only writes down what it would do. Nothing is published.", state: "Done" },
        { name: "Prepare", text: "Actions with no impact are real: branches, pull requests, drafts. No merge, no send.", state: "Current" },
        { name: "Act after approval", text: "Actions with an impact run after my yes.", state: "Next stage" },
      ];
  return (
    <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
      {stages.map((s, i) => {
        const current = i === 1;
        return (
          <li
            key={s.name}
            aria-current={current ? "step" : undefined}
            className={`rounded-2xl border px-6 py-5 ${
              current ? "border-primary/60 bg-primary/[0.08]" : "border-border bg-panel"
            } ${i === 2 ? "border-dashed" : ""}`}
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
