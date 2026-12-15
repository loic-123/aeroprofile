import { FadeIn } from "../ui/FadeIn";
import { useLang } from "./lang";
import { MoreLink, SECTION_Y, WRAP } from "./layout";
import { PAGE_PATH } from "./routes";

const PHOTO = "block w-full rounded-2xl border border-border/60 object-cover";

/**
 * The personal note on the landing: one photo and a few lines beside it,
 * about as tall as the photo, with a link to the about page.
 */
export function AboutTeaser({ onMore }: { onMore: () => void }) {
  const { fr, pick } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className={`${WRAP} ${SECTION_Y} scroll-mt-10`}>
      <FadeIn>
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <figure className="m-0 lg:col-span-5">
            {/* Same shot as the opening of the about page, cropped to 3:2
                around the rider. */}
            <img
              src="/portfolio/ride-corner-1280.webp"
              srcSet="/portfolio/ride-corner-1280.webp 1280w, /portfolio/ride-corner-2400.webp 2400w"
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt={
                fr
                  ? "Loïc en descente, penché dans un virage en sous-bois, sur la GFNY Grand Ballon"
                  : "Loïc descending, leaning into a wooded corner, at the GFNY Grand Ballon"
              }
              width={2400}
              height={1263}
              loading="lazy"
              decoding="async"
              className={`${PHOTO} aspect-[3/2] object-[42%_50%]`}
            />
            <figcaption className="mt-3 text-[13px] text-muted">
              {fr
                ? "GFNY Grand Ballon, massif des Vosges, juillet 2026."
                : "GFNY Grand Ballon, Vosges mountains, July 2026."}
            </figcaption>
          </figure>
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">
              {fr ? "À propos" : "About"}
            </p>
            <h2
              id="about-title"
              className="font-display text-3xl md:text-5xl leading-[1.08] text-text tracking-tight mb-6 text-balance"
            >
              {fr ? "En dehors du code." : "Away from code."}
            </h2>
            <p className="max-w-[62ch] text-base md:text-[17px] leading-relaxed text-muted-strong text-pretty mb-8">
              {fr
                ? "Triathlon, vélo et course à pied, judo, danse à deux (rock, salsa, bachata), et tout ce qui vole. Le sport nourrit aussi ce que je construis : AeroProfile est né d'une question de cycliste, comprendre pourquoi mon père et moi avons une dizaine de watts d'écart sur les mêmes routes bretonnes."
                : "Triathlon, cycling and running, judo, partner dancing (rock, salsa, bachata), and anything that flies. Sport also feeds what I build: AeroProfile started as a cyclist's question, understanding why my dad and I are ten-odd watts apart on the same Breton roads."}
            </p>
            <MoreLink href={PAGE_PATH.about} onNavigate={onMore}>
              {pick({ fr: "À propos de moi", en: "About me" })}
            </MoreLink>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

/** The bio in short titled notes, side by side, so that it can be skimmed. */
const NOTES = [
  {
    label: { fr: "À HEC", en: "At HEC" },
    text: {
      fr: "Le «\u00a0monsieur IA\u00a0», c'est moi\u00a0: mes amis me croisent rarement sans Claude ouvert, et j'ai toujours un nouvel agent ou un nouveau service en chantier. J'ai même instauré un couvre-feu, pour que Claude refuse de coder avec moi tard le soir.",
      en: "I'm the AI guy: my friends rarely see me without Claude open, and I'm always building a new agent or service. I even set up a curfew so Claude stops coding with me late at night.",
    },
  },
  {
    label: { fr: "Ce qui me fait avancer", en: "What drives me" },
    text: {
      fr: "La curiosité, le goût du travail bien fait, et ce moment où des gens se servent pour de bon de quelque chose que j'ai construit.",
      en: "Curiosity, wanting to do things well, and the moment people actually use something I built.",
    },
  },
  {
    label: { fr: "Mes projets", en: "My projects" },
    text: {
      fr: "Souvent, le client, c'est moi\u00a0: un assistant sur mon serveur, des outils pour mes entraînements. Les autres partent du besoin de quelqu'un que j'ai pris le temps d'écouter, comme un coach et son classeur Excel.",
      en: "Often the client is me: an assistant on my server, tools for my training. The others started from the need of someone I took the time to listen to, like a coach and his Excel workbook.",
    },
  },
  {
    label: { fr: "Ce à quoi je tiens", en: "What I care about" },
    text: {
      fr: "Des chiffres honnêtes, avec leurs limites écrites noir sur blanc, et des garde-fous placés dans le code plutôt que dans la bonne volonté d'un modèle.",
      en: "Honest numbers, with their limits written down, and guardrails that live in code rather than in a model's goodwill.",
    },
  },
];

/**
 * About page of the portfolio (/a-propos): a short first-person bio, opened
 * by a full-bleed cycling photo and set beside a three-photo mosaic. The
 * longer AeroProfile origin story stays on the CdA app's own About page
 * (about.p1..p4 i18n keys); this one covers the whole body of work.
 *
 * The opening photo is the first thing on the page, so it loads eagerly; the
 * mosaic is lazy-loaded. All have intrinsic dimensions, so nothing shifts
 * when they arrive.
 */
export function PortfolioAbout() {
  const { fr, pick } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-14">
      {/* Full-bleed opening photo, faded into the page at both ends. */}
      <div className="relative overflow-hidden">
        <img
          src="/portfolio/ride-corner-1280.webp"
          srcSet="/portfolio/ride-corner-1280.webp 1280w, /portfolio/ride-corner-2400.webp 2400w"
          sizes="100vw"
          alt={
            fr
              ? "Loïc en descente, penché dans un virage en sous-bois, sur la GFNY Grand Ballon"
              : "Loïc descending, leaning into a wooded corner, at the GFNY Grand Ballon"
          }
          width={2400}
          height={1263}
          decoding="async"
          // The clip trims the last two rows: at a fractional height the
          // photo's bottom edge otherwise shows through the fade as a faint
          // line, visible on the light palette.
          className="block w-full aspect-[19/10] min-h-[320px] max-h-[86svh] object-cover object-[42%_50%] [clip-path:inset(0_0_2px_0)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-bg to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-1 h-[42%] bg-gradient-to-t from-bg from-[3%] via-bg/70 to-transparent" />
      </div>

      <div className={`${WRAP} relative -mt-20 md:-mt-32 pb-20 md:pb-28`}>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <FadeIn>
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-4">
                {fr ? "À propos" : "About"}
              </p>
              {/* The section is a page of its own (/a-propos): its title is
                  the h1 and takes focus after a client-side navigation. */}
              <h1
                id="about-title"
                tabIndex={-1}
                className="font-display text-3xl md:text-5xl leading-[1.08] text-text tracking-tight mb-4 text-balance focus-visible:outline-none"
              >
                {fr ? "Un besoin bien compris finit souvent en produit." : "A need well understood tends to end up as a product."}
              </h1>
              {/* His own words: kept in English on the French page too. */}
              <blockquote lang="en" className="m-0 mb-9 border-l-2 border-primary pl-5 text-lg md:text-xl leading-snug text-text text-pretty">
                <p>“We can always try. I'd rather show it live than on a slide.”</p>
              </blockquote>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="text-base md:text-[17px] leading-relaxed text-text text-pretty">
                {fr
                  ? "Ingénieur IA de formation (IMT Nord Europe, Imperial College London), aujourd'hui à HEC Paris en product management. Je cherche un poste de Forward Deployed Engineer, au plus près du client, du besoin jusqu'à la mise en production."
                  : "An AI engineer by training (IMT Nord Europe, Imperial College London), now at HEC Paris in product management. I am looking for a Forward Deployed Engineer role, close to the client, from the need to production."}
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={160} className="lg:col-span-7 lg:pt-36">
            <figure className="m-0">
              <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-4">
                <img
                  src="/portfolio/ride-summit-smile.webp"
                  alt={
                    fr
                      ? "Loïc tout sourire en danseuse sur son vélo Canyon, sous le sommet du Grand Ballon et son radar"
                      : "Loïc smiling, out of the saddle on his Canyon bike, below the Grand Ballon summit and its radar dome"
                  }
                  width={960}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className={`${PHOTO} row-span-2 h-full`}
                />
                <img
                  src="/portfolio/ride-profile.webp"
                  alt={
                    fr
                      ? "Loïc de profil sur son vélo Canyon vert d'eau, dans les chaumes des Vosges"
                      : "Loïc in profile on his sea-green Canyon bike, on the Vosges high pastures"
                  }
                  width={1100}
                  height={735}
                  loading="lazy"
                  decoding="async"
                  className={`${PHOTO} aspect-[16/10]`}
                />
                <img
                  src="/portfolio/ride-group.webp"
                  alt={
                    fr
                      ? "Loïc, souriant, au milieu d'un groupe de coureurs sur une route de crête"
                      : "Loïc, smiling, in the middle of a group of riders on a ridge road"
                  }
                  width={1040}
                  height={650}
                  loading="lazy"
                  decoding="async"
                  className={`${PHOTO} aspect-[16/10]`}
                />
              </div>
              <figcaption className="mt-4 text-[13px] text-muted">
                {fr
                  ? "GFNY Grand Ballon, massif des Vosges, juillet 2026."
                  : "GFNY Grand Ballon, Vosges mountains, July 2026."}
              </figcaption>
            </figure>
            <p className="mt-5 text-[15px] md:text-base leading-relaxed text-muted-strong text-pretty">
              <span className="font-semibold text-text">{fr ? "En dehors du code" : "Away from code"}</span>
              {fr
                ? "\u00a0: triathlon, vélo et course à pied, judo, danse à deux (rock, salsa, bachata), et tout ce qui vole."
                : ": triathlon, cycling and running, judo, partner dancing (rock, salsa, bachata), and anything that flies."}
            </p>
          </FadeIn>
        </div>

        <FadeIn>
          <dl className="mt-14 md:mt-20 grid gap-x-10 gap-y-9 border-t border-border pt-10 md:grid-cols-2 xl:grid-cols-4">
            {NOTES.map(({ label, text }) => (
              <div key={label.en}>
                <dt className="mb-2 text-base font-semibold text-text">{pick(label)}</dt>
                <dd className="m-0 text-[15px] leading-relaxed text-muted-strong text-pretty">{pick(text)}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
