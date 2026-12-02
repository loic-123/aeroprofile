import { ProjectPage } from "../components/portfolio/ProjectPage";
import { TaxAccent } from "../components/portfolio/accents";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for NUMMUS (aeroprofile.cc/projets/nummus).
 * A product sprint at Imperial College London (AI Ventures), team of five.
 * Shown for the product-discovery work: assumptions, a data-driven test that
 * rejected the core one, the pivot, then the MVP. Repo is private; the MVP
 * landing is public on Vercel.
 */
export function ProjectNummusPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir le MVP" : "Open the MVP"}
      appUrl="https://venture-hackathon-imperial.vercel.app/"
      visual={<TaxAccent />}
      eyebrow={fr ? "Projet · product sprint, Imperial College London" : "Project · product sprint, Imperial College London"}
      title="NUMMUS"
      tags={["React", "TypeScript", "Vite", "Python", "Claude (NLP)", "Product discovery", "Mom Test"]}
      tagline={
        fr
          ? "Une plateforme d'intelligence fiscale pour les salariés britanniques qui gagnent entre 80 000 et 125 000 £, piégés par un taux marginal effectif de 60 %. Un sprint produit complet : hypothèses critiques, validation par la donnée, pivot, puis MVP."
          : "A tax-intelligence platform for UK professionals earning £80k to £125k, caught in a 60% effective marginal rate. A full product sprint: critical assumptions, data-driven validation, a pivot, then an MVP."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Développement du MVP et des analyses de validation, en équipe de 5" },
              { label: "Période", value: "Février à avril 2026" },
              { label: "Contexte", value: "AI Ventures Product Sprint, Imperial College London" },
              { label: "Traction", value: "52 inscrits en liste d'attente, sans acquisition payante" },
            ]
          : [
              { label: "Role", value: "Built the MVP and the validation analyses, in a team of 5" },
              { label: "Period", value: "February to April 2026" },
              { label: "Context", value: "AI Ventures Product Sprint, Imperial College London" },
              { label: "Traction", value: "52 waitlist sign-ups, zero paid acquisition" },
            ]
      }
      shotsHeading={fr ? "Aperçu du MVP" : "MVP preview"}
      shots={[
        {
          src: "/portfolio/shot-nummus.webp",
          alt: fr
            ? "Page d'accueil du MVP NUMMUS : « Stop Losing Money to the 60% Tax Trap »"
            : "NUMMUS MVP landing page: \"Stop Losing Money to the 60% Tax Trap\"",
          width: 1264,
          height: 790,
          caption: fr
            ? "La page d'accueil utilisée pour le test de marché. Les chiffres affichés dans l'encart sont des données de démonstration."
            : "The landing page used for the market test. The figures shown in the panel are demonstration data.",
        },
      ]}
      overview={
        fr
          ? [
              {
                title: "Le problème",
                body: (
                  <>
                    <p>
                      Au Royaume-Uni, entre 100 000 et 125 140 £ de revenu, l'abattement personnel disparaît
                      progressivement : le taux marginal effectif atteint 60 %. S'y ajoutent la reprise des
                      allocations familiales, le remboursement des prêts étudiants et les plafonds de
                      cotisation retraite, autant de seuils qui se cumulent et que la plupart des concernés
                      ne voient pas venir.
                    </p>
                    <p>
                      Un comptable coûte cher et intervient après coup. L'idée de départ : un outil qui montre
                      ces seuils à l'avance et permet de simuler une décision (prime, versement retraite,
                      salary sacrifice) avant de la prendre.
                    </p>
                  </>
                ),
              },
              {
                title: "La démarche : tester avant de construire",
                body: (
                  <>
                    <p>
                      Nous avons listé sept hypothèses critiques et monté trois expériences pour les
                      attaquer. La plus instructive portait sur l'hypothèse centrale : « la fiscalité est la
                      première source de stress financier de cette population ».
                    </p>
                    <p>
                      Pour la tester, nous avons collecté 5 077 posts sur deux communautés Reddit et classé chacun
                      de deux façons : par mots-clés, transparent mais rigide, et par un modèle de langage,
                      plus nuancé. Sur la communauté la plus ciblée (2 095 posts), la fiscalité ressort comme
                      préoccupation principale dans 28,7 % des cas avec les mots-clés et 29,0 % avec le
                      modèle, loin du seuil de 50 % que nous nous étions fixé. Hypothèse réfutée.
                    </p>
                    <p>
                      D'où le pivot : la fiscalité reste le point d'entrée, mais le produit devient une vue
                      d'ensemble des finances. Sept entretiens menés selon la méthode du Mom Test ont ensuite
                      désigné le simulateur de scénarios comme fonctionnalité la plus attendue, et une page
                      d'accueil de test a recueilli 52 inscriptions sans acquisition payante.
                    </p>
                  </>
                ),
              },
              {
                title: "Le produit",
                body: (
                  <>
                    <p>
                      Quatre briques : un traducteur de politique fiscale (taux effectifs personnalisés et
                      seuils franchis), un simulateur de scénarios, un calendrier des échéances et des zones
                      à risque, et une vue d'ensemble qui réunit revenus, retraite, abattements et
                      prestations.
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
                      In the UK, between £100,000 and £125,140 of income, the personal allowance tapers away:
                      the effective marginal rate reaches 60%. On top come the Child Benefit clawback, student
                      loan repayments and pension allowance limits, thresholds that compound and that most of
                      the people affected do not see coming.
                    </p>
                    <p>
                      An accountant is expensive and works after the fact. The starting idea: a tool that
                      shows these thresholds ahead of time and lets you simulate a decision (bonus, pension
                      contribution, salary sacrifice) before making it.
                    </p>
                  </>
                ),
              },
              {
                title: "The approach: test before building",
                body: (
                  <>
                    <p>
                      We listed seven critical assumptions and set up three experiments against them. The most
                      instructive one targeted the core assumption: "tax is this population's first source of
                      financial stress".
                    </p>
                    <p>
                      To test it, we collected 5,077 posts from two Reddit communities and classified each one
                      two ways: by keywords, transparent but rigid, and with a language model, more nuanced.
                      On the most targeted community (2,095 posts), tax comes out as the primary concern in
                      28.7% of cases with keywords and 29.0% with the model, far from the 50% threshold we had
                      set ourselves. Assumption rejected.
                    </p>
                    <p>
                      Hence the pivot: tax remains the entry point, but the product becomes a holistic view of
                      one's finances. Seven interviews run with the Mom Test method then singled out the
                      scenario simulator as the most wanted feature, and a test landing page collected 52
                      sign-ups with zero paid acquisition.
                    </p>
                  </>
                ),
              },
              {
                title: "The product",
                body: (
                  <>
                    <p>
                      Four building blocks: a policy translator (personalised effective rates and thresholds
                      crossed), a scenario simulator, a calendar of deadlines and danger zones, and a holistic
                      view that brings together income, pension, allowances and benefits.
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
                title: "Deux classifieurs pour une même question",
                body: (
                  <>
                    <p>
                      Classer chaque post par deux méthodes indépendantes sert de garde-fou : si les
                      mots-clés et le modèle de langage divergent fortement, le résultat dépend de l'outil et
                      ne prouve rien. Ici les deux convergent à 0,3 point près, ce qui rend la conclusion
                      robuste au choix de la méthode.
                    </p>
                    <p>
                      Elle reste une preuve directionnelle, et le rapport le dit : un échantillon Reddit est
                      auto-sélectionné et plus engagé financièrement que la moyenne. C'est pourquoi il a été
                      croisé avec des entretiens plutôt que lu seul.
                    </p>
                  </>
                ),
              },
              {
                title: "Un MVP pour apprendre, pas pour impressionner",
                body: (
                  <>
                    <p>
                      Le MVP est une application React et TypeScript (Vite, Tailwind, Framer Motion) avec un
                      tableau de bord, un optimiseur fiscal, le calendrier des échéances et un panneau de
                      discussion, empaquetée dans une coquille iOS avec Capacitor. Cinq variantes de page
                      d'accueil ont servi au test de marché, à côté de scripts d'analyse pour le sondage, la
                      comparaison de modèles et un test de prix.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "Two classifiers for one question",
                body: (
                  <>
                    <p>
                      Classifying every post with two independent methods acts as a safeguard: if keywords and
                      the language model diverge sharply, the result depends on the tool and proves nothing.
                      Here the two agree to within 0.3 points, which makes the conclusion robust to the choice
                      of method.
                    </p>
                    <p>
                      It remains directional evidence, and the report says so: a Reddit sample is
                      self-selected and more financially engaged than average. That is why it was
                      cross-checked with interviews rather than read on its own.
                    </p>
                  </>
                ),
              },
              {
                title: "An MVP built to learn, not to impress",
                body: (
                  <>
                    <p>
                      The MVP is a React and TypeScript app (Vite, Tailwind, Framer Motion) with a dashboard,
                      a tax optimiser, the deadline calendar and a chat panel, wrapped in an iOS shell with
                      Capacitor. Five landing-page variants served the market test, alongside analysis
                      scripts for the survey, a model comparison and a pricing test.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
