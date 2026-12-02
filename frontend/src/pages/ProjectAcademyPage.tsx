import { ProjectPage } from "../components/portfolio/ProjectPage";
import { FlightAccent } from "../components/portfolio/accents";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for AeroJeune Academy (aeroprofile.cc/projets/academy).
 * The flagship: a paid B2C learning product built and run solo. Repo is
 * private (it holds the business's operations), so the CTA points to the
 * live product. Brand rule from the product repo: figures about the live
 * classes (pass rate, students taught) are never attributed to the app.
 */
export function ProjectAcademyPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const shot = (file: string, altFr: string, altEn: string) => ({
    src: `/portfolio/${file}.webp`,
    alt: fr ? altFr : altEn,
    width: 540,
    height: 960,
  });

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://academy.aerojeune.fr/"
      visual={<FlightAccent />}
      eyebrow={fr ? "Projet · e-learning gamifié" : "Project · gamified e-learning"}
      title="AeroJeune Academy"
      tags={["React 19", "TypeScript", "FastAPI", "PostgreSQL + pgvector", "Claude (RAG)", "Stripe", "PWA", "Android (TWA)", "Docker"]}
      tagline={
        fr
          ? "« Le Duolingo du BIA » : une application d'apprentissage gamifiée pour préparer le brevet d'initiation aéronautique dès 13 ans. Conçue, développée et exploitée en solo, en production sur le web et sur Google Play, avec abonnement payant."
          : "\"Duolingo for the BIA\": a gamified learning app to prepare the French aviation initiation certificate from age 13. Designed, built and run solo, live on the web and on Google Play, with a paid subscription."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception produit et développement, en solo" },
              { label: "Période", value: "Depuis septembre 2026" },
              { label: "Contexte", value: "AeroJeune, l'entreprise que j'ai co-fondée en 2024" },
              { label: "Statut", value: "En production : web, PWA et Google Play (36 pays)" },
            ]
          : [
              { label: "Role", value: "Product design and development, solo" },
              { label: "Period", value: "Since September 2026" },
              { label: "Context", value: "AeroJeune, the company I co-founded in 2024" },
              { label: "Status", value: "In production: web, PWA and Google Play (36 countries)" },
            ]
      }
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        shot("academy-seance", "Écran d'accueil : la séance du jour et la progression par matière", "Home screen: today's session and progress per subject"),
        shot("academy-qcm", "Question de QCM corrigée avec son explication", "A corrected quiz question with its explanation"),
        shot("academy-simulateur", "Simulateur d'instruments : l'horizon artificiel", "Instrument simulator: the attitude indicator"),
        shot("academy-tuteur", "Tuteur IA répondant à une question de cours", "The AI tutor answering a course question"),
      ]}
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      AeroJeune prépare des collégiens et lycéens au BIA, le brevet d'initiation aéronautique,
                      avec des cours en direct en petit groupe. Le format fonctionne, mais il ne passe pas à
                      l'échelle : nous avons reçu 262 candidatures pour 163 places.
                    </p>
                    <p>
                      Restait donc une centaine d'élèves motivés sans solution, et un constat : les annales du
                      BIA sont publiques, mais brutes, sans explication ni progression, et consultées sur un
                      téléphone entre deux cours par des élèves de 13 à 17 ans.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait l'application",
                body: (
                  <>
                    <p>
                      Une séance par jour, d'une vingtaine de minutes : on lit une leçon courte, puis on
                      s'entraîne sur de vraies questions d'examen. Le programme complet tient en 202 leçons sur
                      6 matières, avec 51 vidéos, 21 objets 3D et un simulateur d'instruments de bord.
                    </p>
                    <p>
                      La banque de questions réunit 1 824 questions d'annales (2015 à 2026) et 479 questions
                      rédigées par l'équipe pour les leçons que les annales couvrent mal. S'y ajoutent un examen
                      blanc chronométré, un tuteur IA qui répond à partir du cours, et une couche de jeu
                      empruntée aux applications de langues : points d'expérience, grades, brevets, équipages et
                      défis entre élèves.
                    </p>
                    <p>
                      Le modèle est freemium : une partie des leçons est en accès libre, l'abonnement ouvre le
                      reste. L'application est installable (PWA) et publiée sur Google Play.
                    </p>
                  </>
                ),
              },
              {
                title: "Résultats",
                body: (
                  <>
                    <p>
                      Plus de 250 apprenants actifs chaque semaine et plus de 25 000 réponses aux quiz. La
                      première version a été définie et développée en trois semaines ; depuis, chaque amélioration part en production dès que les tests passent.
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
                      AeroJeune prepares secondary-school students for the BIA, the French aviation initiation
                      certificate, with live small-group classes. The format works, but it does not scale: we received 262 applications for 163 seats.
                    </p>
                    <p>
                      That left around a hundred motivated students with no solution, and one observation: past
                      BIA papers are public, but raw, with no explanations and no progression, and they are read
                      on a phone between two lessons by students aged 13 to 17.
                    </p>
                  </>
                ),
              },
              {
                title: "What the app does",
                body: (
                  <>
                    <p>
                      One session a day, about twenty minutes: read a short lesson, then practise on real exam
                      questions. The full syllabus is covered in 202 lessons across 6 subjects, with 51 videos,
                      21 3D objects and a flight-instrument simulator.
                    </p>
                    <p>
                      The question bank holds 1,824 past-paper questions (2015 to 2026) plus 479 questions
                      written by the team for lessons the past papers cover poorly. On top: a timed mock exam,
                      an AI tutor that answers from the course, and a game layer borrowed from language apps:
                      experience points, ranks, badges, crews and challenges between students.
                    </p>
                    <p>
                      The model is freemium: some lessons are free, the subscription unlocks the rest. The app
                      is installable (PWA) and published on Google Play.
                    </p>
                  </>
                ),
              },
              {
                title: "Results",
                body: (
                  <>
                    <p>
                      More than 250 weekly active learners and more than 25,000 quiz answers. The first version
                      was defined and built in three weeks; since then, every improvement goes to production as soon as the tests pass.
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
                title: "Un tuteur IA qui ne peut pas inventer ses sources",
                body: (
                  <>
                    <p>
                      Le tuteur est un RAG d'environ 200 lignes, sans framework, sur PostgreSQL et pgvector. Si
                      aucun passage du cours ne passe le seuil de distance, la demande est refusée localement,
                      sans appel au modèle et donc sans coût. Les sources affichées à l'élève sont celles des
                      extraits retrouvés, jamais celles que le modèle écrit dans sa réponse.
                    </p>
                    <p>
                      Un quota et un coupe-circuit global bornent la dépense : le pire scénario de
                      coût est connu à l'avance.
                    </p>
                  </>
                ),
              },
              {
                title: "Un jeu que le serveur arbitre",
                body: (
                  <>
                    <p>
                      Les défis entre élèves et les batailles d'équipage sont arbitrés côté serveur : le client
                      affiche, il ne décide ni du score ni du vainqueur. Les batailles se jouent en différé, ce
                      qui évite d'exiger deux adolescents connectés au même instant.
                    </p>
                    <p>
                      Comme les utilisateurs sont mineurs, le signalement et le blocage entre élèves font partie du produit.
                    </p>
                  </>
                ),
              },
              {
                title: "Qualité et mise en production",
                body: (
                  <>
                    <p>
                      Plusieurs milliers de tests automatisés couvrent l'API et l'interface. L'intégration
                      continue enchaîne lint, typage, tests, un aller-retour complet des migrations de base de
                      données, la validation du contenu pédagogique, puis des déploiements et des retours
                      arrière simulés.
                    </p>
                    <p>
                      Un push sur la branche principale déploie dès que la CI est verte. Les images sont
                      construites en CI, jamais sur le serveur, et les fenêtres de déploiement évitent les
                      horaires des cours en direct.
                    </p>
                  </>
                ),
              },
              {
                title: "Conformité pensée pour des mineurs",
                body: (
                  <>
                    <p>
                      Âge minimum de 13 ans, accord parental en dessous de 15 ans, connexion sans mot de passe
                      (lien par email ou Google), registre des traitements et analyse d'impact RGPD documentés. L'application Android ne vend rien : toute offre s'efface quand l'app tourne dans
                      le conteneur Play.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "An AI tutor that cannot invent its sources",
                body: (
                  <>
                    <p>
                      The tutor is a RAG of about 200 lines, with no framework, on PostgreSQL and pgvector. If
                      no passage of the course passes the distance threshold, the request is refused locally,
                      with no model call and therefore no cost. The sources shown to the student are those of
                      the retrieved excerpts, never the ones the model writes in its answer.
                    </p>
                    <p>
                      A quota and a global kill switch cap the spend: the worst-case cost is known
                      in advance.
                    </p>
                  </>
                ),
              },
              {
                title: "A game refereed by the server",
                body: (
                  <>
                    <p>
                      Challenges between students and crew battles are refereed server-side: the client
                      displays, it decides neither the score nor the winner. Battles are asynchronous, which
                      avoids requiring two teenagers online at the same moment.
                    </p>
                    <p>
                      Because the users are minors, reporting and blocking between students are part of the product.
                    </p>
                  </>
                ),
              },
              {
                title: "Quality and release",
                body: (
                  <>
                    <p>
                      Several thousand automated tests cover the API and the interface. Continuous integration
                      chains linting, type checking, tests, a full up-and-down run of the database migrations,
                      validation of the teaching content, then simulated deployments and rollbacks.
                    </p>
                    <p>
                      A push to the main branch deploys as soon as CI is green. Images are built in CI, never
                      on the server, and deployment windows avoid the live-class schedule.
                    </p>
                  </>
                ),
              },
              {
                title: "Compliance designed for minors",
                body: (
                  <>
                    <p>
                      Minimum age of 13, parental consent under 15, passwordless sign-in (email link or
                      Google), a documented GDPR processing register and impact assessment. The Android app
                      sells nothing: every offer disappears when the app runs inside the Play container.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
