import {
  Boxes,
  CalendarCheck,
  ClipboardList,
  GitBranch,
  Hand,
  LayoutDashboard,
  Link2,
  Repeat,
  Signature,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { BackofficeAttendance, BackofficeFlow, BackofficeTimeline } from "../components/portfolio/BackofficeFigures";

interface Props {
  onBack: () => void;
}

/** What the problem is made of: small tasks, repeated for every student. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: ClipboardList,
          title: "À chaque inscription",
          text: "Vérifier qu'il reste une place, préparer un contrat, envoyer les coordonnées de paiement, suivre le règlement, émettre la facture.",
        },
        {
          icon: CalendarCheck,
          title: "Chaque semaine",
          text: "Faire l'appel, puis envoyer l'enregistrement aux absents.",
        },
        {
          icon: Repeat,
          title: "Pour chaque élève",
          text: "Aucune de ces tâches n'est difficile. Répétées, elles prennent un temps considérable.",
        },
        {
          icon: TriangleAlert,
          title: "La moindre erreur se voit",
          text: "Un contrat au mauvais nom, une place promise deux fois.",
        },
      ]
    : [
        {
          icon: ClipboardList,
          title: "For every enrolment",
          text: "Check that a seat is left, prepare a contract, send the payment details, follow the payment, issue the invoice.",
        },
        {
          icon: CalendarCheck,
          title: "Every week",
          text: "Take the register, then send the recording to those who were absent.",
        },
        {
          icon: Repeat,
          title: "For every student",
          text: "None of these tasks is hard. Repeated, they take a considerable amount of time.",
        },
        {
          icon: TriangleAlert,
          title: "The slightest mistake shows",
          text: "A contract in the wrong name, a seat promised twice.",
        },
      ];
}

/** What the rule "anything automatic stays doable by hand" gives. */
function ruleTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Hand,
          title: "Les décisions restent humaines",
          text: "Valider un dossier, pointer un paiement, corriger une présence.",
        },
        {
          icon: LayoutDashboard,
          title: "Un tableau de bord pour l'équipe",
          text: "Il montre où en est chaque élève, signale ce qui attend, et embarque une visite guidée pour prendre l'outil en main.",
        },
        {
          icon: Wrench,
          title: "Facile à faire évoluer en pleine saison",
          text: "Quand une nouveauté arrive, la saisie manuelle continue de fonctionner à côté.",
        },
      ]
    : [
        {
          icon: Hand,
          title: "The decisions stay human",
          text: "Approving a file, ticking off a payment, correcting an attendance line.",
        },
        {
          icon: LayoutDashboard,
          title: "A dashboard for the team",
          text: "It shows where each student stands, flags what is waiting, and ships with a guided tour to get started.",
        },
        {
          icon: Wrench,
          title: "Easy to change in the middle of a season",
          text: "When something new arrives, manual entry keeps working alongside it.",
        },
      ];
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
          ? "Le système qui fait tourner les cours en direct d'AeroJeune, de l'inscription d'un élève à la vidéo envoyée aux absents : ce qui se répète est automatisé, une personne valide ce qui compte."
          : "The system that runs AeroJeune's live classes, from a student's enrolment to the recording sent to absentees: everything repetitive is automated, and a person approves what matters."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception et développement, du besoin à l'exploitation" },
              { label: "Période", value: "Depuis décembre 2025" },
              { label: "Contexte", value: "AeroJeune, que j'ai co-fondée en 2024, et une structure partenaire" },
              { label: "État", value: "En production" },
            ]
          : [
              { label: "Role", value: "Design and development, from the need to operation" },
              { label: "Period", value: "Since December 2025" },
              { label: "Context", value: "AeroJeune, which I co-founded in 2024, and a partner organisation" },
              { label: "Status", value: "In production" },
            ]
      }
      stats={
        fr
          ? [
              { value: "97 %", label: "plus vite pour traiter une inscription" },
              { value: "150+", label: "élèves sur la saison 2026-2027" },
              { value: "20+", label: "workflows n8n, chacun pour une seule tâche" },
              { value: "220+", label: "commits en un an, pendant que les cours continuaient" },
            ]
          : [
              { value: "97%", label: "faster to process an enrolment" },
              { value: "150+", label: "students in the 2026-2027 season" },
              { value: "20+", label: "n8n workflows, each doing one thing" },
              { value: "220+", label: "commits in one year, while classes kept running" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                lead: "AeroJeune prépare des collégiens et lycéens au BIA, le brevet d'initiation aéronautique, en visioconférence. Chaque saison, plus de 150 familles s'inscrivent, sur plusieurs créneaux par semaine.",
                figure: <TileGrid tiles={problemTiles(true)} columns={4} />,
              },
              {
                title: "La vie d'une inscription",
                lead: "Cinq temps, du formulaire à la facture. Valider le dossier est la seule étape qui demande un jugement ; le reste suit tout seul.",
                figure: <BackofficeFlow fr />,
              },
              {
                title: "Le système propose, une personne décide",
                lead: "Ceux qui s'en servent chaque jour n'ont pas pour métier d'administrer un logiciel. Ma règle dès le départ : tout ce qui est automatique doit rester faisable à la main.",
                figure: <TileGrid tiles={ruleTiles(true)} />,
              },
              {
                title: "Chaque semaine, les présences",
                lead: "Les cours ont lieu sur Zoom. Le système lit qui était connecté, relie chacun à son dossier et prépare la feuille ; l'absent reçoit l'enregistrement.",
                figure: <BackofficeAttendance fr />,
              },
            ]
          : [
              {
                title: "The problem",
                lead: "AeroJeune prepares secondary-school students for the BIA, the French aviation initiation certificate, by video call. Each season more than 150 families enrol, across several weekly time slots.",
                figure: <TileGrid tiles={problemTiles(false)} columns={4} />,
              },
              {
                title: "The life of an enrolment",
                lead: "Five beats, from the form to the invoice. Approving the file is the only step that calls for judgement; the rest follows by itself.",
                figure: <BackofficeFlow fr={false} />,
              },
              {
                title: "The system suggests, a person decides",
                lead: "The people who use it every day do not administer software for a living. My rule from the start: anything automatic must remain doable by hand.",
                figure: <TileGrid tiles={ruleTiles(false)} />,
              },
              {
                title: "Every week, attendance",
                lead: "Classes take place on Zoom. The system reads who was connected, ties each participant to their file and prepares the register; absentees get the recording.",
                figure: <BackofficeAttendance fr={false} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "Quatre choix techniques, des briques aux mises en ligne."
          : "Four technical choices, from the building blocks to the releases."
      }
      hood={
        fr
          ? [
              {
                icon: Boxes,
                title: "Trois briques, sur notre propre serveur",
                points: [
                  "n8n : plus de vingt workflows, chacun pour une seule tâche, appelés par le formulaire ou le tableau de bord.",
                  "NocoDB : démarré sur Airtable, puis migré vers cette base auto-hébergée. Les dossiers des élèves sont sur notre serveur.",
                  "Le tableau de bord : une page web sans framework, en un seul fichier, simple à sauvegarder et à remettre en place.",
                ],
              },
              {
                icon: Link2,
                title: "Relier un participant Zoom au bon élève",
                points: [
                  "Sur Zoom, le nom affiché est libre : un prénom, un surnom, le compte d'un parent.",
                  "L'appariement se fait donc par adresse mail, unique, connue par le lien d'inscription au cours.",
                  "Entrées et sorties arrivent en direct, signées par Zoom : signature vérifiée, doublons écartés, coupure de moins de deux minutes non comptée comme un départ.",
                ],
              },
              {
                icon: Signature,
                title: "Une signature qui laisse une trace",
                points: [
                  "La famille signe le contrat à l'écran.",
                  "La signature est conservée avec l'adresse IP et l'horodatage, pour établir qui a signé et quand.",
                  "Chaque contrat porte un numéro unique, calculé à partir de la structure, de l'année, du rang d'arrivée et du créneau.",
                ],
              },
              {
                icon: GitBranch,
                title: "Faire évoluer un système qui tourne",
                points: [
                  "En un an : plus de 220 commits et plus de 150 versions du tableau de bord, pendant que les cours continuaient.",
                  "Chaque workflow est versionné ; une sauvegarde précède chaque mise en ligne et permet de revenir en arrière.",
                  "Tests automatisés sur les parties sensibles : relevé Zoom, envoi des vidéos, retrait des partages.",
                ],
              },
            ]
          : [
              {
                icon: Boxes,
                title: "Three building blocks, on our own server",
                points: [
                  "n8n: more than twenty workflows, each doing one thing, called by the form or the dashboard.",
                  "NocoDB: started on Airtable, then moved to this self-hosted database. The student files sit on our server.",
                  "The dashboard: a web page without a framework, in a single file, simple to back up and to put back in place.",
                ],
              },
              {
                icon: Link2,
                title: "Tying a Zoom participant to the right student",
                points: [
                  "On Zoom the display name is free text: a first name, a nickname, a parent's account.",
                  "So the match is made by email address, unique, known through the registration link of the class.",
                  "Joins and leaves arrive live, signed by Zoom: signature verified, duplicates dropped, a dropout of less than two minutes not counted as leaving.",
                ],
              },
              {
                icon: Signature,
                title: "A signature that leaves a trace",
                points: [
                  "The family signs the contract on screen.",
                  "The signature is kept with the IP address and the timestamp, to establish who signed and when.",
                  "Every contract carries a unique number, computed from the organisation, the year, the order of arrival and the time slot.",
                ],
              },
              {
                icon: GitBranch,
                title: "Changing a system while it runs",
                points: [
                  "In one year: more than 220 commits and more than 150 versions of the dashboard, while classes kept running.",
                  "Every workflow is versioned; a backup precedes each release and makes it possible to roll back.",
                  "Automated tests on the sensitive parts: Zoom attendance, sending recordings, withdrawing shares.",
                ],
              },
            ]
      }
    />
  );
}
