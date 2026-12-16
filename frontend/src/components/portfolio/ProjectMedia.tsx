import { useReducedMotion } from "framer-motion";
import { ArrowDownToLine, FileText, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * What a project really produced, shown as it is: silent loops rendered from
 * the saved runs, slides and photos, the report itself. The pictures carry no
 * text, since the site has two languages: their labels are in the page.
 */

const FRAME = "rounded-2xl border border-border bg-panel shadow-e1";
const CAPTION = "mt-3 text-[13px] leading-relaxed text-muted";

/**
 * Narrows a visual so that all of it fits in the window, under the header,
 * with its legend. `reserve` is the height taken by everything around it and
 * `frame` the width its card adds, in rem. Below 40rem wide, a visual is too
 * small to read: a phone held sideways scrolls instead.
 */
export function fitToScreen(ratio: number, reserve = 8, frame = 0): CSSProperties {
  return { maxWidth: `max(40rem, calc((100svh - ${reserve}rem) * ${ratio.toFixed(4)} + ${frame}rem))` };
}

// ── Silent loops ───────────────────────────────────────────────────────────

/** A name set on one of the strips of a video, at a share of its height. */
export interface VideoLabel {
  /** Distance from the top of the video, in percent. */
  top: number;
  /** Distance from the left, in percent, when panels stand side by side. */
  left?: number;
  text: string;
}

interface LoopVideoProps {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** What the video shows, for someone who does not see it. */
  label: string;
  fr: boolean;
  labels?: VideoLabel[];
  /** Height of the button, in percent, when the corner holds something to read. */
  controlBottom?: number;
  className?: string;
}

/**
 * Plays only while it is on screen, and never by itself for someone who asked
 * for less motion. The button stops it for good (WCAG 2.2.2). Nothing is
 * downloaded before the first play: the poster stands in.
 */
export function LoopVideo({ src, poster, width, height, label, fr, labels, controlBottom = 0, className = "" }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stopped.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const action = playing ? (fr ? "Mettre la vidéo en pause" : "Pause the video") : fr ? "Lire la vidéo" : "Play the video";
  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#0b0e1a] ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      />
      {labels?.map((l) => (
        <span
          key={l.text}
          className="pointer-events-none absolute rounded-md bg-[#0b0e1a]/75 px-2 py-0.5 text-[11px] font-medium leading-snug text-white sm:px-2.5 sm:py-1 sm:text-[13px]"
          style={{ top: `calc(${l.top}% + 0.5rem)`, left: `calc(${l.left ?? 0}% + 0.5rem)` }}
        >
          {l.text}
        </span>
      ))}
      <button
        type="button"
        onClick={toggle}
        aria-label={action}
        title={action}
        style={{ bottom: `calc(${controlBottom}% + 0.5rem)` }}
        className="absolute right-2 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-[#0b0e1a]/75 text-white transition-colors duration-base hover:bg-[#0b0e1a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3"
      >
        {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden className="translate-x-px" />}
      </button>
    </div>
  );
}

interface MediaFigureProps {
  /** Width over height of what it holds, to keep it whole on the screen. */
  ratio: number;
  legend?: ReactNode;
  caption?: ReactNode;
  children: ReactNode;
}

/** A framed visual (video, picture) with its legend and its caption. */
export function MediaFigure({ ratio, legend, caption, children }: MediaFigureProps) {
  return (
    <figure className="mx-auto my-0" style={fitToScreen(ratio, 13, 3)}>
      <div className={`${FRAME} space-y-5 p-3 sm:p-4 md:p-6`}>
        {children}
        {legend}
      </div>
      {caption && <figcaption className={CAPTION}>{caption}</figcaption>}
    </figure>
  );
}

/** Colour and meaning, under a picture. */
export function Legend({ items }: { items: { color: string; text: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-strong">
      {items.map((i) => (
        <li key={i.text} className="flex items-center gap-2.5">
          <span aria-hidden className="h-3 w-3 shrink-0 rounded-full border border-muted/50" style={{ backgroundColor: i.color }} />
          {i.text}
        </li>
      ))}
    </ul>
  );
}

// ── Pictures ───────────────────────────────────────────────────────────────

interface PictureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  /** Set for a picture with small text: what its link says. It opens the file. */
  zoom?: string;
}

/** A slide, a photo, a plot: on its own, with a caption. */
export function Picture({ src, alt, width, height, caption, zoom }: PictureProps) {
  const image = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full rounded-2xl border border-border-strong shadow-e2"
    />
  );
  return (
    <figure className="mx-auto my-0" style={fitToScreen(width / height)}>
      {zoom ? (
        <a href={src} target="_blank" rel="noopener noreferrer" title={zoom} className="block cursor-zoom-in rounded-2xl">
          {image}
          <span className="sr-only">{zoom}</span>
        </a>
      ) : (
        image
      )}
      {caption && <figcaption className={CAPTION}>{caption}</figcaption>}
    </figure>
  );
}

// ── The technical part ─────────────────────────────────────────────────────

/** One formula, then what each symbol stands for. */
export function Formula({ children, terms }: { children: ReactNode; terms: { symbol: ReactNode; text: string }[] }) {
  return (
    <div className={`${FRAME} px-5 py-6 md:px-8 md:py-7`}>
      <p className="overflow-x-auto whitespace-nowrap pb-1 text-center font-serif text-[15px] lining-nums text-text sm:text-lg md:text-2xl">{children}</p>
      <dl className="mt-5 grid gap-x-8 gap-y-2.5 border-t border-border/60 pt-5 text-sm leading-relaxed text-muted-strong md:grid-cols-2">
        {terms.map((t) => (
          <div key={t.text} className="flex gap-3">
            <dt className="min-w-[3rem] shrink-0 font-serif text-base italic lining-nums text-text">{t.symbol}</dt>
            <dd>{t.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export interface Spec {
  label: string;
  value: string;
}

/** The settings of a run or of a model, for the reader who wants to redo it. */
export function SpecSheet({ specs }: { specs: Spec[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
      {specs.map((s, i) => (
        <div
          key={s.label}
          className={`bg-panel px-5 py-4 md:px-7 ${specs.length % 2 === 1 && i === specs.length - 1 ? "md:col-span-2" : ""}`}
        >
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{s.label}</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-text">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface DataTableProps {
  head: string[];
  /** First cell: the name of the row. */
  rows: ReactNode[][];
  /** The row to set apart: the one that was kept. */
  strong?: number;
  caption?: ReactNode;
  minWidth?: number;
}

/** A few rows of figures, scrolled sideways on a phone. */
export function DataTable({ head, rows, strong, caption, minWidth = 560 }: DataTableProps) {
  return (
    <figure className="m-0">
      <div className={`${FRAME} overflow-x-auto px-5 py-3 md:px-8 md:py-4`}>
        <table className="w-full text-left" style={{ minWidth }}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h} scope="col" className={`py-3 text-[13px] font-semibold leading-snug text-muted-strong ${i ? "pl-3 sm:pl-5" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={`border-t border-border/60 ${i === strong ? "font-semibold text-text" : "text-muted-strong"}`}>
                <th scope="row" className="py-3.5 text-sm font-semibold leading-snug text-text sm:text-[15px]">
                  {r[0]}
                </th>
                {r.slice(1).map((cell, j) => (
                  <td key={j} className="py-3.5 pl-3 text-sm leading-snug tabular-nums sm:pl-5">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className={CAPTION}>{caption}</figcaption>}
    </figure>
  );
}

// ── The report ─────────────────────────────────────────────────────────────

interface PaperLinkProps {
  href: string;
  /** Title of the document, in its own language. */
  title: string;
  /** Length, language, size. */
  meta: string;
  text: ReactNode;
  action: string;
}

/** The report itself, opened in a new tab. */
export function PaperLink({ href, title, meta, text, action }: PaperLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/[0.06] px-5 py-5 transition-colors duration-base hover:border-primary-border hover:bg-primary/10 md:gap-6 md:px-8 md:py-6"
    >
      <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary sm:grid">
        <FileText size={22} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug text-text md:text-xl">{title}</span>
        <span className="mt-1 block font-mono text-[11px] leading-relaxed text-muted">{meta}</span>
        <span className="mt-2.5 block text-sm leading-relaxed text-muted-strong md:text-[15px]">{text}</span>
        <span className="mt-3.5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {action}
          <ArrowDownToLine size={15} aria-hidden className="transition-transform duration-base group-hover:translate-y-0.5" />
        </span>
      </span>
    </a>
  );
}
