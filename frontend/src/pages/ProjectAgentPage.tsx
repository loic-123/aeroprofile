import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import {
  AgentChat,
  AgentComparison,
  AgentFlow,
  AgentLevels,
  AgentStages,
} from "../components/portfolio/AgentFigures";

interface Props {
  onBack: () => void;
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
      accessNote={fr ? "Données personnelles\u00a0: pas de démo publique" : "Personal data: no public demo"}
      aside={<AgentChat fr={fr} />}
      eyebrow={fr ? "Projet · mon assistant personnel" : "Project · my personal assistant"}
      title="Agent proactif"
      tags={["Python", "Claude Code (headless)", "MCP", "WhatsApp", "GitHub API", "Gmail API", "Google Calendar API", "Google Drive API", "Whisper", "Docker", "pytest"]}
      tagline={
        fr
          ? "Mon Jarvis\u00a0: un assistant qui tourne en continu sur mon serveur, lit les demandes qui m'arrivent sur WhatsApp, prépare le travail et ne fait rien d'important sans mon accord. Un Claude Duet avant Claude Duet\u00a0: je l'ai commencé quand l'assistant d'Anthropic était encore en preview sur liste d'attente."
          : "My own Jarvis: an assistant that runs around the clock on my server, reads the requests I get on WhatsApp, prepares the work and does nothing that matters without my approval. A Claude Duet before Claude Duet: I started it while Anthropic's assistant was still a waitlisted preview."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception et développement en solo, avec Claude Code" },
              { label: "Période", value: "Depuis décembre 2026" },
              { label: "Contexte", value: "Projet personnel, hébergé sur mon propre serveur" },
              { label: "État", value: "En service\u00a0: il prépare, demande mon accord, puis exécute" },
            ]
          : [
              { label: "Role", value: "Designed and built solo, with Claude Code" },
              { label: "Period", value: "Since December 2026" },
              { label: "Context", value: "Personal project, hosted on my own server" },
              { label: "Status", value: "In service: it prepares, asks for my approval, then acts" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Un Claude Duet avant Claude Duet",
                body: (
                  <>
                    <p>
                      Claude Duet est l'assistant proactif d'Anthropic&nbsp;: il surveille les services qu'on lui
                      connecte, lance des tâches de lui-même et demande l'accord de son utilisateur avant toute
                      action sensible. Il est sorti de preview le 10 décembre 2026, dans plus de 150 pays. Pas
                      encore en Europe&nbsp;: l'Espace économique européen, le Royaume-Uni et la Suisse attendent.
                    </p>
                    <p>
                      Cela faisait un moment que je voulais un assistant au quotidien, un Jarvis à mon échelle.
                      Je n'ai pas attendu&nbsp;: j'ai commencé le mien alors que Duet était encore en preview sur
                      liste d'attente.
                    </p>
                    <p>
                      L'idée est la même, réduite à ce dont j'ai besoin&nbsp;: WhatsApp comme interface, mes dépôts
                      GitHub, mes mails, ma mémoire. Et tout tourne sur mon propre serveur.
                    </p>
                  </>
                ),
              },
              {
                title: "Face à Claude Duet et à Meta Muse",
                body: (
                  <>
                    <p>
                      Deux assistants proactifs grand public existent aujourd'hui&nbsp;: Claude Duet, d'Anthropic, et
                      Muse, de Meta. Sur le papier, ils vont bien plus loin que le mien&nbsp;: un navigateur, des
                      milliers de connecteurs, des achats.
                    </p>
                    <p>
                      Dans les faits, depuis la France, le 11 décembre 2026&nbsp;: Duet n'est pas disponible. Muse
                      l'est depuis le 7 décembre. Je l'ai essayé&nbsp;: il me répond dans WhatsApp, envoie des
                      mails, lit et modifie mon agenda. Mais il n'a pu ni lire les messages qu'on m'envoie, ni
                      y répondre à ma place, ni accéder à mes données Garmin ou à mon compte bancaire.
                    </p>
                    <p>
                      Mon agent couvre moins de services. Mais il lit ce qu'on m'écrit, prépare mes réponses,
                      travaille sur mes dépôts, et tout reste sur mon propre serveur.
                    </p>
                  </>
                ),
                figure: <AgentComparison fr />,
              },
              {
                title: "Ce qu'il fait au quotidien",
                body: (
                  <>
                    <p>
                      Quand quelqu'un m'écrit sur WhatsApp, l'agent prépare la réponse dans mon style et me la
                      soumet. Si la demande appelle du travail (corriger une page, préparer un mail), il le fait
                      sans rien publier, puis me montre sa proposition. Dans un groupe, il ne réagit que si l'on
                      me nomme.
                    </p>
                    <p>
                      Il surveille aussi ma boîte mail, signale ce qui compte et prépare les réponses. Il lit
                      tous mes agendas et n'accepte aucun horaire sans les avoir consultés. Chaque matin à
                      7&nbsp;h&nbsp;30, il m'envoie le programme du jour, les rappels et ce qui attend ma réponse.
                    </p>
                    <p>
                      Il répond aussi à mes messages&nbsp;: une question, un «&nbsp;résume-moi ce groupe&nbsp;», une note
                      vocale qu'il transcrit, un rappel à programmer, une information à garder en mémoire. Il
                      retrouve un fichier dans mon Drive et me dit ce qu'il contient, et répond à mes questions
                      sur mon entraînement à partir d'Intervals.icu. Il connaît mes 56 dépôts GitHub et sait
                      lequel est concerné par une demande.
                    </p>
                    <p>
                      Je lui réponds comme à un collègue&nbsp;: oui, non, ou une phrase pour faire changer la
                      proposition. STOP l'arrête net, «&nbsp;reprends&nbsp;» le relance.
                    </p>
                  </>
                ),
              },
              {
                title: "Rien d'important sans mon accord",
                body: (
                  <>
                    <p>
                      Chaque action possible appartient à l'un de trois niveaux. Ce qui ne se voit pas et se
                      défait facilement est libre. Ce qui est visible par quelqu'un d'autre, ou difficile à
                      défaire, attend mon oui. Le reste est interdit, même avec mon accord.
                    </p>
                    <p>
                      Une action qui ne figure dans aucune liste est traitée comme la plus sensible&nbsp;: l'agent ne
                      peut ni la faire, ni même me la proposer.
                    </p>
                    <p>
                      Une seule exception, que j'ai décidée moi-même&nbsp;: pour quelques proches que je nomme,
                      une réponse qui ne donne qu'un jour ou une heure part seule si je n'ai rien dit au bout de
                      dix minutes.
                    </p>
                  </>
                ),
                figure: <AgentLevels fr />,
              },
              {
                title: "Une solution souveraine",
                body: (
                  <>
                    <p>
                      Tout tourne sur un serveur que j'administre&nbsp;: l'agent, l'archive de mes messages, sa
                      mémoire, son journal et ses clés. Aucune plateforme d'automatisation, aucune base
                      hébergée ailleurs.
                    </p>
                    <p>
                      Même les notes vocales y sont transcrites, par un modèle qui tourne sur place, sans accès
                      au réseau. Aucun service de transcription ne les reçoit.
                    </p>
                    <p>
                      Une seule chose en sort&nbsp;: ce que Claude, le modèle, doit lire pour une tâche, par mon
                      abonnement. Pour le reste, l'agent parle directement à WhatsApp, Gmail, Google Agenda et
                      GitHub, là où mes données se trouvent déjà, sans intermédiaire.
                    </p>
                  </>
                ),
              },
              {
                title: "Une mise en service par paliers",
                body: (
                  <>
                    <p>
                      Un agent qui peut écrire à ma place ne se branche pas d'un coup. Il a d'abord tourné en
                      observation&nbsp;: il écrivait ce qu'il aurait fait, sans rien faire. Il a ensuite préparé
                      de vraies pull requests et de vrais brouillons, sans rien fusionner ni envoyer. Il exécute
                      aujourd'hui les actions à impact, après mon oui.
                    </p>
                    <p>
                      Chaque passage au palier suivant a été une décision que j'ai prise, pas un réglage que
                      l'agent peut changer.
                    </p>
                  </>
                ),
                figure: <AgentStages fr />,
              },
            ]
          : [
              {
                title: "A Claude Duet before Claude Duet",
                body: (
                  <>
                    <p>
                      Claude Duet is Anthropic's proactive assistant: it watches the services you connect, starts
                      tasks on its own and asks for its user's approval before any sensitive action. It left
                      preview on 10 December 2026, in more than 150 countries. Not yet in Europe: the European
                      Economic Area, the United Kingdom and Switzerland are still waiting.
                    </p>
                    <p>
                      I had wanted a day-to-day assistant for a while, a Jarvis at my own scale. I did not wait:
                      I started mine while Duet was still a waitlisted preview.
                    </p>
                    <p>
                      The idea is the same, cut down to what I need: WhatsApp as the interface, my GitHub
                      repositories, my email, my memory. And all of it runs on my own server.
                    </p>
                  </>
                ),
              },
              {
                title: "Next to Claude Duet and Meta Muse",
                body: (
                  <>
                    <p>
                      Two consumer proactive assistants exist today: Claude Duet, from Anthropic, and Muse, from
                      Meta. On paper they go much further than mine: a browser, thousands of connectors, purchases.
                    </p>
                    <p>
                      In practice, from France, on 11 December 2026: Duet is not available. Muse has been since
                      7 December. I tried it: it answers me in WhatsApp, sends emails, reads and changes my
                      calendar. But it could neither read the messages people send me, nor reply to them for
                      me, nor reach my Garmin data or my bank account.
                    </p>
                    <p>
                      My agent covers fewer services. But it reads what people write to me, drafts my replies,
                      works on my repositories, and everything stays on my own server.
                    </p>
                  </>
                ),
                figure: <AgentComparison fr={false} />,
              },
              {
                title: "What it does day to day",
                body: (
                  <>
                    <p>
                      When someone writes to me on WhatsApp, the agent drafts the reply in my style and submits
                      it to me. If the request calls for work (fix a page, prepare an email), it does it without
                      publishing anything, then shows me its proposal. In a group, it only reacts when I am
                      named.
                    </p>
                    <p>
                      It also watches my inbox, flags what matters and drafts the replies. It reads all my
                      calendars and accepts no time slot without checking them. Every morning at 7:30 it sends me
                      the day's schedule, the reminders and what is waiting for my answer.
                    </p>
                    <p>
                      It also answers my messages: a question, a "summarise this group for me", a voice note it
                      transcribes, a reminder to schedule, something to keep in memory. It finds a file in my
                      Drive and tells me what it says, and answers my questions about my training from
                      Intervals.icu. It knows my 56 GitHub repositories and works out which one a request is
                      about.
                    </p>
                    <p>
                      I answer it like a colleague: yes, no, or a sentence to change the proposal. STOP halts it
                      at once, "resume" starts it again.
                    </p>
                  </>
                ),
              },
              {
                title: "Nothing that matters without my approval",
                body: (
                  <>
                    <p>
                      Every possible action belongs to one of three levels. What nobody else sees and is easy to
                      undo is free. What is visible to someone else, or hard to undo, waits for my yes. The rest
                      is forbidden, even with my approval.
                    </p>
                    <p>
                      An action that appears on no list is treated as the most sensitive kind: the agent can
                      neither do it nor even propose it to me.
                    </p>
                    <p>
                      One exception, which I decided myself: for a few relatives I name, a reply that only gives
                      a day or a time leaves on its own if I have said nothing after ten minutes.
                    </p>
                  </>
                ),
                figure: <AgentLevels fr={false} />,
              },
              {
                title: "A sovereign setup",
                body: (
                  <>
                    <p>
                      Everything runs on a server I administer: the agent, the archive of my messages, its
                      memory, its log and its keys. No automation platform, no database hosted elsewhere.
                    </p>
                    <p>
                      Even voice notes are transcribed there, by a model that runs on the machine with no
                      network access. No transcription service ever receives them.
                    </p>
                    <p>
                      One thing leaves it: what Claude, the model, has to read for a task, through my
                      subscription. For the rest, the agent talks directly to WhatsApp, Gmail, Google Calendar
                      and GitHub, where my data already is, with nothing in between.
                    </p>
                  </>
                ),
              },
              {
                title: "A rollout in stages",
                body: (
                  <>
                    <p>
                      An agent that can write on my behalf is not switched on in one go. It first ran in
                      observation: it wrote down what it would have done, and did nothing. It then prepared
                      real pull requests and real drafts, without merging or sending anything. Today it carries
                      out the actions that have an impact, after my yes.
                    </p>
                    <p>
                      Each move to the next stage was a decision I took, not a setting the agent can change.
                    </p>
                  </>
                ),
                figure: <AgentStages fr={false} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Le modèle ne détient aucune clé capable d'agir",
                body: (
                  <>
                    <p>
                      La règle qui structure tout&nbsp;: Claude n'a aucun identifiant permettant une action soumise à
                      validation. Il tourne dans un bac à sable, sans shell ni accès web, avec un dossier de
                      travail par tâche et son seul jeton.
                    </p>
                    <p>
                      Tout ce qui a un effet passe par un second conteneur, l'orchestrateur&nbsp;: du code Python
                      déterministe qui tient la liste blanche, trie les demandes, attend ma réponse et exécute.
                      Si le modèle se trompe, ou si un message cherche à le manipuler, il n'a rien dans les mains
                      pour agir.
                    </p>
                  </>
                ),
                figure: <AgentFlow fr />,
              },
              {
                title: "Exécuter exactement ce qui a été validé",
                body: (
                  <>
                    <p>
                      Entre ma réponse et l'exécution, rien ne doit pouvoir changer. La fusion passe par l'API
                      de GitHub, verrouillée sur le commit exact que j'ai validé&nbsp;: si la branche a bougé
                      entre-temps, elle échoue.
                    </p>
                    <p>
                      Un oui ne vaut que pour la question qui vient d'être posée&nbsp;; quand plusieurs choses
                      attendent, il faut dire de laquelle on parle. Et avant chaque effet, l'agent relit l'arrêt
                      d'urgence.
                    </p>
                  </>
                ),
              },
              {
                title: "Tenir tout seul, sans rien laisser traîner",
                body: (
                  <>
                    <p>
                      Le serveur redémarre régulièrement pour ses mises à jour&nbsp;: l'agent repart seul et retrouve
                      les demandes en attente. Son état est chiffré, et ses journaux ne contiennent pas le
                      contenu des messages.
                    </p>
                    <p>
                      441 tests rejouent des scénarios de bout en bout avec WhatsApp, GitHub, Gmail et Claude
                      simulés, sans réseau. Chaque écart par rapport au cahier des charges est consigné avec sa
                      raison&nbsp;: 63 décisions à ce jour.
                    </p>
                  </>
                ),
              },
              {
                title: "Branché sur mes connecteurs",
                body: (
                  <>
                    <p>
                      L'agent s'appuie sur les connecteurs MCP que j'héberge déjà&nbsp;: l'archive WhatsApp, en
                      lecture seule, pour savoir ce qu'on lui demande, et la mémoire partagée pour retenir ce
                      qui doit l'être. Les notes vocales sont transcrites sur le serveur.
                    </p>
                    <p>
                      La banque, elle, est hors de portée par construction&nbsp;: son connecteur n'est sur aucun
                      réseau que l'agent peut joindre, et la règle l'interdit même avec mon accord.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The model holds no key that can act",
                body: (
                  <>
                    <p>
                      The rule that shapes everything: Claude has no credential that allows an action subject
                      to approval. It runs in a sandbox, with no shell and no web access, with one working
                      folder per task and only its own token.
                    </p>
                    <p>
                      Anything with an effect goes through a second container, the orchestrator: deterministic
                      Python code that keeps the allowlist, triages requests, waits for my answer and acts. If
                      the model gets it wrong, or if a message tries to manipulate it, it has nothing in its
                      hands to act with.
                    </p>
                  </>
                ),
                figure: <AgentFlow fr={false} />,
              },
              {
                title: "Doing exactly what was approved",
                body: (
                  <>
                    <p>
                      Between my answer and the action, nothing must be able to change. The merge goes through
                      the GitHub API, locked on the exact commit I approved: if the branch has moved in the
                      meantime, it fails.
                    </p>
                    <p>
                      A yes only counts for the question that was just asked; when several things are waiting,
                      you have to say which one you mean. And before every effect, the agent re-reads the
                      emergency stop.
                    </p>
                  </>
                ),
              },
              {
                title: "Running on its own, leaving nothing lying around",
                body: (
                  <>
                    <p>
                      The server restarts regularly for its updates: the agent comes back by itself and finds
                      the pending requests again. Its state is encrypted, and its logs do not contain the
                      content of messages.
                    </p>
                    <p>
                      441 tests replay end-to-end scenarios with simulated WhatsApp, GitHub, Gmail and Claude,
                      with no network. Every departure from the original brief is recorded with its reason: 63
                      decisions so far.
                    </p>
                  </>
                ),
              },
              {
                title: "Plugged into my connectors",
                body: (
                  <>
                    <p>
                      The agent builds on the MCP connectors I already host: the WhatsApp archive, read-only, to
                      know what it is being asked, and the shared memory to keep what should be kept. Voice
                      notes are transcribed on the server.
                    </p>
                    <p>
                      The bank is out of reach by construction: its connector sits on no network the agent can
                      join, and the policy forbids it even with my approval.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
