import { FadeIn } from "../ui/FadeIn";
import { useLang } from "./lang";

/**
 * About section of the portfolio landing: a short first-person bio. The
 * longer AeroProfile origin story stays on the CdA app's own About page
 * (about.p1..p4 i18n keys); this one covers the whole body of work.
 */
export function PortfolioAbout() {
  const { fr } = useLang();
  const name = <span className="text-text font-medium">Loïc</span>;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24 scroll-mt-16"
    >
      <FadeIn>
        <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-4">
          {fr ? "À propos" : "About"}
        </p>
        <h2 id="about-title" className="font-display text-3xl md:text-4xl text-text tracking-tight mb-8 text-balance">
          {fr ? "Une question qui traîne finit souvent en produit." : "A lingering question tends to end up as a product."}
        </h2>
      </FadeIn>
      <FadeIn delay={100}>
        <div className="space-y-5 text-[15px] leading-relaxed text-muted-strong text-justify hyphens-auto">
          {fr ? (
            <>
              <p>
                {name}. Ingénieur IA de formation (IMT Nord Europe, Imperial College London), aujourd'hui à HEC
                Paris en product management. Ce qui m'intéresse, c'est le trajet complet : comprendre un vrai
                problème, décider quoi construire, le construire, puis le faire tourner en production avec de
                vrais utilisateurs.
              </p>
              <p>
                La plupart de ces projets partent d'une question que je n'arrivais pas à laisser en suspens.
                Pourquoi mon père et moi avons une dizaine de watts d'écart sur les mêmes routes bretonnes
                (AeroProfile). Comment faire réviser le BIA à plus d'élèves que nos cours en direct ne peuvent en
                accueillir (AeroJeune Academy). Quoi faire d'un objet qu'on s'apprête à jeter (DropWise).
              </p>
              <p>
                Je tiens à deux choses dans ce que je livre : des chiffres honnêtes, avec leur incertitude et
                leurs limites écrites noir sur blanc, et des garde-fous placés dans le code plutôt que dans la
                bonne volonté d'un modèle.
              </p>
              <p className="text-muted">
                En dehors du code : triathlon, vélo et course à pied, judo, danse à deux, et tout ce qui vole.
              </p>
            </>
          ) : (
            <>
              <p>
                {name}. An AI engineer by training (IMT Nord Europe, Imperial College London), now at HEC Paris
                in product management. What I care about is the whole journey: understanding a real problem,
                deciding what to build, building it, then running it in production with real users.
              </p>
              <p>
                Most of these projects started from a question I could not leave alone. Why my dad and I are
                ten-odd watts apart on the same Breton roads (AeroProfile). How to help more students revise
                for the BIA than our live classes can seat (AeroJeune Academy). What to do with something you
                are about to throw away (DropWise).
              </p>
              <p>
                Two things matter to me in what I ship: honest numbers, with their uncertainty and their
                limits written down, and guardrails that live in code rather than in a model's goodwill.
              </p>
              <p className="text-muted">
                Away from code: triathlon, cycling and running, judo, partner dancing, and anything that flies.
              </p>
            </>
          )}
        </div>
      </FadeIn>
    </section>
  );
}
