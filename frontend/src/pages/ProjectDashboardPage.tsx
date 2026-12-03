import { ProjectPage } from "../components/portfolio/ProjectPage";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/* ---- Pedalling-cycle dials visual (recreated from the live dashboard) ---- */
// Banner viewBox is wide & short; two dials sit left/right of centre.
const VB_W = 600;
const VB_H = 128;
const DIAL_R = 40;

function polar(cx: number, cy: number, angleDeg: number, r: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}
function arc(cx: number, cy: number, fromDeg: number, toDeg: number, r: number) {
  const s = polar(cx, cy, fromDeg, r);
  const e = polar(cx, cy, toDeg, r);
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

function DialGlyph({
  cx,
  color,
  gid,
  te,
  share,
  label,
}: {
  cx: number;
  color: string;
  gid: string;
  te: number; // 50–100 → arc sweep
  share: number; // centre %
  label: string;
}) {
  const cy = VB_H / 2 - 6;
  const sweep = 90 + ((Math.max(50, Math.min(100, te)) - 50) / 50) * 190;
  const start = 18;
  const end = start + sweep;
  const peakA = start + sweep * 0.35;
  const peakB = start + sweep * 0.62;
  return (
    <g>
      <circle cx={cx} cy={cy} r={DIAL_R} fill="none" stroke="rgb(var(--c-border))" strokeWidth="5" />
      <path d={arc(cx, cy, start, end, DIAL_R)} fill="none" stroke={`url(#${gid})`} strokeWidth="5" strokeLinecap="round" />
      <path
        d={arc(cx, cy, peakA, peakB, DIAL_R)}
        fill="none"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        filter={`url(#${gid}-glow)`}
      />
      {/* TDC / BDC ticks */}
      {[0, 180].map((a) => {
        const o = polar(cx, cy, a, DIAL_R + 6);
        const i = polar(cx, cy, a, DIAL_R + 1);
        return <line key={a} x1={i.x} y1={i.y} x2={o.x} y2={o.y} stroke="rgb(var(--c-border-strong))" strokeWidth="1" />;
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="20" fontWeight="700" fill="rgb(var(--c-text))" fontFamily="'JetBrains Mono', monospace">
        {share}%
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="8" fill="rgb(var(--c-muted))" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
        {label}
      </text>
      <text x={cx} y={cy - DIAL_R - 9} textAnchor="middle" fontSize="7" fill="rgb(var(--c-muted))" fontFamily="'JetBrains Mono', monospace">
        TDC
      </text>
      <text x={cx} y={cy + DIAL_R + 14} textAnchor="middle" fontSize="7" fill="rgb(var(--c-muted))" fontFamily="'JetBrains Mono', monospace">
        BDC
      </text>
    </g>
  );
}

function PedalDialsVisual() {
  const leftCx = 150;
  const rightCx = 450;
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
      role="img"
      aria-label="Pedalling-cycle dials — left and right leg dynamics"
    >
      <defs>
        <linearGradient id="pv-L" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--c-primary))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="rgb(var(--c-primary))" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="pv-R" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="1" />
        </linearGradient>
        {["pv-L", "pv-R"].map((g) => (
          <filter key={g} id={`${g}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        ))}
      </defs>

      <DialGlyph cx={leftCx} color="rgb(var(--c-primary))" gid="pv-L" te={75.2} share={50} label="G" />
      <DialGlyph cx={rightCx} color="rgb(var(--c-accent))" gid="pv-R" te={76.9} share={50} label="D" />

      {/* centre balance bar between the dials */}
      <g>
        <rect x={245} y={56} width={110} height={6} rx={3} fill="rgb(var(--c-border))" />
        <rect x={245} y={56} width={55} height={6} rx={3} fill="rgb(var(--c-primary))" opacity={0.85} />
        <rect x={300} y={56} width={55} height={6} rx={3} fill="rgb(var(--c-accent))" opacity={0.7} />
        <line x1={300} y1={53} x2={300} y2={65} stroke="rgb(var(--c-border-strong))" strokeWidth="1" />
        <text x={300} y={48} textAnchor="middle" fontSize="7" fill="rgb(var(--c-muted))" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
          ÉQUILIBRE G/D
        </text>
      </g>
    </svg>
  );
}

/**
 * Dedicated project page for the intervals.icu Dashboard
 * (aeroprofile.cc/projets/dashboard). A private, single-user training
 * dashboard that reads the raw FIT file to surface Cycling Dynamics the
 * platforms don't expose. Repo is private for now ; the CTA points to the
 * live (BasicAuth-protected) app.
 */
export function ProjectDashboardPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  // Signature visual — a native SVG recreation of the dashboard's pedalling-
  // cycle dials (the real feature): two crank dials (L iris / R lime) with a
  // torque arc + peak-power glow, TDC/BDC ticks, the leg's power share at the
  // centre, and torque-effectiveness / pedal-smoothness readouts + an L/R
  // balance bar. Circular (xMidYMid meet) so the dials never distort.
  const visual = <PedalDialsVisual />;

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir le dashboard" : "Open the dashboard"}
      appUrl="https://dashboard.aeroprofile.cc/"
      repoUrl=""
      visual={visual}
      eyebrow={fr ? "Projet · Dashboard d'entraînement" : "Project · training dashboard"}
      title={fr ? "Intervals Dashboard" : "Intervals Dashboard"}
      tags={["Python", "FastAPI", "React", "Recharts", "FIT parsing", "Docker", "Traefik"]}
      tagline={
        fr
          ? "Un dashboard d'entraînement privé branché sur intervals.icu qui va plus loin que la plateforme : il lit le fichier FIT brut pour en extraire les Cycling Dynamics (efficacité du couple, fluidité de pédalage, asymétrie gauche/droite) qu'aucun tableau de bord grand public n'expose. Déployé en production, derrière authentification, sur dashboard.aeroprofile.cc."
          : "A private training dashboard wired to intervals.icu that goes beyond the platform: it reads the raw FIT file to extract Cycling Dynamics (torque effectiveness, pedal smoothness, left/right asymmetry) that no consumer dashboard surfaces. Deployed to production, behind authentication, at dashboard.aeroprofile.cc."
      }
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      Les plateformes d'entraînement (Strava, intervals.icu, Garmin) affichent la
                      puissance, la fréquence cardiaque et la charge, mais laissent dormir une partie des
                      données du capteur. Mes pédales Assioma enregistrent, seconde par seconde,
                      l'efficacité du couple et la fluidité de pédalage de chaque jambe — des métriques
                      de qualité de coup de pédale qui restent enfouies dans le fichier FIT brut.
                    </p>
                    <p>
                      Je voulais un seul écran qui rassemble ma forme du jour, mes dernières sorties et,
                      surtout, une lecture fine de ma technique de pédalage et de mes asymétries au fil
                      de la fatigue.
                    </p>
                    <p>
                      Le déclencheur concret : je suis passé de manivelles de 170 mm à 165 mm. Un
                      changement censé modifier l'angle de hanche, la cadence et la mécanique du coup de
                      pédale — mais impossible à évaluer objectivement sur Strava ou intervals.icu. Je
                      voulais pouvoir comparer, chiffres à l'appui, l'efficacité du couple, la fluidité
                      de pédalage et l'asymétrie gauche/droite avant et après le changement, pour savoir
                      si l'impact sur mes dynamiques de pédalage est réellement significatif ou dans le
                      bruit.
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait le dashboard",
                body: (
                  <>
                    <p>
                      Une page unique en quatre sections : la vue d'ensemble (courbe PMC CTL/ATL/TSB sur
                      90 jours, volume de la semaine), la liste des dernières activités, une analyse
                      détaillée par activité, et l'historique long-terme des courbes de puissance.
                    </p>
                    <p>
                      La pièce maîtresse est le bloc Cycling Dynamics : efficacité du couple et fluidité
                      de pédalage gauche/droite, avec une barre visuelle par jambe, un badge d'alerte
                      dès que l'asymétrie dépasse 5 %, et un graphe de l'asymétrie lap par lap pour voir
                      si elle s'accentue avec la fatigue. À côté : courbe de puissance en échelle log,
                      histogramme de puissance, variabilité cardiaque de la séance, et un instantané des
                      capteurs (FTP du jour, batteries).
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
                      Training platforms (Strava, intervals.icu, Garmin) show power, heart rate and load,
                      but leave part of the sensor data untouched. My Assioma pedals record, second by
                      second, each leg's torque effectiveness and pedal smoothness — pedal-stroke quality
                      metrics that stay buried in the raw FIT file.
                    </p>
                    <p>
                      I wanted a single screen bringing together today's form, my recent rides and, above
                      all, a fine-grained read of my pedalling technique and how my asymmetries drift with
                      fatigue.
                    </p>
                    <p>
                      The concrete trigger: I switched from 170 mm to 165 mm cranks. A change that's
                      supposed to alter hip angle, cadence and pedal-stroke mechanics — but impossible to
                      assess objectively on Strava or intervals.icu. I wanted to compare, with hard
                      numbers, torque effectiveness, pedal smoothness and left/right asymmetry before and
                      after the switch, to find out whether the impact on my pedalling dynamics is
                      genuinely significant or just noise.
                    </p>
                  </>
                ),
              },
              {
                title: "What the dashboard does",
                body: (
                  <>
                    <p>
                      A single page in four sections: an overview (90-day PMC CTL/ATL/TSB curve, week
                      volume), the recent-activities list, a per-activity deep dive, and the long-term
                      power-curve history.
                    </p>
                    <p>
                      The centrepiece is the Cycling Dynamics block: left/right torque effectiveness and
                      pedal smoothness, with a visual bar per leg, a warning badge as soon as asymmetry
                      exceeds 5 %, and a lap-by-lap asymmetry chart to see whether it worsens with
                      fatigue. Alongside it: a log-scale power curve, a power histogram, session heart-rate
                      variability, and a sensor snapshot (that day's FTP, batteries).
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
                title: "Extraction des Cycling Dynamics du FIT brut",
                body: (
                  <>
                    <p>
                      Le cœur du projet est un parseur FIT écrit sur fitdecode. Pour chaque activité, le
                      backend télécharge le fichier FIT depuis l'API intervals.icu et le parcourt en un
                      seul passage, en extrayant les champs de Cycling Dynamics (torque effectiveness,
                      pedal smoothness, PCO, power phase) au niveau record et au niveau lap.
                    </p>
                    <p>
                      L'asymétrie gauche/droite est calculée en pourcentage de la moyenne pour les
                      métriques positives, et en écart absolu signé pour le PCO — qui traverse zéro et
                      rendrait un pourcentage aberrant. Tout dégrade proprement : une sortie sans données
                      bilatérales renvoie un payload valide que le front affiche comme « pas de données »
                      plutôt que de planter.
                    </p>
                  </>
                ),
              },
              {
                title: "Backend FastAPI et cache",
                body: (
                  <>
                    <p>
                      Une dizaine d'endpoints REST typés (Pydantic) exposent PMC, activités, courbes de
                      puissance, histogramme, dynamics, HRV, position et métadonnées. Un fichier FIT pèse
                      300 à 700 Ko ; un cache mémoire à TTL évite de le retélécharger et de le reparser à
                      chaque rafraîchissement. Le client intervals.icu réutilise le pattern éprouvé de
                      l'app AeroProfile (Basic Auth, retry avec backoff sur 429, décompression gzip).
                    </p>
                  </>
                ),
              },
              {
                title: "Front React et visualisations",
                body: (
                  <>
                    <p>
                      Interface React 18 + TypeScript + Vite, thème sombre cohérent avec le reste
                      d'AeroProfile, graphes en Recharts (courbe PMC avec zones de forme, courbe de
                      puissance en échelle log, histogrammes, camembert de position, barres de vitesses).
                      Chargement paresseux des données lourdes par activité, gestion loading/erreur via un
                      hook maison, internationalisation français/anglais.
                    </p>
                  </>
                ),
              },
              {
                title: "Déploiement isolé",
                body: (
                  <>
                    <p>
                      Container Docker autonome (build multi-stage node → python), servi sur son propre
                      sous-domaine derrière Traefik avec certificat Let's Encrypt automatique et
                      authentification BasicAuth. Le service est totalement isolé de l'app AeroProfile : sa
                      suppression n'impacte rien d'autre. La clé API intervals.icu ne vit que côté serveur,
                      jamais exposée au navigateur.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Extracting Cycling Dynamics from the raw FIT",
                body: (
                  <>
                    <p>
                      The heart of the project is a FIT parser built on fitdecode. For each activity, the
                      backend downloads the FIT file from the intervals.icu API and walks it in a single
                      pass, pulling the Cycling Dynamics fields (torque effectiveness, pedal smoothness,
                      PCO, power phase) at both the record and lap level.
                    </p>
                    <p>
                      Left/right asymmetry is computed as a percentage of the mean for positive metrics,
                      and as a signed absolute gap for PCO — which crosses zero and would make a percentage
                      meaningless. Everything degrades gracefully: a ride without dual-sided data returns a
                      valid payload the front renders as "no data" rather than crashing.
                    </p>
                  </>
                ),
              },
              {
                title: "FastAPI backend and caching",
                body: (
                  <>
                    <p>
                      About ten typed REST endpoints (Pydantic) expose PMC, activities, power curves,
                      histogram, dynamics, HRV, position and metadata. A FIT file is 300–700 KB; an
                      in-memory TTL cache avoids re-downloading and re-parsing it on every refresh. The
                      intervals.icu client reuses the battle-tested pattern from the AeroProfile app (Basic
                      Auth, retry with backoff on 429, gzip decompression).
                    </p>
                  </>
                ),
              },
              {
                title: "React front and visualisations",
                body: (
                  <>
                    <p>
                      React 18 + TypeScript + Vite interface, dark theme consistent with the rest of
                      AeroProfile, charts in Recharts (PMC curve with form bands, log-scale power curve,
                      histograms, position pie, gear bars). Lazy loading of heavy per-activity data,
                      loading/error handling via a custom hook, French/English internationalisation.
                    </p>
                  </>
                ),
              },
              {
                title: "Isolated deployment",
                body: (
                  <>
                    <p>
                      Standalone Docker container (multi-stage node → python build), served on its own
                      subdomain behind Traefik with an automatic Let's Encrypt certificate and BasicAuth.
                      The service is fully isolated from the AeroProfile app: removing it affects nothing
                      else. The intervals.icu API key lives server-side only, never exposed to the browser.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
