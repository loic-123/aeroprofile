import { ProjectPage } from "../components/portfolio/ProjectPage";
import { StrengthAccent } from "../components/portfolio/accents";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for Force Max (aeroprofile.cc/projets/force-max).
 * An offline-first PWA that replaces a coach's Excel strength programme.
 * Accounts are invitation-only and the repo is private, so there is no
 * public link: the page shows an access note instead of a CTA.
 */
export function ProjectForceMaxPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Application en production, accès sur invitation" : "Live application, invitation only"}
      visual={<StrengthAccent />}
      eyebrow={fr ? "Projet · PWA hors-ligne" : "Project · offline-first PWA"}
      title="Force Max"
      tags={["TypeScript", "React 19", "Hono", "SQLite (Drizzle)", "PWA", "IndexedDB", "Vitest", "Docker"]}
      tagline={
        fr
          ? "Une application mobile, utilisable sans réseau, qui remplace le classeur Excel d'un programme de musculation : elle dit quoi faire à chaque séance, enregistre charges, répétitions et effort perçu en quelques gestes, et calcule la consigne suivante exactement comme le classeur."
          : "A mobile app, usable with no network, that replaces the Excel workbook of a strength programme: it says what to do at each session, logs load, reps and perceived effort in a few taps, and computes the next target exactly like the workbook."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Cadrage produit et développement, en solo" },
              { label: "Période", value: "Octobre et novembre 2026" },
              { label: "Utilisateurs", value: "Des athlètes invités par leur coach, et le coach lui-même" },
              { label: "Vérification", value: "841 633 valeurs comparées à l'Excel, 0 écart" },
            ]
          : [
              { label: "Role", value: "Product scoping and development, solo" },
              { label: "Period", value: "October and November 2026" },
              { label: "Users", value: "Athletes invited by their coach, and the coach himself" },
              { label: "Verification", value: "841,633 values compared with the Excel, 0 differences" },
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
                      Mon coach m'a transmis son programme de musculation sous forme de classeur Excel. Le
                      classeur est bon : il prescrit chaque séance et ajuste la suivante selon ce qui a été
                      réalisé. Mais il est pénible à utiliser à la salle, sur un téléphone, entre deux séries,
                      souvent sans réseau.
                    </p>
                    <p>
                      La contrainte était donc double : rendre la saisie quasi instantanée, et ne rien changer
                      à la logique du coach. Une application qui donnerait une consigne différente de son
                      classeur, même d'un demi-kilo, perdrait sa confiance.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait Force Max",
                body: (
                  <>
                    <p>
                      À la salle, l'application affiche la séance du jour : exercices dans l'ordre, séries,
                      répétitions cibles, charges d'échauffement et de travail, temps de récupération avec
                      minuteur, et une animation de chaque mouvement. On saisit charge, répétitions et effort
                      perçu (RPE) en quelques gestes, et la consigne de la séance suivante se calcule
                      aussitôt.
                    </p>
                    <p>
                      Tout fonctionne sans réseau : la séance se fait hors-ligne et se synchronise au retour.
                      Le coach dispose de son propre espace pour inviter ses athlètes, régler leurs paramètres
                      et répondre sous leurs séances. Chaque séance peut être envoyée vers intervals.icu, où
                      elle fusionne avec l'activité enregistrée par la montre, et publiée sur Strava.
                    </p>
                  </>
                ),
              },
              {
                title: "La règle du projet : le classeur fait foi",
                body: (
                  <>
                    <p>
                      Toute règle de calcul vient du classeur, documenté formule par formule. Un écart
                      volontaire passe par une décision écrite : le projet en compte 28, chacune avec sa
                      raison. C'est ce journal, plus que le code, qui permet de reprendre le produit des mois
                      plus tard sans redécouvrir pourquoi les choses sont ainsi.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The problem",
                body: (
                  <>
                    <p>
                      My coach handed me his strength programme as an Excel workbook. The workbook is good: it
                      prescribes each session and adjusts the next one based on what was actually done. But it
                      is painful to use at the gym, on a phone, between two sets, often with no network.
                    </p>
                    <p>
                      So the constraint was twofold: make logging nearly instant, and change nothing in the
                      coach's logic. An app that gave a different target from his workbook, even by half a
                      kilo, would lose his trust.
                    </p>
                  </>
                ),
              },
              {
                title: "What Force Max does",
                body: (
                  <>
                    <p>
                      At the gym, the app shows today's session: exercises in order, sets, target reps, warm-up
                      and working loads, rest times with a timer, and an animation of each movement. You log
                      load, reps and perceived effort (RPE) in a few taps, and the next session's target is
                      computed right away.
                    </p>
                    <p>
                      Everything works with no network: the session runs offline and syncs when the connection
                      returns. The coach has his own space to invite athletes, tune their parameters and reply
                      under their sessions. Each session can be sent to intervals.icu, where it merges with the
                      activity recorded by the watch, and published to Strava.
                    </p>
                  </>
                ),
              },
              {
                title: "The project's rule: the workbook is the source of truth",
                body: (
                  <>
                    <p>
                      Every calculation rule comes from the workbook, documented formula by formula. A
                      deliberate deviation goes through a written decision: the project has 28 of them, each
                      with its reason. That log, more than the code, is what makes it possible to pick the
                      product up months later without rediscovering why things are the way they are.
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
                title: "Un seul moteur de règles, prouvé contre l'Excel",
                body: (
                  <>
                    <p>
                      Les règles vivent dans un unique module en TypeScript pur, sans dépendance, importé à la
                      fois par l'application et par le serveur, et couvert à 100 % par les tests.
                    </p>
                    <p>
                      Pour prouver qu'il reproduit le classeur, un harnais de concordance génère des scénarios
                      d'entraînement, les fait recalculer par le vrai classeur dans LibreOffice sans interface,
                      puis compare chaque valeur à celle du moteur. Résultat du dernier rapport : 300
                      scénarios, 12 009 séances, 841 633 valeurs comparées, 0 écart. Le harnais vérifie aussi
                      que toutes les consignes, alertes et phases possibles ont été rencontrées au moins une
                      fois, et il est relancé à chaque modification du moteur.
                    </p>
                  </>
                ),
              },
              {
                title: "Hors-ligne d'abord",
                body: (
                  <>
                    <p>
                      La saisie est écrite localement dans IndexedDB, placée dans une file d'envoi, puis
                      synchronisée par des opérations idempotentes : rejouer deux fois le même envoi ne crée
                      pas de doublon. Comme le moteur tourne aussi dans le navigateur, la consigne suivante
                      s'affiche sans attendre le serveur.
                    </p>
                  </>
                ),
              },
              {
                title: "Une petite application exploitée sérieusement",
                body: (
                  <>
                    <p>
                      API Hono sur SQLite, contrats partagés et validés entre l'API et l'interface, mots de
                      passe hachés avec argon2id, jetons Strava chiffrés en base. L'intégration continue
                      rejoue exactement les commandes disponibles en local (lint, types, tests, build et
                      concordance) ; le déploiement se fait par image Docker derrière Traefik, avec retour
                      arrière automatique si le contrôle de santé échoue.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "A single rules engine, proven against the Excel",
                body: (
                  <>
                    <p>
                      The rules live in one pure TypeScript module, with no dependencies, imported by both the
                      app and the server, and covered 100% by tests.
                    </p>
                    <p>
                      To prove it reproduces the workbook, a concordance harness generates training scenarios,
                      has the real workbook recompute them in headless LibreOffice, then compares every value
                      with the engine's. Result of the latest report: 300 scenarios, 12,009 sessions, 841,633
                      values compared, 0 differences. The harness also checks that every possible instruction,
                      alert and phase was met at least once, and it is re-run on every change to the engine.
                    </p>
                  </>
                ),
              },
              {
                title: "Offline first",
                body: (
                  <>
                    <p>
                      Entries are written locally to IndexedDB, placed in a send queue, then synced through
                      idempotent operations: replaying the same send twice does not create a duplicate. Because
                      the engine also runs in the browser, the next target appears without waiting for the
                      server.
                    </p>
                  </>
                ),
              },
              {
                title: "A small app, run seriously",
                body: (
                  <>
                    <p>
                      A Hono API on SQLite, shared and validated contracts between the API and the interface,
                      passwords hashed with argon2id, Strava tokens encrypted at rest. Continuous integration
                      replays exactly the commands available locally (lint, types, tests, build and
                      concordance); deployment is a Docker image behind Traefik, with automatic rollback if
                      the health check fails.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
