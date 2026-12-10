import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { BackofficeAttendance, BackofficeFlow, BackofficeTimeline } from "../components/portfolio/BackofficeFigures";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for the AeroJeune back-office (/projets/back-office):
 * the system that runs the live classes, from a student's enrolment to the
 * recording sent to absentees.
 *
 * It holds student records: no link, no repository, no capture, and the only
 * "file" on the page is a reconstructed example. The page names neither the
 * partner organisation nor anyone who uses the system. The "97 % faster"
 * figure is the owner's own measurement, already published on the portfolio.
 */
export function ProjectBackofficePage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Données d'élèves : pas de démo publique" : "Student data: no public demo"}
      aside={<BackofficeTimeline fr={fr} />}
      eyebrow={fr ? "Projet · automatisation en production" : "Project · automation in production"}
      title="Back-office AeroJeune"
      tags={["n8n", "NocoDB", "JavaScript", "Zoom API", "Gmail API", "Google Docs", "Docker", "Traefik"]}
      tagline={
        fr
          ? "Le système qui fait tourner les cours en direct d'AeroJeune : de l'inscription d'un élève à la vidéo envoyée aux absents, tout ce qui se répète est automatisé, et une personne valide ce qui compte. Les inscriptions sont traitées 97 % plus vite."
          : "The system that runs AeroJeune's live classes: from a student's enrolment to the recording sent to absentees, everything repetitive is automated, and a person approves what matters. Enrolments are processed 97% faster."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception et développement, du besoin à l'exploitation" },
              { label: "Période", value: "Depuis décembre 2025, amélioré en continu" },
              { label: "Contexte", value: "AeroJeune, l'entreprise que j'ai co-fondée en 2024, et une structure partenaire" },
              { label: "État", value: "En production : plus de 150 élèves sur la saison 2026-2027" },
            ]
          : [
              { label: "Role", value: "Design and development, from the need to day-to-day operation" },
              { label: "Period", value: "Since December 2025, improved continuously" },
              { label: "Context", value: "AeroJeune, the company I co-founded in 2024, and a partner organisation" },
              { label: "Status", value: "In production: 150+ students in the 2026-2027 season" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      AeroJeune prépare des collégiens et lycéens au BIA, le brevet d'initiation aéronautique, avec
                      des cours en direct en visioconférence. Chaque saison, plus de 150 familles s'inscrivent, sur
                      plusieurs créneaux par semaine.
                    </p>
                    <p>
                      Une inscription, c'est une suite de petites tâches&nbsp;: vérifier qu'il reste une place,
                      préparer un contrat, envoyer les coordonnées de paiement, suivre le règlement, émettre la
                      facture. Puis, chaque semaine, faire l'appel et envoyer l'enregistrement aux absents.
                    </p>
                    <p>
                      Aucune n'est difficile. Répétées pour chaque élève, elles prennent un temps considérable, et la
                      moindre erreur se voit&nbsp;: un contrat au mauvais nom, une place promise deux fois.
                    </p>
                  </>
                ),
              },
              {
                title: "La vie d'une inscription",
                body: (
                  <>
                    <p>
                      Le formulaire vérifie les places en temps réel&nbsp;: si le créneau est complet, la famille le
                      sait tout de suite et passe en liste d'attente. Elle signe le contrat à l'écran.
                    </p>
                    <p>
                      Le dossier est enregistré, numéroté, et un accusé de réception part aussitôt. Une personne le
                      valide depuis le tableau de bord&nbsp;: c'est la seule étape qui demande un jugement.
                    </p>
                    <p>
                      Le reste suit tout seul&nbsp;: le contrat en PDF, les coordonnées de paiement, une alerte quand
                      un règlement tarde, la facture dès qu'il est pointé. Les inscriptions sont traitées 97&nbsp;%
                      plus vite qu'avant.
                    </p>
                  </>
                ),
                figure: <BackofficeFlow fr />,
              },
              {
                title: "Le système propose, une personne décide",
                body: (
                  <>
                    <p>
                      L'outil est utilisé au quotidien par des personnes dont ce n'est pas le métier d'administrer un
                      logiciel. J'ai donc posé une règle dès le départ&nbsp;: tout ce qui est automatique doit rester
                      faisable à la main.
                    </p>
                    <p>
                      Valider un dossier, pointer un paiement, corriger une présence&nbsp;: ces décisions restent
                      humaines. Le tableau de bord montre où en est chaque élève, signale ce qui attend, et embarque
                      une visite guidée pour prendre l'outil en main.
                    </p>
                    <p>
                      Cette règle rend aussi le système facile à faire évoluer en pleine saison&nbsp;: quand une
                      nouveauté arrive, la saisie manuelle continue de fonctionner à côté.
                    </p>
                  </>
                ),
              },
              {
                title: "Chaque semaine, les présences",
                body: (
                  <>
                    <p>
                      Les cours ont lieu sur Zoom. Le système lit qui était connecté, relie chaque participant à son
                      dossier et prépare la feuille de présence.
                    </p>
                    <p>
                      Un élève absent reçoit automatiquement l'enregistrement du cours, et le partage est retiré après
                      le cours suivant.
                    </p>
                  </>
                ),
                figure: <BackofficeAttendance fr />,
              },
            ]
          : [
              {
                title: "The problem",
                body: (
                  <>
                    <p>
                      AeroJeune prepares secondary-school students for the BIA, the French aviation initiation
                      certificate, with live classes held by video call. Each season more than 150 families enrol,
                      across several weekly time slots.
                    </p>
                    <p>
                      An enrolment is a string of small tasks: check that a seat is left, prepare a contract, send the
                      payment details, follow the payment, issue the invoice. Then, every week, take the register and
                      send the recording to those who were absent.
                    </p>
                    <p>
                      None of them is hard. Repeated for every student, they take a considerable amount of time, and
                      the slightest mistake shows: a contract in the wrong name, a seat promised twice.
                    </p>
                  </>
                ),
              },
              {
                title: "The life of an enrolment",
                body: (
                  <>
                    <p>
                      The form checks the seats in real time: if the slot is full, the family knows at once and joins
                      the waiting list. They sign the contract on screen.
                    </p>
                    <p>
                      The file is recorded and numbered, and an acknowledgement leaves immediately. A person approves
                      it from the dashboard: it is the only step that calls for judgement.
                    </p>
                    <p>
                      The rest follows by itself: the PDF contract, the payment details, an alert when a payment is
                      late, the invoice as soon as it is ticked off. Enrolments are processed 97% faster than before.
                    </p>
                  </>
                ),
                figure: <BackofficeFlow fr={false} />,
              },
              {
                title: "The system suggests, a person decides",
                body: (
                  <>
                    <p>
                      The tool is used every day by people whose job is not to administer software. So I set one rule
                      from the start: anything automatic must remain doable by hand.
                    </p>
                    <p>
                      Approving a file, ticking off a payment, correcting an attendance line: these decisions stay
                      human. The dashboard shows where each student stands, flags what is waiting, and ships with a
                      guided tour to get started.
                    </p>
                    <p>
                      That rule also makes the system easy to change in the middle of a season: when something new
                      arrives, manual entry keeps working alongside it.
                    </p>
                  </>
                ),
              },
              {
                title: "Every week, attendance",
                body: (
                  <>
                    <p>
                      Classes take place on Zoom. The system reads who was connected, ties each participant to their
                      file and prepares the register.
                    </p>
                    <p>
                      A student who was absent automatically receives the recording of the class, and the share is
                      withdrawn after the next class.
                    </p>
                  </>
                ),
                figure: <BackofficeAttendance fr={false} />,
              },
            ]
      }
      technical={
        fr
          ? [
              {
                title: "Trois briques, sur notre propre serveur",
                body: (
                  <>
                    <p>
                      n8n orchestre plus de vingt workflows. Chacun fait une seule chose (enregistrer une inscription,
                      générer un contrat, pointer un paiement) et expose une adresse que le formulaire ou le tableau de
                      bord appelle.
                    </p>
                    <p>
                      La base est NocoDB. Le projet a démarré sur Airtable, puis a été migré vers cette base
                      auto-hébergée&nbsp;: les dossiers des élèves sont sur notre propre serveur.
                    </p>
                    <p>
                      Le tableau de bord est une page web sans framework, en un seul fichier&nbsp;: simple à
                      sauvegarder, simple à remettre en place.
                    </p>
                  </>
                ),
              },
              {
                title: "Relier un participant Zoom au bon élève",
                body: (
                  <>
                    <p>
                      Sur Zoom, le nom affiché est libre&nbsp;: un prénom, un surnom, le compte d'un parent. S'en
                      servir pour faire l'appel, c'est se tromper d'élève tôt ou tard.
                    </p>
                    <p>
                      Le système n'apparie donc que par adresse mail, celle que Zoom connaît grâce au lien
                      d'inscription au cours. Chaque adresse est unique&nbsp;: l'appariement est sans ambiguïté.
                    </p>
                    <p>
                      Les entrées et sorties arrivent en direct, signées par Zoom&nbsp;: la signature est vérifiée et
                      les doublons écartés. Une coupure de moins de deux minutes n'est pas comptée comme un départ.
                    </p>
                  </>
                ),
              },
              {
                title: "Une signature qui laisse une trace",
                body: (
                  <>
                    <p>
                      La famille signe le contrat à l'écran. La signature est conservée avec l'adresse IP et
                      l'horodatage, pour pouvoir établir qui a signé et quand.
                    </p>
                    <p>
                      Chaque contrat porte un numéro unique, calculé à l'enregistrement à partir de la structure, de
                      l'année, du rang d'arrivée et du créneau.
                    </p>
                  </>
                ),
              },
              {
                title: "Faire évoluer un système qui tourne",
                body: (
                  <>
                    <p>
                      En un an&nbsp;: plus de 220 commits et plus de 150 versions du tableau de bord, pendant que les
                      cours continuaient.
                    </p>
                    <p>
                      Chaque workflow est versionné, et les mises en ligne sont précédées d'une sauvegarde qui permet
                      de revenir en arrière. Les parties sensibles (relevé Zoom, envoi des vidéos, retrait des
                      partages) ont leurs tests automatisés.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Three building blocks, on our own server",
                body: (
                  <>
                    <p>
                      n8n orchestrates more than twenty workflows. Each does one thing (record an enrolment, generate
                      a contract, tick off a payment) and exposes an address that the form or the dashboard calls.
                    </p>
                    <p>
                      The database is NocoDB. The project started on Airtable, then moved to this self-hosted
                      database: the student files sit on our own server.
                    </p>
                    <p>
                      The dashboard is a web page without a framework, in a single file: simple to back up, simple to
                      put back in place.
                    </p>
                  </>
                ),
              },
              {
                title: "Tying a Zoom participant to the right student",
                body: (
                  <>
                    <p>
                      On Zoom, the display name is free text: a first name, a nickname, a parent's account. Using it
                      to take the register means picking the wrong student sooner or later.
                    </p>
                    <p>
                      So the system only matches by email address, the one Zoom knows through the registration link
                      of the class. Every address is unique: the match is unambiguous.
                    </p>
                    <p>
                      Joins and leaves arrive live, signed by Zoom: the signature is verified and duplicates are
                      dropped. A dropout of less than two minutes does not count as leaving.
                    </p>
                  </>
                ),
              },
              {
                title: "A signature that leaves a trace",
                body: (
                  <>
                    <p>
                      The family signs the contract on screen. The signature is kept with the IP address and the
                      timestamp, so that who signed and when can be established.
                    </p>
                    <p>
                      Every contract carries a unique number, computed when the file is recorded from the
                      organisation, the year, the order of arrival and the time slot.
                    </p>
                  </>
                ),
              },
              {
                title: "Changing a system while it runs",
                body: (
                  <>
                    <p>
                      In one year: more than 220 commits and more than 150 versions of the dashboard, while classes
                      kept running.
                    </p>
                    <p>
                      Every workflow is versioned, and releases are preceded by a backup that makes it possible to
                      roll back. The sensitive parts (Zoom attendance, sending recordings, withdrawing shares) have
                      their automated tests.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
