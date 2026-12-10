import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import {
  GttrDemoShot,
  GttrHero,
  GttrPipeline,
  GttrPlatformShots,
  GttrScores,
  GttrStations,
} from "../components/portfolio/GttrFigures";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for Get to the Root (/projets/get-to-the-root): a
 * science-only hair loss fact-checker, prototype of group 10 at the HEC Paris
 * x L'Oréal Dermatological Beauty bootcamp (brand: Vichy Dercos). Team of
 * nine; Loïc built the prototype. Public site, private repository.
 *
 * The page wears the product's design (theme "gttr" in index.css, visuals in
 * GttrFigures). It must keep saying two things plainly: this is a student
 * prototype, not an official Vichy service, and the fact-checks are drafts
 * until a dermatologist signs them.
 */
export function ProjectGetToTheRootPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir le site" : "Open the site"}
      appUrl="https://gettotheroot.fr/"
      hero={<GttrHero fr={fr} />}
      eyebrow={fr ? "Projet · bootcamp HEC Paris × L'Oréal" : "Project · HEC Paris × L'Oréal bootcamp"}
      title="Get to the Root"
      tags={["FastAPI", "React", "TypeScript", "Tailwind", "Claude Haiku + Sonnet", "fastembed (ONNX)", "Docker", "GitHub Actions"]}
      tagline={
        fr
          ? "Un vérificateur d'affirmations sur la chute de cheveux, fondé uniquement sur des études publiées."
          : "A hair loss fact-checker built only on published studies."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Conception et développement du prototype\u00a0: application, chaîne de réponse, évaluation, mise en ligne" },
              { label: "Période", value: "Décembre 2026, en équipe de 9" },
              { label: "Contexte", value: "Bootcamp HEC Paris × L'Oréal Dermatological Beauty, marque Vichy Dercos" },
              { label: "État", value: "Prototype en ligne\u00a0; fiches en attente de relecture par un dermatologue" },
            ]
          : [
              { label: "Role", value: "Design and build of the prototype: app, answer pipeline, evaluation, deployment" },
              { label: "Period", value: "December 2026, team of 9" },
              { label: "Context", value: "HEC Paris × L'Oréal Dermatological Beauty bootcamp, brand Vichy Dercos" },
              { label: "Status", value: "Prototype online; fact-checks awaiting review by a dermatologist" },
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
                      Sur les réseaux, les affirmations sur la chute de cheveux circulent plus vite que les
                      études&nbsp;: une huile qui regarnirait les golfes en trente jours, un lavage quotidien qui
                      ferait tomber les cheveux. La personne qui regarde la vidéo n'a ni le temps ni les moyens
                      de vérifier.
                    </p>
                    <p>
                      Les assistants d'achat répondent à une autre question&nbsp;: ils aident à choisir un produit.
                      Get to the Root aide à comprendre ce qui est vrai. C'est notre réponse au défi
                      «&nbsp;accompagnement et éducation personnalisés&nbsp;» du bootcamp.
                    </p>
                  </>
                ),
              },
              {
                title: "Une réponse là où la question se pose",
                body: (
                  <>
                    <p>
                      Le principe&nbsp;: personne n'installe d'application. Sous la vidéo, on tague @gettotheroot en
                      commentaire, et un compte répond en quelques secondes avec quatre éléments&nbsp;: un verdict, la
                      solidité des preuves, une ou deux sources publiées et une étape suivante.
                    </p>
                    <p>
                      La réponse est rédigée par une IA, mais uniquement à partir d'une bibliothèque fermée de
                      vérifications, construite sur des études publiées. Quatre verdicts sont possibles&nbsp;: fondé
                      scientifiquement, à nuancer, recherche en cours, infondé.
                    </p>
                    <p>
                      Le prototype rejoue ce parcours dans un fil social simulé, annoncé comme tel, puis ouvre le
                      capot&nbsp;: on voit ce que le système a lu, la fiche qu'il a retenue et pourquoi.
                    </p>
                  </>
                ),
                figure: <GttrDemoShot fr />,
              },
              {
                title: "Derrière le commentaire, une plateforme",
                body: (
                  <>
                    <p>
                      Le commentaire est la porte d'entrée. Il mène au Lab, l'accueil de la plateforme&nbsp;: un
                      laboratoire blanc et rouge, en vue large, avec trois postes. Choisir un poste fait avancer
                      la vue vers lui, jusqu'au gros plan qui ouvre l'espace.
                    </p>
                    <p>
                      Vérifier est un chatbot sur la même bibliothèque. La science l'expose fiche par fiche.
                      MyRoots situe un cas personnel en une minute. Le tout en français et en anglais, sur
                      ordinateur comme sur téléphone.
                    </p>
                  </>
                ),
                figure: <GttrStations fr />,
              },
              {
                title: "Un travail d'équipe, et ma part",
                body: (
                  <>
                    <p>
                      Get to the Root est le projet du groupe 10, neuf étudiants, préparé pour le pitch final du
                      11 décembre 2026. Le positionnement, la marque et le pitch sont un travail collectif.
                    </p>
                    <p>
                      Ma part est le prototype, de la première ligne à la mise en ligne&nbsp;: l'application, la
                      chaîne de réponse, l'outillage qui vérifie chaque source, l'évaluation et le déploiement.
                    </p>
                    <p>
                      Ce n'est pas un service officiel de Vichy. C'est un prototype étudiant, qui donne une
                      information éducative et jamais un diagnostic médical.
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
                      On social media, claims about hair loss travel faster than studies: an oil that regrows a
                      hairline in thirty days, daily washing that makes hair fall out. The person watching the
                      video has neither the time nor the means to check.
                    </p>
                    <p>
                      Shopping assistants answer a different question: they help you choose a product. Get to
                      the Root helps you understand what is true. It is our answer to the bootcamp's
                      "personalized support and education" challenge.
                    </p>
                  </>
                ),
              },
              {
                title: "An answer where the question comes up",
                body: (
                  <>
                    <p>
                      The idea: nobody installs an app. Under the video, you tag @gettotheroot in the comments,
                      and an account replies in a few seconds with four things: a verdict, how solid the
                      evidence is, one or two published sources and a next step.
                    </p>
                    <p>
                      The reply is written by an AI, but only from a closed library of fact-checks built on
                      published studies. There are four possible verdicts: rooted in science, context matters,
                      still researching, uprooted.
                    </p>
                    <p>
                      The prototype replays this journey in a social feed that is simulated and labelled as
                      such, then lifts the hood: you see what the system read, the card it used and why.
                    </p>
                  </>
                ),
                figure: <GttrDemoShot fr={false} />,
              },
              {
                title: "Behind the comment, a platform",
                body: (
                  <>
                    <p>
                      The comment is the way in. It leads to the Lab, the home of the platform: a white and red
                      laboratory in a wide view, with three stations. Choosing a station moves the view towards
                      it, up to the close-up that opens the space.
                    </p>
                    <p>
                      Fact-check is a chatbot on the same library. The science lays it out card by card. MyRoots
                      places a personal situation in one minute. All of it in English and French, on desktop and
                      on a phone.
                    </p>
                  </>
                ),
                figure: <GttrStations fr={false} />,
              },
              {
                title: "A team project, and my part",
                body: (
                  <>
                    <p>
                      Get to the Root is the project of group 10, nine students, prepared for the final pitch of
                      11 December 2026. The positioning, the brand and the pitch are collective work.
                    </p>
                    <p>
                      My part is the prototype, from the first line to going live: the app, the answer pipeline,
                      the tooling that verifies every source, the evaluation and the deployment.
                    </p>
                    <p>
                      It is not an official Vichy service. It is a student prototype, which gives educational
                      information and never a medical diagnosis.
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
                title: "Un verdict ne peut pas être inventé",
                body: (
                  <>
                    <p>
                      Le choix d'architecture central&nbsp;: le modèle de langage n'écrit jamais le verdict. Il lit
                      l'affirmation, choisit la fiche et formule deux phrases. Le verdict, le niveau de preuve,
                      les sources et l'étape suivante sont copiés depuis la fiche par du code.
                    </p>
                    <p>
                      Deux modèles Claude se partagent le travail&nbsp;: un petit, rapide, pour extraire
                      l'affirmation, un second pour rédiger. La recherche tourne en local sur le serveur, avec
                      un modèle d'embeddings compact exécuté en ONNX&nbsp;: l'image Docker pèse environ 0,5 Go au lieu
                      de 3, ce qui compte sur un serveur partagé.
                    </p>
                  </>
                ),
                figure: <GttrPipeline fr />,
              },
              {
                title: "Savoir dire «\u00a0on ne sait pas\u00a0»",
                body: (
                  <>
                    <p>
                      Une affirmation qui ne ressemble à aucune fiche ne reçoit pas de réponse improvisée&nbsp;: sous
                      le seuil de proximité, le système répond qu'il n'a pas encore d'information validée sur le
                      sujet.
                    </p>
                    <p>
                      Certaines situations ne reçoivent jamais de verdict&nbsp;: chute brutale ou par plaques,
                      douleur ou cicatrices du cuir chevelu, enfant, chimiothérapie, grossesse. Elles
                      déclenchent un seul message fixe, «&nbsp;consultez un médecin&nbsp;», repéré à la fois par le modèle
                      et par des règles de mots-clés indépendantes.
                    </p>
                  </>
                ),
              },
              {
                title: "Une bibliothèque fermée, sourcée, encore en brouillon",
                body: (
                  <>
                    <p>
                      47 fiches et 160 sources publiées&nbsp;: des résumés PubMed et des pages de l'American Academy
                      of Dermatology. Pour chaque source, l'extrait réellement téléchargé est conservé, et un
                      script vérifie que l'identifiant PubMed existe, que le titre et l'année correspondent. Une
                      source non vérifiée n'est jamais utilisée par le chatbot.
                    </p>
                    <p>
                      La répartition dit quelque chose du sujet&nbsp;: 23 fiches «&nbsp;à nuancer&nbsp;», 16 «&nbsp;recherche en
                      cours&nbsp;», 5 «&nbsp;fondées&nbsp;», 3 «&nbsp;infondées&nbsp;». La plupart des affirmations ne sont ni vraies ni
                      fausses.
                    </p>
                    <p>
                      Toutes les fiches gardent le statut de brouillon tant qu'un dermatologue ne les a pas
                      signées. C'est la principale limite du prototype, et elle est écrite telle quelle.
                    </p>
                  </>
                ),
                figure: <GttrPlatformShots fr />,
              },
              {
                title: "Une fiabilité mesurée, des limites écrites",
                body: (
                  <>
                    <p>
                      Un jeu de 75 affirmations passe dans la vraie chaîne, et le panneau «&nbsp;Fiabilité&nbsp;» du site
                      n'affiche que le résultat de ce passage, rien d'autre.
                    </p>
                    <p>
                      Chaque réponse est aussi relue par un modèle séparé, qui vérifie que tout ce qu'elle
                      affirme figure dans la fiche citée (61 sur 61), et chaque citation est contrôlée&nbsp;: elle
                      doit appartenir à la fiche et avoir un extrait vérifié (61 sur 61).
                    </p>
                  </>
                ),
                figure: <GttrScores fr />,
              },
              {
                title: "Tenir pendant une démonstration publique",
                body: (
                  <>
                    <p>
                      Une démonstration devant un jury ne doit dépendre ni du wifi ni d'une API. Les trois reels
                      partent toujours en direct&nbsp;; si aucun verdict n'est arrivé au bout de 6 secondes, le
                      résultat d'un vrai passage précédent est rejoué et signalé comme tel.
                    </p>
                    <p>
                      Un site public qui appelle un modèle se protège&nbsp;: limite de débit par adresse, plafond de
                      dépense par jour, longueur des questions bornée. Le journal garde l'affirmation
                      normalisée, l'issue et la latence, jamais l'adresse IP ni le texte brut.
                    </p>
                    <p>
                      Côté exploitation&nbsp;: un conteneur derrière Traefik sur un serveur partagé, une image
                      construite par GitHub Actions, et 57 tests qui tournent sans appeler de modèle.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "A verdict cannot be made up",
                body: (
                  <>
                    <p>
                      The central design choice: the language model never writes the verdict. It reads the
                      claim, picks the card and words two sentences. The verdict, the evidence level, the
                      sources and the next step are copied from the card by code.
                    </p>
                    <p>
                      Two Claude models share the work: a small, fast one to extract the claim, a second one to
                      write. Search runs locally on the server, with a compact embedding model executed in ONNX:
                      the Docker image weighs about 0.5 GB instead of 3, which matters on a shared server.
                    </p>
                  </>
                ),
                figure: <GttrPipeline fr={false} />,
              },
              {
                title: "Knowing how to say \"we don't know\"",
                body: (
                  <>
                    <p>
                      A claim that matches no card does not get an improvised answer: under the similarity
                      threshold, the system replies that it has no validated information on the subject yet.
                    </p>
                    <p>
                      Some situations never get a verdict: sudden or patchy loss, scalp pain or scarring, a
                      child, chemotherapy, pregnancy. They trigger one fixed message, "see a doctor", caught
                      both by the model and by independent keyword rules.
                    </p>
                  </>
                ),
              },
              {
                title: "A closed, sourced library, still in draft",
                body: (
                  <>
                    <p>
                      47 cards and 160 published sources: PubMed abstracts and pages of the American Academy of
                      Dermatology. For each source, the excerpt actually downloaded is kept, and a script checks
                      that the PubMed identifier resolves and that the title and year match. An unverified
                      source is never used by the chatbot.
                    </p>
                    <p>
                      The split says something about the subject: 23 cards "context matters", 16 "still
                      researching", 5 "rooted", 3 "uprooted". Most claims are neither true nor false.
                    </p>
                    <p>
                      Every card keeps the draft status until a dermatologist signs it. That is the main limit
                      of the prototype, and it is written down as such.
                    </p>
                  </>
                ),
                figure: <GttrPlatformShots fr={false} />,
              },
              {
                title: "Reliability measured, limits written down",
                body: (
                  <>
                    <p>
                      A set of 75 claims goes through the real pipeline, and the site's "Reliability" panel
                      displays the result of that run and nothing else.
                    </p>
                    <p>
                      Each reply is also read by a separate model, which checks that everything it states is in
                      the cited card (61 of 61), and each citation is checked: it must belong to the card and
                      have a verified excerpt (61 of 61).
                    </p>
                  </>
                ),
                figure: <GttrScores fr={false} />,
              },
              {
                title: "Holding up during a public demo",
                body: (
                  <>
                    <p>
                      A demo in front of a jury must depend neither on the wifi nor on an API. The three reels
                      always run live first; if no verdict has arrived after 6 seconds, the result of an earlier
                      real run is replayed and labelled as such.
                    </p>
                    <p>
                      A public site that calls a model protects itself: a rate limit per address, a daily
                      spending cap, a bounded question length. The log keeps the normalised claim, the outcome
                      and the latency, never the IP address or the raw text.
                    </p>
                    <p>
                      On the operations side: one container behind Traefik on a shared server, an image built by
                      GitHub Actions, and 57 tests that run without calling a model.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
