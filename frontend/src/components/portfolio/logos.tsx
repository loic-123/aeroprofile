import type { CSSProperties } from "react";

interface LogoDef {
  /** Root-relative URL of the mark, used as a CSS mask. */
  src: string;
  /** Width / height of the artwork. */
  ratio: number;
  /** Optical correction: a stacked logo needs more height than a one-line
   *  wordmark to carry the same visual weight. Multiplies the base height. */
  k: number;
}

/**
 * Official marks of the schools and companies of the journey, keyed by the
 * name used in PortfolioJourney. Vector files come from Wikimedia Commons
 * (HEC Paris, IMT Nord Europe, Safran, Decathlon) and from each
 * organisation's own website (Imperial, Ochy, Stanislas, AeroJeune), cleaned
 * with SVGO and otherwise unaltered. The Stanislas crest is a raster alpha
 * mask: its vector file weighs 176 kB for a mark shown at about 30 px.
 */
const LOGOS: Record<string, LogoDef> = {
  "HEC Paris": { src: "/portfolio/logos/hec.svg", ratio: 192.756 / 101, k: 1.65 },
  "Imperial College London": { src: "/portfolio/logos/imperial.svg", ratio: 727 / 80, k: 0.62 },
  "IMT Nord Europe": { src: "/portfolio/logos/imt.svg", ratio: 547 / 323, k: 1.65 },
  "Safran Aircraft Engines": { src: "/portfolio/logos/safran.svg", ratio: 1000 / 209.827, k: 1 },
  "Decathlon Digital": { src: "/portfolio/logos/decathlon.svg", ratio: 1958 / 389, k: 1.05 },
  Ochy: { src: "/portfolio/logos/ochy.svg", ratio: 907 / 290, k: 1.2 },
  AeroJeune: { src: "/portfolio/logos/aerojeune.webp", ratio: 454 / 150, k: 2 },
  "Collège Stanislas": { src: "/portfolio/logos/stanislas.webp", ratio: 155 / 169, k: 2.2 },
};

interface Props {
  /** Organisation name, as written in the journey. */
  org: string;
  /** Height in px of a plain one-line wordmark; each logo scales from it. */
  base: number;
  /** True when the name is already written next to the logo. */
  decorative?: boolean;
  className?: string;
}

/**
 * One organisation's logo, drawn in the current text colour.
 *
 * The file is used as a CSS mask over a `currentColor` fill (.portfolio-logo
 * in index.css), so every mark takes the same single tint and follows the
 * light and dark themes, whatever its original colours.
 */
export function OrgLogo({ org, base, decorative = false, className = "" }: Props) {
  const logo = LOGOS[org];
  if (!logo) return null;
  const style = {
    "--logo": `url("${logo.src}")`,
    height: `${(base * logo.k) / 16}rem`,
    aspectRatio: String(logo.ratio),
  } as CSSProperties;
  return decorative ? (
    <span aria-hidden className={`portfolio-logo ${className}`} style={style} />
  ) : (
    <span role="img" aria-label={org} className={`portfolio-logo ${className}`} style={style} />
  );
}
