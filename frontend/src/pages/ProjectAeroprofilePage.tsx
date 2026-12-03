import { ProjectPage } from "../components/portfolio/ProjectPage";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for AeroProfile (aeroprofile.cc/projets/aeroprofile).
 * Content is inline (not i18n-keyed) to keep the rich technical prose readable
 * and easy to iterate ; the surrounding chrome is translated.
 */
export function ProjectAeroprofilePage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  const visual = (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="ap-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="0" />
          <stop offset="50%" stopColor="rgb(var(--c-primary))" stopOpacity="0.9" />
          <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {[28, 52, 76, 100].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} Q150 ${y - 14 + i * 5} 300 ${y - 6 + i * 3} T600 ${y - 10 + i * 4}`}
          stroke="url(#ap-grad)"
          strokeWidth="1.5"
          fill="none"
          opacity={0.4 + i * 0.14}
        />
      ))}
    </svg>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://app.aeroprofile.cc/"
      repoUrl="https://github.com/loic-123/aeroprofile"
      visual={visual}
      shotsHeading={fr ? "Aperçu de l'application" : "App preview"}
      shots={[
        {
          src: "/portfolio/shot-aeroprofile.webp",
          alt: fr ? "Page d'accueil d'AeroProfile avec un exemple d'analyse : CdA de 0,284 m² et son intervalle de confiance" : "AeroProfile home page with a sample analysis: CdA of 0.284 m² and its confidence interval",
          width: 1264,
          height: 790,
        },
      ]}
      eyebrow={fr ? "Projet · aérodynamique cycliste" : "Project · cycling aerodynamics"}
      title="AeroProfile"
      tags={["Python", "FastAPI", "React", "SciPy", "Inférence bayésienne", "Problème inverse", "Docker"]}
      tagline={
        fr
          ? "Estimer le CdA (coefficient de traînée aérodynamique) d'un cycliste à partir de n'importe quelle sortie, sans vélodrome ni capteur dédié. Un simple fichier .fit suffit."
          : "Estimate a cyclist's CdA (aerodynamic drag area) from any ride, with no velodrome and no dedicated sensor. A single .fit file is enough."
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      À vitesse élevée, la traînée aérodynamique devient de loin la principale
                      résistance à vaincre en cyclisme. Le paramètre qui la résume, le CdA, pèse autant
                      que la puissance sur la vitesse finale : à watts égaux, la position du cycliste
                      fait toute la différence.
                    </p>
                    <p>
                      Le mesurer demande normalement un vélodrome, un protocole contraignant, ou un
                      capteur embarqué coûteux. Inaccessible pour l'immense majorité des cyclistes.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait AeroProfile",
                body: (
                  <>
                    <p>
                      Tu charges un fichier de sortie (.fit, .gpx ou .tcx) et l'outil renvoie une
                      estimation de ton CdA avec un intervalle de confiance calibré. Pas de vélodrome,
                      pas de conditions parfaites exigées, pas d'abonnement.
                    </p>
                    <p>
                      La méthodologie est entièrement documentée en une quinzaine d'articles, et le
                      code est open-source. C'est le seul outil open-source qui combine estimation du
                      vent par problème inverse et calcul de la traînée.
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
                      At speed, aerodynamic drag becomes by far the dominant resistance to overcome in
                      cycling. The single number that captures it, CdA, weighs as much as power on final
                      speed: at equal watts, the rider's position makes all the difference.
                    </p>
                    <p>
                      Measuring it normally requires a velodrome, a demanding protocol, or an expensive
                      onboard sensor. Out of reach for the vast majority of cyclists.
                    </p>
                  </>
                ),
              },
              {
                title: "What AeroProfile does",
                body: (
                  <>
                    <p>
                      You upload a ride file (.fit, .gpx or .tcx) and the tool returns a CdA estimate
                      with a calibrated confidence interval. No velodrome, no perfect conditions
                      required, no subscription.
                    </p>
                    <p>
                      The methodology is fully documented across around fifteen articles and the code
                      is open-source. It is the only open-source tool that combines inverse-problem wind
                      estimation with drag computation.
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
                title: "Le cœur : un solveur vent + traînée bayésien",
                body: (
                  <>
                    <p>
                      La difficulté centrale est que le vent et la traînée ne se séparent pas
                      proprement dans les données d'une sortie. Fixer l'un pour estimer l'autre conduit
                      systématiquement à un biais. AeroProfile estime les deux <em>simultanément</em> à
                      partir du bilan énergétique de la sortie.
                    </p>
                    <p>
                      Le solveur est régularisé par des priors gaussiens sur le CdA, le Crr et le vent :
                      les prévisions météo Open-Meteo servent de prior sur le vent, et un facteur adaptatif
                      règle le poids de ces priors face aux données. On obtient une estimation par maximum
                      a posteriori, robuste même quand la sortie seule laisse plusieurs solutions
                      plausibles.
                    </p>
                  </>
                ),
              },
              {
                title: "Méta-analyse multi-sorties à effets aléatoires",
                body: (
                  <>
                    <p>
                      Une seule sortie donne un CdA bruité. Une méta-analyse à effets aléatoires
                      (DerSimonian-Laird, la même famille de méthodes qu'en épidémiologie) combine les
                      estimations sur plusieurs sorties sans écraser les incertitudes : chaque sortie
                      contribue à proportion de sa qualité, et le CdA global se resserre à mesure que
                      les données s'accumulent.
                    </p>
                    <p>
                      En amont, un jeu de filtres automatiques nettoie chaque sortie tronçon par
                      tronçon : arrêts, basses vitesses, freinages et accélérations franches, virages
                      serrés, pics de puissance aberrants, sauts GPS, portions en peloton. Seuls les
                      segments en régime stable et en air propre alimentent le solveur.
                    </p>
                  </>
                ),
              },
              {
                title: "Architecture et déploiement",
                body: (
                  <>
                    <p>
                      Backend FastAPI (Python 3.11+) avec le pipeline de calcul en NumPy/SciPy, frontend
                      React + Vite servi par le même service. Déploiement Docker sur un VPS avec Traefik
                      et certificats Let's Encrypt automatiques, CI/CD via GitHub Actions. Aucune donnée
                      de ride n'est stockée côté serveur : le traitement est éphémère.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "The core: a Bayesian wind + drag solver",
                body: (
                  <>
                    <p>
                      The central difficulty is that wind and drag do not separate cleanly in ride
                      data. Pinning one to estimate the other systematically biases the result.
                      AeroProfile estimates both <em>simultaneously</em> from the ride's energy balance.
                    </p>
                    <p>
                      The solver is regularised by Gaussian priors on CdA, Crr and wind: Open-Meteo
                      forecasts act as a prior on the wind, and an adaptive factor tunes how much those
                      priors weigh against the data. The result is a maximum-a-posteriori estimate,
                      robust even when the ride alone leaves several plausible answers.
                    </p>
                  </>
                ),
              },
              {
                title: "Random-effects multi-ride meta-analysis",
                body: (
                  <>
                    <p>
                      A single ride yields a noisy CdA. A random-effects meta-analysis
                      (DerSimonian-Laird, the same family of methods used in epidemiology) combines
                      estimates across rides without flattening the uncertainty: each ride contributes
                      in proportion to its quality, and the global CdA tightens as data accumulates.
                    </p>
                    <p>
                      Upstream, a set of automatic filters cleans each ride segment by segment: stops,
                      low speeds, hard braking and acceleration, sharp turns, aberrant power spikes, GPS
                      jumps, drafting sections. Only steady-state, clean-air segments feed the solver.
                    </p>
                  </>
                ),
              },
              {
                title: "Architecture and deployment",
                body: (
                  <>
                    <p>
                      FastAPI backend (Python 3.11+) with the compute pipeline in NumPy/SciPy, a React +
                      Vite frontend served by the same service. Docker deployment on a VPS with Traefik
                      and automatic Let's Encrypt certificates, CI/CD via GitHub Actions. No ride data
                      is stored server-side: processing is ephemeral.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
