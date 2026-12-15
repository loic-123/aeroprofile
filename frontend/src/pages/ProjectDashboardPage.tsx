import {
  Activity,
  BarChart3,
  Container,
  FileSearch,
  History,
  LayoutDashboard,
  List,
  Scale,
  ScanSearch,
  Server,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { FigureNote, Sheet, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";
import { ProjectPage } from "../components/portfolio/ProjectPage";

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

function PedalDialsVisual({ fr }: { fr: boolean }) {
  const leftCx = 150;
  const rightCx = 450;
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full"
      role="img"
      aria-label={
        fr
          ? "Cadrans du cycle de pédalage, jambe gauche et jambe droite"
          : "Pedalling-cycle dials, left leg and right leg"
      }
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

      <DialGlyph cx={leftCx} color="rgb(var(--c-primary))" gid="pv-L" te={75.2} share={50} label={fr ? "G" : "L"} />
      <DialGlyph cx={rightCx} color="rgb(var(--c-accent))" gid="pv-R" te={76.9} share={50} label={fr ? "D" : "R"} />

      {/* centre balance bar between the dials */}
      <g>
        <rect x={245} y={56} width={110} height={6} rx={3} fill="rgb(var(--c-border))" />
        <rect x={245} y={56} width={55} height={6} rx={3} fill="rgb(var(--c-primary))" opacity={0.85} />
        <rect x={300} y={56} width={55} height={6} rx={3} fill="rgb(var(--c-accent))" opacity={0.7} />
        <line x1={300} y1={53} x2={300} y2={65} stroke="rgb(var(--c-border-strong))" strokeWidth="1" />
        <text x={300} y={48} textAnchor="middle" fontSize="7" fill="rgb(var(--c-muted))" fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
          {fr ? "ÉQUILIBRE G/D" : "L/R BALANCE"}
        </text>
      </g>
    </svg>
  );
}

/* ---- Diagrams of the overview ---- */

/** Where the pedalling metrics go: recorded, stored in the FIT file, then
 *  shown or not. Dashed, the platforms I do not run. */
function DataGap({ fr }: { fr: boolean }) {
  const c = fr
    ? {
        pedals: "Mes pédales Assioma",
        pedalsNote: "Efficacité du couple et fluidité de pédalage de chaque jambe.",
        records: "seconde par seconde",
        fit: "Fichier FIT brut",
        fitNote: "Ces métriques y restent, sans être affichées.",
        platforms: "Strava, intervals.icu, Garmin",
        platformsNote: "Affichent la puissance, la fréquence cardiaque et la charge.",
        dashboard: "Mon tableau de bord",
        dashboardNote: "Lit le fichier FIT brut et en extrait les Cycling Dynamics.",
      }
    : {
        pedals: "My Assioma pedals",
        pedalsNote: "Each leg's torque effectiveness and pedal smoothness.",
        records: "second by second",
        fit: "Raw FIT file",
        fitNote: "These metrics stay in it, without being shown.",
        platforms: "Strava, intervals.icu, Garmin",
        platformsNote: "Show power, heart rate and load.",
        dashboard: "My dashboard",
        dashboardNote: "Reads the raw FIT file and extracts the Cycling Dynamics.",
      };
  return (
    <Sheet>
      {/* lg and up: left to right, the FIT file feeding both readers. */}
      <div className="mx-auto hidden max-w-[1180px] grid-cols-[minmax(0,1fr)_170px_minmax(0,1fr)_90px_minmax(0,1fr)] grid-rows-2 gap-y-4 lg:grid">
        <Block title={c.pedals} note={c.pedalsNote} className="col-start-1 row-span-2 row-start-1 self-center" />
        <HArrow label={c.records} className="col-start-2 row-span-2 row-start-1 self-center px-3" />
        <Block tone="store" title={c.fit} note={c.fitNote} className="col-start-3 row-span-2 row-start-1" />
        <HArrow className="col-start-4 row-start-1 self-center px-3" />
        <Block tone="external" title={c.platforms} note={c.platformsNote} className="col-start-5 row-start-1" />
        <HArrow className="col-start-4 row-start-2 self-center px-3" />
        <Block tone="claude" title={c.dashboard} note={c.dashboardNote} className="col-start-5 row-start-2" />
      </div>

      {/* Below lg: the same blocks, top to bottom. */}
      <div className="mx-auto max-w-[460px] lg:hidden">
        <Block title={c.pedals} note={c.pedalsNote} />
        <VArrow label={c.records} />
        <Block tone="store" title={c.fit} note={c.fitNote} />
        <VArrow />
        <div className="grid gap-3">
          <Block tone="external" title={c.platforms} note={c.platformsNote} />
          <Block tone="claude" title={c.dashboard} note={c.dashboardNote} />
        </div>
      </div>
    </Sheet>
  );
}

/** The crank change, and the three metrics compared before and after. */
function CrankSwitch({ fr }: { fr: boolean }) {
  const c = fr
    ? {
        before: "Manivelles de 170\u00a0mm",
        beforeNote: "avant",
        after: "Manivelles de 165\u00a0mm",
        afterNote: "après",
        compared: "Comparé avant et après",
        metrics: ["Efficacité du couple", "Fluidité de pédalage", "Asymétrie gauche/droite"],
        caption:
          "Un changement censé modifier l'angle de hanche, la cadence et la mécanique du coup de pédale, mais impossible à évaluer objectivement sur Strava ou intervals.icu.",
      }
    : {
        before: "170\u00a0mm cranks",
        beforeNote: "before",
        after: "165\u00a0mm cranks",
        afterNote: "after",
        compared: "Compared before and after",
        metrics: ["Torque effectiveness", "Pedal smoothness", "Left/right asymmetry"],
        caption:
          "A change that is supposed to alter hip angle, cadence and pedal-stroke mechanics, but impossible to assess objectively on Strava or intervals.icu.",
      };
  return (
    <Sheet caption={c.caption}>
      <div className="mx-auto max-w-[1040px]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_200px_minmax(0,1fr)] lg:items-center">
          <Block title={c.before} note={c.beforeNote} />
          <HArrow className="px-3 max-lg:hidden" />
          <VArrow className="h-9 lg:hidden" />
          <Block tone="claude" title={c.after} note={c.afterNote} />
        </div>
        <Zone label={c.compared} className="mt-6 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <ul className="grid gap-2.5 sm:grid-cols-3">
            {c.metrics.map((m) => (
              <li key={m}>
                <Block title={m} className="h-full py-3" />
              </li>
            ))}
          </ul>
        </Zone>
      </div>
    </Sheet>
  );
}

/** The four sections of the single page. */
function sectionTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Activity,
          title: "Vue d'ensemble",
          text: "La courbe PMC (CTL, ATL, TSB) sur 90 jours et le volume de la semaine.",
        },
        { icon: List, title: "Dernières activités", text: "La liste de mes dernières sorties." },
        { icon: ScanSearch, title: "Analyse par activité", text: "Une analyse détaillée de chaque sortie." },
        { icon: History, title: "Historique long terme", text: "Les courbes de puissance dans la durée." },
      ]
    : [
        {
          icon: Activity,
          title: "Overview",
          text: "The 90-day PMC curve (CTL, ATL, TSB) and the week's volume.",
        },
        { icon: List, title: "Recent activities", text: "The list of my recent rides." },
        { icon: ScanSearch, title: "Per-activity deep dive", text: "A detailed analysis of each ride." },
        { icon: History, title: "Long-term history", text: "The power curves over time." },
      ];
}

/** What the Cycling Dynamics block shows. */
function dynamicsTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Scale,
          title: "Une barre par jambe",
          text: "Efficacité du couple et fluidité de pédalage, à gauche et à droite.",
        },
        {
          icon: TriangleAlert,
          title: "Un badge d'alerte",
          text: "Il s'affiche dès que l'asymétrie dépasse 5\u00a0%.",
          chip: "seuil\u00a0: 5\u00a0%",
          chipTone: "accent",
        },
        {
          icon: TrendingUp,
          title: "L'asymétrie tour par tour",
          text: "Un graphe pour voir si elle s'accentue avec la fatigue.",
        },
      ]
    : [
        {
          icon: Scale,
          title: "A bar per leg",
          text: "Torque effectiveness and pedal smoothness, left and right.",
        },
        {
          icon: TriangleAlert,
          title: "A warning badge",
          text: "It shows as soon as asymmetry exceeds 5%.",
          chip: "threshold: 5%",
          chipTone: "accent",
        },
        {
          icon: TrendingUp,
          title: "Asymmetry lap by lap",
          text: "A chart to see whether it worsens with fatigue.",
        },
      ];
}

/**
 * Dedicated project page for the intervals.icu Dashboard
 * (aeroprofile.cc/projets/dashboard). A private, single-user training
 * dashboard that reads the raw FIT file to surface Cycling Dynamics the
 * platforms don't expose. The repo is private and the live app sits behind
 * Basic Auth, so the page links to neither and says "private access".
 */
export function ProjectDashboardPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  // Signature visual — a native SVG recreation of the dashboard's pedalling-
  // cycle dials (the real feature): two crank dials (L iris / R lime) with a
  // torque arc + peak-power glow, TDC/BDC ticks, the leg's power share at the
  // centre, and torque-effectiveness / pedal-smoothness readouts + an L/R
  // balance bar. Circular (xMidYMid meet) so the dials never distort.
  const dials = (
    <div className="mb-4 h-44 overflow-hidden rounded-2xl border border-border/60 bg-bg-elev md:mb-5 md:h-64">
      <PedalDialsVisual fr={fr} />
    </div>
  );

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      accessNote={fr ? "Accès privé\u00a0: données personnelles" : "Private access: personal data"}
      cover="/portfolio/shot-dashboard.webp"
      eyebrow={fr ? "Projet · tableau de bord d'entraînement" : "Project · training dashboard"}
      title="Intervals Dashboard"
      tags={
        fr
          ? ["Python", "FastAPI", "React", "Recharts", "Parseur FIT", "Docker", "Traefik"]
          : ["Python", "FastAPI", "React", "Recharts", "FIT parsing", "Docker", "Traefik"]
      }
      tagline={
        fr
          ? "Un tableau de bord d'entraînement privé, branché sur intervals.icu, qui lit le fichier FIT brut pour en extraire les Cycling Dynamics que les plateformes grand public n'affichent pas."
          : "A private training dashboard wired to intervals.icu that reads the raw FIT file to extract the Cycling Dynamics that consumer platforms do not show."
      }
      facts={
        fr
          ? [
              { label: "Contexte", value: "Projet personnel" },
              { label: "Période", value: "Août 2026" },
              { label: "État", value: "En production, derrière authentification" },
            ]
          : [
              { label: "Context", value: "Personal project" },
              { label: "Period", value: "August 2026" },
              { label: "Status", value: "In production, behind authentication" },
            ]
      }
      overview={
        fr
          ? [
              {
                title: "Les plateformes n'affichent qu'une partie des données des capteurs",
                lead: "Strava, intervals.icu et Garmin affichent la puissance, la fréquence cardiaque et la charge. Les mesures de mon coup de pédale restent dans le fichier FIT brut.",
                figure: <DataGap fr />,
              },
              {
                title: "Un changement de manivelles, de 170\u00a0mm à 165\u00a0mm",
                lead: "Le projet est parti de ce changement. Je voulais savoir, chiffres à l'appui, si son effet sur mes dynamiques de pédalage est significatif ou dans le bruit.",
                figure: <CrankSwitch fr />,
              },
              {
                title: "Un seul écran, quatre sections",
                lead: "L'écran montre ma forme du jour, mes dernières sorties, ma technique de pédalage et l'évolution de mes asymétries avec la fatigue.",
                figure: <TileGrid tiles={sectionTiles(true)} columns={4} />,
              },
              {
                title: "Le bloc Cycling Dynamics",
                lead: "Il montre la qualité de mon coup de pédale, jambe par jambe, et la façon dont l'asymétrie évolue avec la fatigue.",
                figure: (
                  <>
                    {dials}
                    <TileGrid tiles={dynamicsTiles(true)} />
                    <FigureNote icon={LayoutDashboard} tone="primary">
                      À côté, l'écran affiche la courbe de puissance en échelle logarithmique, l'histogramme de
                      puissance, la variabilité cardiaque de la séance et un instantané des capteurs (FTP du jour,
                      batteries).
                    </FigureNote>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Platforms show only part of the sensor data",
                lead: "Strava, intervals.icu and Garmin show power, heart rate and load. The measurements of my pedal stroke stay in the raw FIT file.",
                figure: <DataGap fr={false} />,
              },
              {
                title: "A crank change, from 170\u00a0mm to 165\u00a0mm",
                lead: "The project started from this change. I wanted to find out, with numbers, whether its effect on my pedalling dynamics is significant or within the noise.",
                figure: <CrankSwitch fr={false} />,
              },
              {
                title: "One screen, four sections",
                lead: "The screen shows today's form, my recent rides, my pedalling technique and how my asymmetries change with fatigue.",
                figure: <TileGrid tiles={sectionTiles(false)} columns={4} />,
              },
              {
                title: "The Cycling Dynamics block",
                lead: "It shows the quality of my pedal stroke, leg by leg, and how the asymmetry changes with fatigue.",
                figure: (
                  <>
                    {dials}
                    <TileGrid tiles={dynamicsTiles(false)} />
                    <FigureNote icon={LayoutDashboard} tone="primary">
                      Alongside it, the screen shows the log-scale power curve, the power histogram, the session's
                      heart-rate variability and a sensor snapshot (that day's FTP, batteries).
                    </FigureNote>
                  </>
                ),
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: FileSearch,
                title: "Les Cycling Dynamics extraites du FIT brut",
                points: [
                  "Un parseur écrit sur fitdecode lit en un seul passage le fichier FIT téléchargé depuis l'API intervals.icu.",
                  "Efficacité du couple, fluidité de pédalage, PCO et phase de puissance, par enregistrement et par tour.",
                  "L'asymétrie est en pourcentage de la moyenne, et en écart absolu signé pour le PCO, qui traverse zéro.",
                ],
              },
              {
                icon: Server,
                title: "Backend FastAPI et cache",
                points: [
                  "Une dizaine de routes REST typées (Pydantic)\u00a0: PMC, activités, courbes de puissance, histogramme, dynamiques de pédalage, variabilité cardiaque, position, métadonnées.",
                  "Un fichier FIT pèse 300 à 700\u00a0Ko\u00a0: un cache mémoire à durée de vie limitée (TTL) évite de le télécharger et de l'analyser à nouveau.",
                  "Le client intervals.icu reprend le schéma d'AeroProfile\u00a0: Basic Auth, nouvelle tentative après un délai croissant sur 429, gzip.",
                ],
              },
              {
                icon: BarChart3,
                title: "Interface React et visualisations",
                points: [
                  "React 18, TypeScript et Vite, en français et en anglais, thème sombre cohérent avec AeroProfile.",
                  "Graphes Recharts\u00a0: courbe PMC avec zones de forme, courbe de puissance en échelle logarithmique, histogrammes, camembert de position, barres de vitesses.",
                  "Chargement paresseux par activité, états de chargement et d'erreur gérés par un hook maison\u00a0; sans données bilatérales, l'écran affiche «\u00a0pas de données\u00a0».",
                ],
              },
              {
                icon: Container,
                title: "Déploiement isolé",
                points: [
                  "Un conteneur Docker autonome (image construite en plusieurs étapes, node puis python), sur son propre sous-domaine.",
                  "Derrière Traefik\u00a0: certificat Let's Encrypt automatique et authentification Basic Auth.",
                  "Isolé de l'application AeroProfile, il peut être supprimé sans toucher au reste. La clé API intervals.icu reste côté serveur.",
                ],
              },
            ]
          : [
              {
                icon: FileSearch,
                title: "Cycling Dynamics extracted from the raw FIT",
                points: [
                  "A parser built on fitdecode walks, in a single pass, the FIT file downloaded from the intervals.icu API.",
                  "Torque effectiveness, pedal smoothness, PCO and power phase, at both the record and lap level.",
                  "Asymmetry is a percentage of the mean, and a signed absolute gap for PCO, which crosses zero.",
                ],
              },
              {
                icon: Server,
                title: "FastAPI backend and caching",
                points: [
                  "About ten typed REST endpoints (Pydantic): PMC, activities, power curves, histogram, dynamics, HRV, position, metadata.",
                  "A FIT file is 300 to 700\u00a0KB: an in-memory TTL cache avoids re-downloading and re-parsing it.",
                  "The intervals.icu client reuses AeroProfile's pattern: Basic Auth, retry with backoff on 429, gzip.",
                ],
              },
              {
                icon: BarChart3,
                title: "React front end and visualisations",
                points: [
                  "React 18, TypeScript and Vite, in French and English, dark theme consistent with AeroProfile.",
                  "Recharts charts: PMC curve with form bands, log-scale power curve, histograms, position pie, gear bars.",
                  "Lazy loading per activity, loading and error states handled by a custom hook; with no dual-sided data, the screen shows \"no data\".",
                ],
              },
              {
                icon: Container,
                title: "Isolated deployment",
                points: [
                  "A standalone Docker container (multi-stage node → python build), on its own subdomain.",
                  "Behind Traefik: an automatic Let's Encrypt certificate and Basic Auth.",
                  "Isolated from the AeroProfile app, it can be removed without touching anything else. The intervals.icu API key stays server-side.",
                ],
              },
            ]
      }
    />
  );
}
