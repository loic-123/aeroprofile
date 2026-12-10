import { Block, Canvas, HArrow, VArrow, Zone } from "./McpDiagrams";

/**
 * Visuals of the AeroJeune back-office project page. The system holds student
 * records, so nothing here comes from it: the file shown in the header is a
 * reconstructed example and the diagrams only name the building blocks.
 */

type Who = "family" | "auto" | "human";

const WHO_CHIP: Record<Who, string> = {
  family: "border-border-strong text-muted-strong",
  auto: "border-primary/40 text-primary",
  human: "border-accent-border text-accent",
};

const WHO_LABEL: Record<"fr" | "en", Record<Who, string>> = {
  fr: { family: "La famille", auto: "Automatique", human: "Une personne" },
  en: { family: "The family", auto: "Automatic", human: "A person" },
};

function Chip({ who, fr }: { who: Who; fr: boolean }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${WHO_CHIP[who]}`}
    >
      {WHO_LABEL[fr ? "fr" : "en"][who]}
    </span>
  );
}

// ── Header: the timeline of one enrolment ──────────────────────────────────

interface Event {
  when: string;
  what: string;
  who: Who;
}

const EVENTS: Record<"fr" | "en", Event[]> = {
  fr: [
    { when: "Lun. 20:14", what: "Formulaire envoyé, contrat signé à l'écran", who: "family" },
    { when: "Lun. 20:14", what: "Dossier numéroté, accusé de réception envoyé", who: "auto" },
    { when: "Mar. 09:30", what: "Dossier validé", who: "human" },
    { when: "Mar. 09:30", what: "Contrat en PDF et coordonnées de paiement envoyés", who: "auto" },
    { when: "Ven. 18:02", what: "Paiement pointé", who: "human" },
    { when: "Ven. 18:02", what: "Facture générée et envoyée", who: "auto" },
    { when: "Sam. 13:05", what: "Absent au cours : enregistrement partagé", who: "auto" },
  ],
  en: [
    { when: "Mon 20:14", what: "Form sent, contract signed on screen", who: "family" },
    { when: "Mon 20:14", what: "File numbered, acknowledgement sent", who: "auto" },
    { when: "Tue 09:30", what: "File approved", who: "human" },
    { when: "Tue 09:30", what: "PDF contract and payment details sent", who: "auto" },
    { when: "Fri 18:02", what: "Payment ticked off", who: "human" },
    { when: "Fri 18:02", what: "Invoice generated and sent", who: "auto" },
    { when: "Sat 13:05", what: "Missed the class: recording shared", who: "auto" },
  ],
};

export function BackofficeTimeline({ fr }: { fr: boolean }) {
  const events = EVENTS[fr ? "fr" : "en"];
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-panel shadow-e3">
        <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
          <p className="text-sm font-semibold text-text">{fr ? "La vie d'un dossier" : "The life of one file"}</p>
          <p className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {fr ? "exemple reconstitué" : "reconstructed example"}
          </p>
        </div>
        <ol className="px-5 py-5">
          {events.map((e, i) => (
            <li key={e.what} className="relative flex gap-4 pb-4 last:pb-0">
              {i < events.length - 1 && (
                <span aria-hidden className="absolute left-[4.5px] top-3 h-full w-px bg-border-strong" />
              )}
              <span
                aria-hidden
                className={`relative mt-[5px] h-2.5 w-2.5 shrink-0 rounded-full border-2 ${
                  e.who === "auto"
                    ? "border-primary bg-primary"
                    : e.who === "human"
                      ? "border-accent bg-panel"
                      : "border-muted bg-panel"
                }`}
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-text">{e.what}</p>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-mono text-[11px] text-muted">{e.when}</span>
                  <Chip who={e.who} fr={fr} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {fr
          ? "Exemple reconstitué, sans donnée réelle. Deux gestes humains, tout le reste part tout seul."
          : "Reconstructed example, with no real data. Two human gestures, everything else leaves by itself."}
      </figcaption>
    </figure>
  );
}

// ── Numbered steps, shared by the two flow figures ─────────────────────────

interface Step {
  title: string;
  text: string;
  who: Who;
}

function Steps({ steps, fr, cols }: { steps: Step[]; fr: boolean; cols: string }) {
  return (
    <ol className={`grid gap-y-0 xl:items-stretch ${cols}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="contents">
          <div className="flex flex-col rounded-xl border border-border-strong/70 bg-panel px-5 py-4 shadow-e1">
            <p className="flex items-baseline gap-2.5 text-[15px] font-semibold leading-snug text-text">
              <span className="font-mono text-xs font-normal text-primary">0{i + 1}</span>
              {s.title}
            </p>
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-strong">{s.text}</p>
            <p className="mt-3">
              <Chip who={s.who} fr={fr} />
            </p>
          </div>
          {i < steps.length - 1 && (
            <>
              <VArrow className="h-7 xl:hidden" />
              <HArrow className="hidden self-center px-1 xl:flex" />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

// ── The enrolment flow, then the building blocks ───────────────────────────

interface FlowCopy {
  steps: Step[];
  form: [string, string];
  dashboard: [string, string];
  server: string;
  n8n: [string, string];
  base: [string, string];
  calls: string;
  services: [string, string][];
  servicesLabel: string;
  caption: string;
}

const FLOW: Record<"fr" | "en", FlowCopy> = {
  fr: {
    steps: [
      {
        title: "Inscription",
        text: "Le formulaire vérifie les places en direct. La famille choisit son créneau et signe à l'écran.",
        who: "family",
      },
      {
        title: "Enregistrement",
        text: "Dossier créé et numéroté. Créneau complet : liste d'attente. Accusé de réception envoyé.",
        who: "auto",
      },
      {
        title: "Validation",
        text: "Une personne accepte, refuse ou met en attente depuis le tableau de bord.",
        who: "human",
      },
      {
        title: "Contrat",
        text: "Contrat en PDF généré, envoyé avec les coordonnées de paiement.",
        who: "auto",
      },
      {
        title: "Paiement",
        text: "Le règlement est pointé d'un clic : la facture part aussitôt. Alerte s'il tarde.",
        who: "human",
      },
    ],
    form: ["Formulaire d'inscription", "sur le site public"],
    dashboard: ["Tableau de bord", "pour l'équipe"],
    server: "Notre serveur",
    n8n: ["n8n", "plus de vingt workflows"],
    base: ["NocoDB", "les dossiers des élèves"],
    calls: "appels",
    services: [
      ["Google Docs et Drive", "contrats et factures en PDF"],
      ["Gmail", "le mail de chaque étape"],
      ["Zoom", "présences et enregistrements"],
    ],
    servicesLabel: "Services appelés",
    caption:
      "En haut, les cinq temps d'une inscription et qui s'en charge. En bas, les briques : le formulaire et le tableau de bord appellent les workflows, qui sont les seuls à lire et écrire dans la base et à parler aux services extérieurs.",
  },
  en: {
    steps: [
      {
        title: "Enrolment",
        text: "The form checks the seats live. The family picks a time slot and signs on screen.",
        who: "family",
      },
      {
        title: "Recording",
        text: "File created and numbered. Slot full: waiting list. Acknowledgement sent.",
        who: "auto",
      },
      {
        title: "Approval",
        text: "A person accepts, declines or puts on hold from the dashboard.",
        who: "human",
      },
      {
        title: "Contract",
        text: "PDF contract generated and sent with the payment details.",
        who: "auto",
      },
      {
        title: "Payment",
        text: "The payment is ticked off in one click: the invoice leaves at once. An alert if it is late.",
        who: "human",
      },
    ],
    form: ["Enrolment form", "on the public site"],
    dashboard: ["Dashboard", "for the team"],
    server: "Our server",
    n8n: ["n8n", "more than twenty workflows"],
    base: ["NocoDB", "the student files"],
    calls: "calls",
    services: [
      ["Google Docs and Drive", "contracts and invoices as PDFs"],
      ["Gmail", "the email of each step"],
      ["Zoom", "attendance and recordings"],
    ],
    servicesLabel: "Services called",
    caption:
      "At the top, the five beats of an enrolment and who handles each. Below, the building blocks: the form and the dashboard call the workflows, which are the only ones to read and write the database and to talk to outside services.",
  },
};

export function BackofficeFlow({ fr }: { fr: boolean }) {
  const c = FLOW[fr ? "fr" : "en"];
  return (
    <Canvas caption={c.caption}>
      <Steps steps={c.steps} fr={fr} cols="xl:grid-cols-[1fr_28px_1fr_28px_1fr_28px_1fr_28px_1fr]" />

      <div className="mt-6 grid gap-y-0 md:mt-8 lg:grid-cols-[minmax(0,1fr)_96px_minmax(0,2fr)] lg:items-stretch">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:content-center">
          <Block title={c.form[0]} note={c.form[1]} />
          <Block title={c.dashboard[0]} note={c.dashboard[1]} />
        </div>
        <HArrow label={c.calls} className="self-center px-2 max-lg:hidden" />
        <VArrow className="h-9 lg:hidden" />
        <Zone label={c.server} className="px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <div className="grid gap-y-0 sm:grid-cols-[1fr_72px_1fr] sm:items-stretch">
            <Block tone="claude" title={c.n8n[0]} note={c.n8n[1]} />
            <div className="flex flex-col justify-center gap-5 px-2 max-sm:hidden">
              <HArrow />
              <HArrow back />
            </div>
            <VArrow both className="h-8 sm:hidden" />
            <Block tone="store" title={c.base[0]} note={c.base[1]} />
          </div>
        </Zone>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_96px_minmax(0,2fr)]">
        <div className="lg:col-start-3">
          <VArrow both className="h-9" />
          <p className="mb-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {c.servicesLabel}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {c.services.map(([title, note]) => (
              <Block key={title} title={title} note={note} />
            ))}
          </div>
        </div>
      </div>
    </Canvas>
  );
}

// ── Attendance, every week ─────────────────────────────────────────────────

interface AttendanceCopy {
  steps: Step[];
  rule: string;
  caption: string;
}

const ATTENDANCE: Record<"fr" | "en", AttendanceCopy> = {
  fr: {
    steps: [
      {
        title: "Le cours a lieu",
        text: "Zoom signale en direct qui entre dans la salle et qui en sort.",
        who: "auto",
      },
      {
        title: "Chacun est relié à son dossier",
        text: "Par l'adresse mail de son inscription au cours, jamais par le nom affiché à l'écran.",
        who: "auto",
      },
      {
        title: "La feuille se remplit",
        text: "Présents et absents sont proposés. L'enseignant peut corriger chaque ligne.",
        who: "human",
      },
      {
        title: "Les absents reçoivent la vidéo",
        text: "L'enregistrement est partagé, puis retiré après le cours suivant.",
        who: "auto",
      },
    ],
    rule: "À partir de la troisième absence, l'envoi n'est plus automatique : une personne décide. Et l'appel à la main reste possible à tout moment.",
    caption:
      "Le relevé des présences, chaque semaine. Le système prépare la feuille, la personne qui fait cours garde le dernier mot.",
  },
  en: {
    steps: [
      {
        title: "The class takes place",
        text: "Zoom reports live who enters the room and who leaves it.",
        who: "auto",
      },
      {
        title: "Everyone is tied to their file",
        text: "By the email address of their registration to the class, never by the name shown on screen.",
        who: "auto",
      },
      {
        title: "The register fills in",
        text: "Present and absent students are suggested. The teacher can correct every line.",
        who: "human",
      },
      {
        title: "Absentees get the video",
        text: "The recording is shared, then withdrawn after the next class.",
        who: "auto",
      },
    ],
    rule: "From the third absence on, the recording is no longer sent automatically: a person decides. And taking the register by hand stays possible at any time.",
    caption:
      "The attendance record, every week. The system prepares the register, the person teaching keeps the last word.",
  },
};

export function BackofficeAttendance({ fr }: { fr: boolean }) {
  const c = ATTENDANCE[fr ? "fr" : "en"];
  return (
    <Canvas caption={c.caption}>
      <Steps steps={c.steps} fr={fr} cols="xl:grid-cols-[1fr_40px_1fr_40px_1fr_40px_1fr]" />
      <p className="mt-6 rounded-xl border border-accent-border bg-panel px-5 py-4 text-sm leading-relaxed text-text shadow-e1 md:mt-8">
        {c.rule}
      </p>
    </Canvas>
  );
}
