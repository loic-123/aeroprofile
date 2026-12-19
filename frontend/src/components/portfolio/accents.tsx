/**
 * Signature accents for the project cards: small abstract SVGs in the iris +
 * lime palette, one per project. Purely decorative (aria-hidden), no data.
 * Each gradient id is unique because several accents share a page.
 */

const SVG_PROPS = {
  viewBox: "0 0 400 140",
  preserveAspectRatio: "none",
  className: "absolute inset-0 w-full h-full",
  "aria-hidden": true,
} as const;

const IRIS = "rgb(var(--c-primary))";
const LIME = "rgb(var(--c-accent))";

/** AeroProfile: wind streamlines. */
export function WindAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="wind-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0" />
          <stop offset="50%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.7" />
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

/** HRV Analysis: a heart-rate variability trace. */
export function HrvAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="hrv-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={LIME} stopOpacity="0.5" />
          <stop offset="100%" stopColor={IRIS} stopOpacity="0.9" />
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

/** MCP connectors: one assistant reaching five data sources through a gate. */
export function McpAccent() {
  const sources = [18, 44, 70, 96, 122];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        {/* User-space units: the middle link is a flat line, whose bounding
            box has no height, and a box-relative gradient would not paint it. */}
        <linearGradient id="mcp-grad" gradientUnits="userSpaceOnUse" x1="92" y1="0" x2="286" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {sources.map((y) => (
        <path
          key={y}
          d={`M92 70 C150 70 150 ${y} 200 ${y} L286 ${y}`}
          stroke="url(#mcp-grad)"
          strokeWidth="1.25"
          fill="none"
          opacity={0.75}
        />
      ))}
      <line x1={200} y1={6} x2={200} y2={134} stroke={IRIS} strokeWidth="1" strokeDasharray="3 5" opacity={0.45} />
      {sources.map((y) => (
        <circle key={`g${y}`} cx={200} cy={y} r={3.5} fill="rgb(var(--c-bg-elev))" stroke={LIME} strokeWidth="1.5" />
      ))}
      <rect x={56} y={52} width={36} height={36} rx={9} fill="none" stroke={IRIS} strokeWidth="1.5" />
      {[66, 74, 82].map((x) => (
        <circle key={x} cx={x} cy={70} r={2} fill={IRIS} />
      ))}
      {sources.map((y) => (
        <g key={`s${y}`}>
          <rect x={286} y={y - 9} width={58} height={18} rx={4} fill="none" stroke={IRIS} strokeWidth="1.25" opacity={0.7} />
          <circle cx={297} cy={y} r={2} fill={LIME} />
          <line x1={305} y1={y} x2={334} y2={y} stroke={IRIS} strokeWidth="1" opacity={0.35} />
        </g>
      ))}
    </svg>
  );
}

/** Proactive agent: a message comes in, waits at the approval gate, then
 *  fans out to the services it may act on; the dashed arc is the question
 *  going back to its owner. */
export function AgentAccent() {
  const targets = [34, 70, 106];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="agent-grad" gradientUnits="userSpaceOnUse" x1="96" y1="0" x2="290" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path d="M186 55 C186 16 74 16 74 50" stroke={IRIS} strokeWidth="1" strokeDasharray="3 5" fill="none" opacity={0.5} />
      <path d="M52 52 h44 a6 6 0 0 1 6 6 v20 a6 6 0 0 1 -6 6 h-30 l-10 9 v-9 h-4 a6 6 0 0 1 -6 -6 v-20 a6 6 0 0 1 6 -6 z" fill="none" stroke={IRIS} strokeWidth="1.5" />
      {[64, 74, 84].map((x) => (
        <circle key={x} cx={x} cy={68} r={2} fill={IRIS} />
      ))}
      <line x1={102} y1={70} x2={171} y2={70} stroke="url(#agent-grad)" strokeWidth="1.25" opacity={0.8} />
      <circle cx={186} cy={70} r={15} fill="rgb(var(--c-bg-elev))" stroke={LIME} strokeWidth="1.5" />
      <path d="M179 70 l5 5 l9 -10" fill="none" stroke={LIME} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      {targets.map((y) => (
        <g key={y}>
          <path d={`M201 70 C244 70 244 ${y} 290 ${y}`} stroke="url(#agent-grad)" strokeWidth="1.25" fill="none" opacity={0.75} />
          <rect x={290} y={y - 9} width={58} height={18} rx={4} fill="none" stroke={IRIS} strokeWidth="1.25" opacity={0.7} />
          <circle cx={301} cy={y} r={2} fill={LIME} />
          <line x1={309} y1={y} x2={338} y2={y} stroke={IRIS} strokeWidth="1" opacity={0.35} />
        </g>
      ))}
    </svg>
  );
}

/** AeroJeune back-office: a file moving through its stages (three done, one
 *  waiting for a person, one to come), with the documents it produces. */
export function BackofficeAccent() {
  const stages = [56, 128, 200, 272, 344];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="backoffice-grad" gradientUnits="userSpaceOnUse" x1="56" y1="0" x2="344" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <line x1={56} y1={86} x2={272} y2={86} stroke="url(#backoffice-grad)" strokeWidth="1.5" opacity={0.85} />
      <line x1={272} y1={86} x2={344} y2={86} stroke={IRIS} strokeWidth="1" strokeDasharray="3 5" opacity={0.5} />
      {stages.map((x, i) => (
        <g key={x}>
          {i < 3 && (
            <>
              <circle cx={x} cy={86} r={11} fill="rgb(var(--c-bg-elev))" stroke={IRIS} strokeWidth="1.5" />
              <path d={`M${x - 5} 86 l4 4 l7 -8`} fill="none" stroke={IRIS} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          {i === 3 && (
            <>
              <circle cx={x} cy={86} r={15} fill="none" stroke={LIME} strokeWidth="1" opacity={0.45} />
              <circle cx={x} cy={86} r={11} fill="rgb(var(--c-bg-elev))" stroke={LIME} strokeWidth="1.5" />
              <circle cx={x} cy={86} r={3} fill={LIME} />
            </>
          )}
          {i === 4 && (
            <circle cx={x} cy={86} r={11} fill="rgb(var(--c-bg-elev))" stroke={IRIS} strokeWidth="1.25" strokeDasharray="3 4" opacity={0.6} />
          )}
        </g>
      ))}
      {[128, 200].map((x) => (
        <g key={x} opacity={0.8}>
          <line x1={x} y1={75} x2={x} y2={56} stroke={IRIS} strokeWidth="1" strokeDasharray="2 4" opacity={0.6} />
          <path d={`M${x - 11} 22 h15 l7 7 v25 h-22 z`} fill="none" stroke={IRIS} strokeWidth="1.25" />
          <line x1={x - 6} y1={36} x2={x + 6} y2={36} stroke={IRIS} strokeWidth="1" opacity={0.5} />
          <line x1={x - 6} y1={42} x2={x + 6} y2={42} stroke={IRIS} strokeWidth="1" opacity={0.5} />
          <line x1={x - 6} y1={48} x2={x + 2} y2={48} stroke={IRIS} strokeWidth="1" opacity={0.5} />
        </g>
      ))}
    </svg>
  );
}

/** Get to the Root: a claim on the surface, and the roots under it. Only a
 *  fallback: the card shows the Lab. */
export function RootAccent() {
  return (
    <svg {...SVG_PROPS}>
      <line x1={40} y1={48} x2={360} y2={48} stroke={IRIS} strokeWidth="1" strokeDasharray="3 5" opacity={0.45} />
      <line x1={200} y1={14} x2={200} y2={48} stroke={IRIS} strokeWidth="1.5" />
      {[
        "M200 48 C200 80 150 82 120 118",
        "M200 48 C200 86 182 96 172 126",
        "M200 48 C200 86 218 96 228 126",
        "M200 48 C200 80 250 82 280 118",
        "M200 48 C200 70 240 66 318 86",
        "M200 48 C200 70 160 66 82 86",
      ].map((d) => (
        <path key={d} d={d} stroke={IRIS} strokeWidth="1.25" fill="none" opacity={0.7} />
      ))}
      <circle cx={200} cy={48} r={4} fill="rgb(var(--c-bg-elev))" stroke={LIME} strokeWidth="1.5" />
    </svg>
  );
}

/** Intervals Dashboard: mirrored left/right pedal-dynamics bars. */
export function DashboardAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="dash-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.7" />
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
            <rect x={x - 5} y={56 - h} width="4" height={h} rx="1.5" fill={IRIS} opacity={0.85} />
            <rect x={x + 1} y={56} width="4" height={h * 0.9} rx="1.5" fill={LIME} opacity={0.7} />
          </g>
        );
      })}
      <line x1={0} y1={56} x2={400} y2={56} stroke="rgb(var(--c-border))" strokeWidth="1" />
    </svg>
  );
}

/** DropWise: one object, four possible routes, one of them chosen. */
export function RoutingAccent() {
  const targets = [22, 54, 86, 118];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="route-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {targets.map((y, i) => (
        <path
          key={y}
          d={`M96 70 C170 70 190 ${y} 292 ${y}`}
          stroke={i === 1 ? "url(#route-grad)" : IRIS}
          strokeWidth={i === 1 ? 2 : 1}
          opacity={i === 1 ? 1 : 0.3}
          fill="none"
        />
      ))}
      <rect x={70} y={56} width={28} height={28} rx={6} fill="none" stroke={IRIS} strokeWidth="1.5" />
      <circle cx={84} cy={70} r={4} fill={IRIS} />
      {targets.map((y, i) => (
        <circle
          key={`t${y}`}
          cx={300}
          cy={y}
          r={i === 1 ? 6 : 4}
          fill={i === 1 ? LIME : "none"}
          stroke={i === 1 ? LIME : IRIS}
          strokeWidth="1.5"
          opacity={i === 1 ? 0.9 : 0.5}
        />
      ))}
    </svg>
  );
}

/** Force Max: a barbell over a stepped load progression. */
export function StrengthAccent() {
  const steps = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="strength-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.35" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {steps.map((i) => {
        const h = 14 + i * 9 - (i === 4 ? 12 : 0);
        return (
          <rect
            key={i}
            x={52 + i * 38}
            y={116 - h}
            width={26}
            height={h}
            rx={3}
            fill="url(#strength-grad)"
            opacity={0.35 + i * 0.07}
          />
        );
      })}
      <line x1={36} y1={116} x2={372} y2={116} stroke="rgb(var(--c-border))" strokeWidth="1" />
      <g opacity={0.9}>
        <line x1={150} y1={26} x2={250} y2={26} stroke={IRIS} strokeWidth="2" />
        <rect x={138} y={14} width={8} height={24} rx={2} fill={IRIS} />
        <rect x={128} y={18} width={6} height={16} rx={2} fill={IRIS} opacity={0.7} />
        <rect x={254} y={14} width={8} height={24} rx={2} fill={IRIS} />
        <rect x={266} y={18} width={6} height={16} rx={2} fill={IRIS} opacity={0.7} />
      </g>
    </svg>
  );
}

/** NUMMUS: an effective marginal tax-rate curve with its 60 % spike. */
export function TaxAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="tax-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.5" />
          <stop offset="55%" stopColor={LIME} stopOpacity="0.9" />
          <stop offset="100%" stopColor={IRIS} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {[40, 75, 110].map((y) => (
        <line key={y} x1={0} y1={y} x2={400} y2={y} stroke={IRIS} strokeWidth="0.5" opacity={0.12} />
      ))}
      <path
        d="M0 112 L90 112 L90 92 L210 92 L210 36 L276 36 L276 78 L400 78"
        stroke="url(#tax-grad)"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      <rect x={210} y={36} width={66} height={104} fill={LIME} opacity={0.06} />
      <text x={243} y={27} textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill={LIME} opacity={0.9}>
        60%
      </text>
    </svg>
  );
}

/** AeroJeune Academy: a climbing flight path with waypoints. */
export function FlightAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="flight-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.2" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M10 118 C110 116 150 96 210 70 S320 30 388 22"
        stroke="url(#flight-grad)"
        strokeWidth="2"
        strokeDasharray="1 7"
        strokeLinecap="round"
        fill="none"
      />
      {[
        [96, 108],
        [190, 79],
        [292, 42],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={4} fill="rgb(var(--c-bg-elev))" stroke={IRIS} strokeWidth="1.5" />
      ))}
      <path d="M388 22 l-16 -3 l5 6 l-3 7 z" fill={LIME} opacity={0.9} />
    </svg>
  );
}

/** MSSD: evidence going down, then climbing over the alarm threshold. */
export function DriftAccent() {
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <linearGradient id="drift-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.25" />
          <stop offset="60%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <line x1={0} y1={34} x2={400} y2={34} stroke={LIME} strokeWidth="1.25" strokeDasharray="6 5" opacity={0.7} />
      <line x1={232} y1={10} x2={232} y2={132} stroke={IRIS} strokeWidth="1" strokeDasharray="2 5" opacity={0.5} />
      <path
        d="M10 62 L40 68 L70 74 L100 84 L130 90 L160 99 L190 106 L220 114 L240 112 L262 96 L284 92 L306 70 L328 58 L350 34 L366 22"
        stroke="url(#drift-grad)"
        strokeWidth="2.25"
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d="M10 64 L70 82 L130 100 L190 117 L240 126 L284 112 L328 104 L366 86"
        stroke={IRIS}
        strokeWidth="1.25"
        fill="none"
        opacity={0.35}
      />
      <circle cx={366} cy={22} r={4.5} fill={LIME} />
    </svg>
  );
}

/** Microrobot: a tilted body with two spheres, inside its diffraction rings. */
export function MicrorobotAccent() {
  return (
    <svg {...SVG_PROPS} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="microrobot-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={IRIS} stopOpacity="0.9" />
          <stop offset="100%" stopColor={LIME} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {[34, 48, 63, 79, 96, 114].map((r, i) => (
        <circle key={r} cx={200} cy={70} r={r} stroke={IRIS} strokeWidth="1.25" fill="none" opacity={0.5 - i * 0.075} />
      ))}
      <g transform="rotate(-24 200 70)">
        <ellipse cx={200} cy={70} rx={25} ry={10} stroke="url(#microrobot-grad)" strokeWidth="2" fill="rgb(var(--c-bg-elev))" />
        <circle cx={189} cy={70} r={4.5} fill={LIME} opacity={0.9} />
        <circle cx={211} cy={70} r={4.5} fill={LIME} opacity={0.9} />
      </g>
    </svg>
  );
}

/** Cyclones: the same spiral on both sides of the equator, mirrored. */
export function CycloneAccent() {
  const spiral = "M0 0 C6 -8 20 -4 18 10 C15 28 -14 28 -24 10 C-36 -14 -10 -40 22 -32";
  return (
    <svg {...SVG_PROPS} preserveAspectRatio="xMidYMid slice">
      <line x1={0} y1={70} x2={400} y2={70} stroke={IRIS} strokeWidth="1" strokeDasharray="3 6" opacity={0.6} />
      <g transform="translate(128 40) scale(0.85)">
        <path d={spiral} stroke={IRIS} strokeWidth="2.25" strokeLinecap="round" fill="none" opacity={0.95} />
      </g>
      <g transform="translate(272 100) scale(0.85 -0.85)">
        <path d={spiral} stroke={LIME} strokeWidth="2.25" strokeLinecap="round" fill="none" opacity={0.85} />
      </g>
      <path d="M160 44 C196 52 214 66 240 88" stroke={IRIS} strokeWidth="1.25" strokeDasharray="1 6" strokeLinecap="round" fill="none" opacity={0.8} />
    </svg>
  );
}

/** PavMap: a winding road cut into segments, one of them in poor condition. */
export function RoadAccent() {
  const stretches = [
    { d: "M30 104 C70 96 92 70 128 66", tone: IRIS, opacity: 0.9 },
    { d: "M136 65 C170 62 186 88 220 88", tone: IRIS, opacity: 0.55 },
    { d: "M228 87 C258 85 270 52 300 46", tone: LIME, opacity: 0.95 },
    { d: "M308 44 C330 40 350 44 372 36", tone: IRIS, opacity: 0.9 },
  ];
  return (
    <svg {...SVG_PROPS} preserveAspectRatio="xMidYMid slice">
      {stretches.map((s) => (
        <path key={s.d} d={s.d} stroke={s.tone} strokeWidth="4" strokeLinecap="round" fill="none" opacity={s.opacity} />
      ))}
      <path d="M264 22 C253 22 245 30 245 40 C245 52 258 62 264 70 C270 62 283 52 283 40 C283 30 275 22 264 22 Z" stroke={LIME} strokeWidth="1.75" fill={LIME} fillOpacity={0.12} />
      <circle cx={264} cy={40} r={5} fill={LIME} opacity={0.9} />
    </svg>
  );
}

/** 48 hours at APRIL: a sailing boat on two lines of water. */
export function SailAccent() {
  return (
    <svg {...SVG_PROPS} preserveAspectRatio="xMidYMid slice">
      <path d="M206 18 L206 92 L162 92 Z" stroke={IRIS} strokeWidth="1.75" strokeLinejoin="round" fill={IRIS} fillOpacity={0.14} />
      <path d="M213 34 L213 92 L242 92 Z" stroke={LIME} strokeWidth="1.75" strokeLinejoin="round" fill={LIME} fillOpacity={0.12} />
      <path d="M154 99 L250 99 L238 112 L170 112 Z" stroke={IRIS} strokeWidth="1.75" strokeLinejoin="round" fill="none" />
      <path d="M0 119 Q25 112 50 119 T100 119 T150 119 T200 119 T250 119 T300 119 T350 119 T400 119" stroke={IRIS} strokeWidth="1.5" fill="none" opacity={0.6} />
      <path d="M0 130 Q25 124 50 130 T100 130 T150 130 T200 130 T250 130 T300 130 T350 130 T400 130" stroke={LIME} strokeWidth="1.25" fill="none" opacity={0.4} />
    </svg>
  );
}
