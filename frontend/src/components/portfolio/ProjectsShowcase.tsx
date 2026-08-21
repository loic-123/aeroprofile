import { useTranslation } from "react-i18next";
import { FadeIn } from "../ui/FadeIn";
import { ProjectCard } from "./ProjectCard";

/**
 * Small SVG "signature accent" for the AeroProfile card — abstract wind
 * streamlines in the iris + lime palette. Purely decorative, no data.
 */
function WindAccent() {
  return (
    <svg
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="wind-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C6FDE" stopOpacity="0" />
          <stop offset="50%" stopColor="#7C6FDE" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {[30, 55, 80, 105].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} Q100 ${y - 10 + i * 4} 200 ${y - 4 + i * 2} T400 ${y - 8 + i * 3}`}
          stroke="url(#wind-grad)"
          strokeWidth="1.5"
          fill="none"
          opacity={0.4 + i * 0.15}
        />
      ))}
    </svg>
  );
}

/**
 * Signature accent for the HRV Analysis card — a small spectral wave
 * evoking heart-rate variability signal. Iris + lime palette.
 */
function HrvAccent() {
  return (
    <svg
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="hrv-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7C6FDE" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M0 70 L40 70 L52 40 L64 100 L76 55 L88 85 L100 70 L140 70 L152 20 L164 120 L176 45 L188 90 L200 70 L240 70 L252 45 L264 95 L276 60 L288 80 L300 70 L400 70"
        stroke="url(#hrv-grad)"
        strokeWidth="1.75"
        fill="none"
      />
    </svg>
  );
}

/**
 * Signature accent for the Lokii card — abstract map pins over a grid,
 * evoking geospatial apartment search. Iris + lime palette.
 */
function MapAccent() {
  return (
    <svg
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="map-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C6FDE" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {[40, 90, 140, 190, 240, 290, 340].map((x) => (
        <line key={`v${x}`} x1={x} y1={0} x2={x} y2={140} stroke="#7C6FDE" strokeWidth="0.5" opacity={0.12} />
      ))}
      {[35, 70, 105].map((y) => (
        <line key={`h${y}`} x1={0} y1={y} x2={400} y2={y} stroke="#7C6FDE" strokeWidth="0.5" opacity={0.12} />
      ))}
      {[
        [110, 55],
        [230, 40],
        [300, 85],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <path
            d={`M${cx} ${cy - 18} C${cx - 10} ${cy - 18} ${cx - 10} ${cy - 4} ${cx} ${cy + 4} C${cx + 10} ${cy - 4} ${cx + 10} ${cy - 18} ${cx} ${cy - 18} Z`}
            fill="url(#map-grad)"
          />
          <circle cx={cx} cy={cy - 11} r={3.5} fill="#0A0A0B" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Signature accent for the Intervals Dashboard card — mirrored L/R pedal-
 * dynamics bars over a faint asymmetry trace. Iris + lime palette.
 */
function DashboardAccent() {
  return (
    <svg
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="dash-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C6FDE" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M0 100 Q50 78 100 88 T200 74 T300 94 T400 68"
        stroke="url(#dash-grad)"
        strokeWidth="1.5"
        fill="none"
        opacity={0.5}
      />
      {[46, 92, 138, 184, 230, 276, 322, 368].map((x, i) => {
        const h = 12 + ((i * 7) % 24);
        return (
          <g key={x}>
            <rect x={x - 5} y={56 - h} width="4" height={h} rx="1.5" fill="#7C6FDE" opacity={0.85} />
            <rect x={x + 1} y={56} width="4" height={h * 0.9} rx="1.5" fill="#A3E635" opacity={0.7} />
          </g>
        );
      })}
      <line x1={0} y1={56} x2={400} y2={56} stroke="#27272A" strokeWidth="1" />
    </svg>
  );
}

interface Props {
  onOpenAeroprofile: () => void;
  onOpenHrv: () => void;
  onOpenLokii: () => void;
  onOpenDashboard: () => void;
}

export function ProjectsShowcase({
  onOpenAeroprofile,
  onOpenHrv,
  onOpenLokii,
  onOpenDashboard,
}: Props) {
  const { t } = useTranslation();
  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 scroll-mt-16">
      <FadeIn>
        <div className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">
          {t("portfolio.projects.eyebrow")}
        </div>
        <h2 className="font-display text-3xl md:text-4xl text-text tracking-tight mb-10 md:mb-14">
          {t("portfolio.projects.title")}
        </h2>
      </FadeIn>
      <FadeIn delay={100}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <ProjectCard
            eyebrow={t("portfolio.projects.aeroprofile.eyebrow")}
            title={t("portfolio.projects.aeroprofile.title")}
            pitch={t("portfolio.projects.aeroprofile.pitch")}
            tags={["Python", "FastAPI", "React", "SciPy", "Docker"]}
            appHref="https://app.aeroprofile.cc/"
            repoHref="https://github.com/loic-123/aeroprofile"
            onOpen={onOpenAeroprofile}
            visual={<WindAccent />}
          />
          <ProjectCard
            eyebrow={t("portfolio.projects.hrv.eyebrow")}
            title={t("portfolio.projects.hrv.title")}
            pitch={t("portfolio.projects.hrv.pitch")}
            highlight={t("portfolio.projects.hrv.highlight")}
            tags={["Python", "FastAPI", "React", "Signal Processing", "Claude API"]}
            appHref="https://hrv.aeroprofile.cc/"
            repoHref="https://github.com/loic-123/hrv-analysis"
            onOpen={onOpenHrv}
            visual={<HrvAccent />}
          />
          <ProjectCard
            eyebrow={t("portfolio.projects.lokii.eyebrow")}
            title={t("portfolio.projects.lokii.title")}
            pitch={t("portfolio.projects.lokii.pitch")}
            tags={["Next.js", "TypeScript", "Supabase", "Claude Haiku", "Leaflet"]}
            appHref="https://lokii.fr/"
            onOpen={onOpenLokii}
            visual={<MapAccent />}
          />
          <ProjectCard
            eyebrow={t("portfolio.projects.dashboard.eyebrow")}
            title={t("portfolio.projects.dashboard.title")}
            pitch={t("portfolio.projects.dashboard.pitch")}
            highlight={t("portfolio.projects.dashboard.highlight")}
            tags={["Python", "FastAPI", "React", "Recharts", "FIT parsing", "Docker"]}
            appHref="https://dashboard.aeroprofile.cc/"
            onOpen={onOpenDashboard}
            visual={<DashboardAccent />}
          />
        </div>
      </FadeIn>
    </section>
  );
}
