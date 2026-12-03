import { ProjectPage } from "../components/portfolio/ProjectPage";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for HRV Analysis (aeroprofile.cc/projets/hrv).
 * The composite availability score is the flagship section — it's the strongest
 * data-science story of the project (literature review, z-score model,
 * validation, automated intervals.icu push).
 */
export function ProjectHrvPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const visual = (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="hrv-grad-page" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.5" />
          <stop offset="100%" stopColor="rgb(var(--c-primary))" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M0 65 L60 65 L78 30 L96 100 L114 48 L132 82 L150 65 L210 65 L228 18 L246 112 L264 40 L282 88 L300 65 L360 65 L378 40 L396 95 L414 55 L432 78 L450 65 L510 65 L528 35 L546 100 L564 55 L582 80 L600 65"
        stroke="url(#hrv-grad-page)"
        strokeWidth="1.75"
        fill="none"
      />
    </svg>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://hrv.aeroprofile.cc/"
      repoUrl="https://github.com/loic-123/hrv-analysis"
      visual={visual}
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        {
          src: "/portfolio/shot-hrv.webp",
          alt: fr ? "Page d'accueil de HRV Analysis avec un exemple de test : score de 78 sur 100, statut prêt" : "HRV Analysis home page with a sample test: score of 78 out of 100, status ready",
          width: 1264,
          height: 790,
        },
      ]}
      eyebrow={fr ? "Projet · physiologie & data science" : "Project · physiology & data science"}
      title="HRV Analysis"
      tags={[
        "Python",
        "FastAPI",
        "React",
        "Traitement du signal",
        "Z-scores",
        "Claude API",
        "APScheduler",
      ]}
      tagline={
        fr
          ? "Analyser le système nerveux autonome à partir d'un test orthostatique de variabilité cardiaque, et en dériver un score de disponibilité à l'entraînement validé scientifiquement, poussé chaque jour sur intervals.icu."
          : "Analyse the autonomic nervous system from an orthostatic heart-rate-variability test, and derive a scientifically grounded training-availability score, pushed to intervals.icu every day."
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      Les montres connectées affichent un statut « rouge / vert » chaque matin sans
                      jamais expliquer quelle branche du système nerveux autonome est en cause, ni sur
                      quelles données précises le verdict repose. C'est une boîte noire, et souvent une
                      formule générique non calibrée sur l'individu.
                    </p>
                    <p>
                      Pour un athlète d'endurance, savoir « à quel point mon organisme peut encaisser
                      une séance dure aujourd'hui » a une vraie valeur, à condition que la réponse soit
                      transparente et adaptée à sa propre physiologie.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait l'application",
                body: (
                  <>
                    <p>
                      À partir d'un enregistrement d'intervalles RR (Polar H10, Garmin, Polar Flow,
                      HRV4Training), l'app décompose le signal (domaines temporel, fréquentiel,
                      non-linéaire), calcule les métriques orthostatiques cliniques qu'aucun outil grand
                      public n'expose, classe la fatigue selon la typologie Schmitt en 4 types, et
                      explique le résultat en langage clair via une IA soumise à des garde-fous
                      do-no-harm.
                    </p>
                    <p>
                      Chaque seuil cite un article scientifique publié : c'est un choix assumé de
                      transparence, à l'opposé des scores propriétaires des wearables.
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
                      Wearables show a "red / green" status each morning without ever explaining which
                      branch of the autonomic nervous system is responsible, nor on what data the
                      verdict rests. It's a black box, and often a generic formula not calibrated to the
                      individual.
                    </p>
                    <p>
                      For an endurance athlete, knowing "how much my body can absorb a hard session
                      today" has real value, provided the answer is transparent and tailored to their
                      own physiology.
                    </p>
                  </>
                ),
              },
              {
                title: "What the app does",
                body: (
                  <>
                    <p>
                      From an RR-interval recording (Polar H10, Garmin, Polar Flow, HRV4Training), the
                      app decomposes the signal (time, frequency and non-linear domains), computes the
                      clinical orthostatic metrics no consumer tool exposes, classifies fatigue with the
                      4-type Schmitt typology, and explains the result in plain language through an AI
                      bound by do-no-harm guardrails.
                    </p>
                    <p>
                      Every threshold cites a published paper: a deliberate transparency choice, the
                      opposite of wearables' proprietary scores.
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
                title: "★ Score composite de disponibilité (la pièce maîtresse)",
                body: (
                  <>
                    <p>
                      Au-delà de l'analyse d'un test isolé, l'app calcule un <strong>score quotidien de
                      disponibilité à l'entraînement</strong> qui répond à « aujourd'hui, mon organisme
                      peut-il encaisser une séance dure ? ». Sa conception a commencé par une revue de
                      littérature (Saw 2016 sur la supériorité du subjectif, Plews-Buchheit sur la
                      moyenne glissante de HRV, Impellizzeri sur le rejet de l'ACWR, Schmitt sur la
                      typologie de fatigue).
                    </p>
                    <p>
                      Le score combine quatre blocs, chacun converti en z-score contre la baseline
                      glissante <em>individuelle</em> de l'athlète (jamais des seuils de population) :
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>
                        <strong>Autonome (35%)</strong> : HRV nocturne (rMSSD) + FC de repos, moyennés
                        en un facteur unique pour éviter le double comptage (leur corrélation mesurée
                        est de −0,79), avec un plafond anti-saturation vagale.
                      </li>
                      <li>
                        <strong>Perceptuel (40%)</strong> : fatigue et courbatures, encodées en écart à
                        la moyenne 14 jours, le bloc au poids le plus fort.
                      </li>
                      <li>
                        <strong>Sommeil (15%)</strong> : durée, score et qualité, en pénalité seule.
                      </li>
                      <li>
                        <strong>Test ortho (10%)</strong> : le readiness du test du matin, quand il
                        existe.
                      </li>
                    </ul>
                    <p>
                      Le score final standardise le z-score global contre la distribution des 90
                      derniers jours de l'athlète, ce qui donne une échelle 0-100 où 50 est sa journée
                      médiane. Sur 115 jours de données réelles, il atteint une AUC de 0,91 pour
                      discriminer les jours de fatigue avérée, converge avec le score propriétaire du
                      device tout en restant calculable chaque jour et entièrement auditable ligne à
                      ligne.
                    </p>
                  </>
                ),
              },
              {
                title: "Automatisation de bout en bout",
                body: (
                  <>
                    <p>
                      Le score se calcule et se pousse automatiquement chaque jour sur intervals.icu,
                      sans ouvrir l'application. Un scheduler embarqué (APScheduler) interroge les
                      données wellness plusieurs fois par jour, ne recalcule que lorsque les métriques
                      ont réellement changé (comparaison de hash), et écrit le score dans un champ
                      intervals.icu où il devient graphable dans les tendances de l'athlète.
                    </p>
                  </>
                ),
              },
              {
                title: "Pipeline de traitement du signal",
                body: (
                  <>
                    <p>
                      Correction d'artefacts RR (Lipponen-Tarvainen), analyse fréquentielle par Welch,
                      détection de saturation parasympathique (critique chez les athlètes à FC très
                      basse dont le rMSSD plafonne), baseline personnelle 60 jours avec bandes de
                      normalité, et détection de surmenage non-fonctionnel par effondrement du
                      coefficient de variation.
                    </p>
                  </>
                ),
              },
              {
                title: "Architecture",
                body: (
                  <>
                    <p>
                      Backend FastAPI + SQLAlchemy async + Postgres, pipeline HRV en NumPy/SciPy,
                      interprétation IA en streaming via l'API Claude avec budget mensuel et quota
                      quotidien. Frontend React + Vite. Intégration bidirectionnelle intervals.icu (clé
                      API chiffrée au repos par Fernet). Déploiement Docker + Traefik, CI/CD GitHub
                      Actions, multi-utilisateurs avec profils athlète et coach.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "★ Composite availability score (the centrepiece)",
                body: (
                  <>
                    <p>
                      Beyond analysing a single test, the app computes a <strong>daily
                      training-availability score</strong> answering "can my body absorb a hard session
                      today?". Its design started with a literature review (Saw 2016 on the primacy of
                      subjective measures, Plews-Buchheit on the rolling HRV average, Impellizzeri on
                      rejecting ACWR, Schmitt on the fatigue typology).
                    </p>
                    <p>
                      The score combines four blocks, each converted to a z-score against the athlete's
                      <em> individual</em> rolling baseline (never population thresholds):
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>
                        <strong>Autonomic (35%)</strong>: nocturnal HRV (rMSSD) + resting HR, averaged
                        into a single factor to avoid double-counting (their measured correlation is
                        −0.79), with a vagal-saturation cap.
                      </li>
                      <li>
                        <strong>Perceptual (40%)</strong>: fatigue and soreness, encoded as deviation
                        from the 14-day mean, the highest-weighted block.
                      </li>
                      <li>
                        <strong>Sleep (15%)</strong>: duration, score and quality, penalty-only.
                      </li>
                      <li>
                        <strong>Ortho test (10%)</strong>: the morning test's readiness, when present.
                      </li>
                    </ul>
                    <p>
                      The final score standardises the global z-score against the athlete's last 90
                      days, giving a 0-100 scale where 50 is their median day. On 115 days of real data
                      it reaches an AUC of 0.91 for discriminating days of proven fatigue, converges with
                      the device's proprietary score while remaining computable every day and auditable
                      line by line.
                    </p>
                  </>
                ),
              },
              {
                title: "End-to-end automation",
                body: (
                  <>
                    <p>
                      The score computes and pushes to intervals.icu automatically every day, without
                      opening the app. An embedded scheduler (APScheduler) polls the wellness data
                      several times a day, recomputes only when the metrics actually changed (hash
                      comparison), and writes the score to an intervals.icu field where it becomes
                      graphable in the athlete's trends.
                    </p>
                  </>
                ),
              },
              {
                title: "Signal-processing pipeline",
                body: (
                  <>
                    <p>
                      RR artefact correction (Lipponen-Tarvainen), Welch frequency analysis,
                      parasympathetic-saturation detection (critical for very-low-HR athletes whose
                      rMSSD plateaus), a 60-day personal baseline with normality bands, and
                      non-functional-overreaching detection via CV collapse.
                    </p>
                  </>
                ),
              },
              {
                title: "Architecture",
                body: (
                  <>
                    <p>
                      FastAPI + async SQLAlchemy + Postgres backend, HRV pipeline in NumPy/SciPy,
                      streaming AI interpretation via the Claude API with a monthly budget and daily
                      quota. React + Vite frontend. Bidirectional intervals.icu integration (API key
                      encrypted at rest with Fernet). Docker + Traefik deployment, GitHub Actions CI/CD,
                      multi-user with athlete and coach profiles.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
