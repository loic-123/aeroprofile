import { ProjectPage } from "../components/portfolio/ProjectPage";
import { RoutingAccent } from "../components/portfolio/accents";
import { useTranslation } from "react-i18next";

interface Props {
  onBack: () => void;
}

/**
 * Dedicated project page for DropWise (aeroprofile.cc/projets/dropwise).
 * Winning project of the HEC Paris AI-ckathon (client: Phenix). Team of six;
 * Loïc owned product and engineering. Repo is private, the app is public.
 */
export function ProjectDropwisePage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      appCtaLabel={fr ? "Ouvrir l'application" : "Open the app"}
      appUrl="https://dropwise.fr/"
      visual={<RoutingAccent />}
      eyebrow={fr ? "Projet · hackathon HEC Paris × Phenix" : "Project · HEC Paris × Phenix hackathon"}
      title="DropWise"
      tags={["Next.js 16", "React 19", "Claude (vision)", "ADEME open data", "PostgreSQL", "Docker", "PWA"]}
      tagline={
        fr
          ? "Photographie un objet que tu allais jeter. DropWise l'identifie, estime sa valeur et dit où il devrait vraiment aller : vendre, donner, réparer ou recycler. Projet vainqueur de l'AI-ckathon HEC Paris, 1er sur 18 équipes."
          : "Photograph something you were about to throw away. DropWise identifies it, estimates its value and says where it should really go: sell, donate, repair or recycle. Winning project of the HEC Paris AI-ckathon, 1st of 18 teams."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Produit et ingénierie : application, moteur de routage, déploiement" },
              { label: "Période", value: "11 au 14 septembre 2026, en équipe de 6" },
              { label: "Contexte", value: "AI-ckathon HEC Paris, Waste-Fighting Sprint, client Phenix" },
              { label: "Résultat", value: "1er sur 18 équipes" },
            ]
          : [
              { label: "Role", value: "Product and engineering: app, routing engine, deployment" },
              { label: "Period", value: "11 to 14 September 2026, team of 6" },
              { label: "Context", value: "HEC Paris AI-ckathon, Waste-Fighting Sprint, client Phenix" },
              { label: "Result", value: "1st of 18 teams" },
            ]
      }
      shotsHeading={fr ? "Aperçu du site" : "Site preview"}
      shots={[
        {
          src: "/portfolio/shot-dropwise.webp",
          alt: fr
            ? "Page d'accueil de DropWise : un manteau estimé entre 14 et 62 euros, avec la recommandation de le vendre"
            : "DropWise home page: a coat valued between 14 and 62 euros, with the recommendation to sell it",
          width: 1264,
          height: 790,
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
                      Personne ne sait, en dix secondes, si un objet vaut la peine d'être vendu, donné ou
                      réparé, ou s'il a vraiment sa place dans la benne. Alors le doute tranche toujours de la
                      même façon.
                    </p>
                    <p>
                      Les chiffres du secteur le confirment : dans une étude de caractérisation menée en
                      déchèterie, 78 % des objets réutilisables identifiés dans la benne étaient en parfait
                      état ou ne demandaient qu'une petite réparation, et seul 1,4 % du mobilier mis sur le
                      marché français est réemployé (ADEME).
                    </p>
                  </>
                ),
              },
              {
                title: "Ce que fait DropWise",
                body: (
                  <>
                    <p>
                      Une photo suffit. L'application identifie l'objet, pose une seule question de précision
                      (trois boutons, jamais de clavier), puis recommande une destination avec trois
                      informations que l'on juge mal à l'instinct : la valeur réaliste, l'effort en minutes et
                      ce qui existe vraiment à proximité.
                    </p>
                    <p>
                      On peut ensuite la contredire. La photo ne voit pas que la batterie est gonflée ou que
                      l'on déménage samedi : on le dit, et la recommandation se recalcule. Si la voie retenue
                      est la vente, DropWise rédige l'annonce, défauts visibles compris, puis ouvre le
                      formulaire de la plateforme avec le texte déjà copié.
                    </p>
                  </>
                ),
              },
              {
                title: "Le parti pris produit",
                body: (
                  <>
                    <p>
                      Identifier un objet sur une photo est devenu une commodité : n'importe quelle équipe peut
                      appeler le même modèle. Nous le disons tel quel, et plaçons la valeur ailleurs, dans la décision de routage. C'est la partie que l'on peut expliquer, tester et défendre.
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
                      Nobody knows, in ten seconds, whether an object is worth selling, donating or repairing,
                      or whether it really belongs in the skip. So doubt always decides the same way.
                    </p>
                    <p>
                      Sector figures back this up: in a recycling-centre skip study, 78% of the reusable
                      objects identified were in perfect condition or needed only a minor repair, and only 1.4%
                      of the furniture placed on the French market is reused (ADEME).
                    </p>
                  </>
                ),
              },
              {
                title: "What DropWise does",
                body: (
                  <>
                    <p>
                      One photo is enough. The app identifies the object, asks a single follow-up question
                      (three buttons, never a keyboard), then recommends a destination with three things people
                      judge badly by instinct: the realistic value, the effort in minutes and what actually
                      exists nearby.
                    </p>
                    <p>
                      You can then argue with it. The photo cannot see that the battery is swollen or that you
                      are moving on Saturday: say so, and the recommendation is recomputed. If the chosen route
                      is selling, DropWise writes the listing, visible flaws included, then opens the
                      marketplace's own form with the text already copied.
                    </p>
                  </>
                ),
              },
              {
                title: "The product stance",
                body: (
                  <>
                    <p>
                      Identifying an object in a photo has become a commodity: any team can call the same
                      model. We say so, and place the value elsewhere, in the routing decision.
                      That is the part we can explain, test and defend.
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
                title: "Un moteur de routage déterministe",
                body: (
                  <>
                    <p>
                      La décision est prise par un moteur en TypeScript pur, pas par le modèle. Il pondère la
                      valeur de l'objet par son taux de vente réel et son délai médian de vente par catégorie :
                      un canapé à 200 € qui met trois semaines à partir vaut moins, pour quelqu'un qui déménage
                      samedi, qu'un manteau à 40 € vendu en deux jours.
                    </p>
                    <p>
                      Le modèle de langage n'a jamais le droit d'écrire un verdict. Quand l'utilisateur
                      conteste, il corrige des faits (état, âge, urgence, catégorie) et le moteur recalcule.
                      Le moteur tourne à l'identique en mode démo, sans réseau.
                    </p>
                  </>
                ),
              },
              {
                title: "De vraies adresses, pas des inventions plausibles",
                body: (
                  <>
                    <p>
                      Les points de collecte viennent du registre ouvert de l'ADEME sur les acteurs de
                      l'économie circulaire (387 590 acteurs), interrogé côté serveur et mis en cache. Les limites sont écrites dans la documentation : les destinations recommandées couvrent pour l'instant les environs du campus, et les horaires ne sont affichés que lorsqu'ils existent dans le registre, jamais inventés.
                    </p>
                    <p>
                      L'identification utilise un modèle de vision avec une sortie contrainte par schéma JSON :
                      la forme de la réponse est garantie. Une vérification de marché par recherche web existe,
                      à la demande, car elle coûte plusieurs fois plus cher.
                    </p>
                  </>
                ),
              },
              {
                title: "Un endpoint qui dépense de l'argent se protège",
                body: (
                  <>
                    <p>
                      Chaque analyse a un coût réel, donc rien n'est laissé ouvert : limites de débit par
                      endpoint (8 analyses par minute et 80 par jour par adresse), jetons Google vérifiés côté
                      serveur avant toute écriture, points recalculés côté serveur à partir des objets
                      enregistrés. La carte est dessinée en SVG plutôt que servie par un fournisseur de tuiles,
                      ce qui garde la politique de sécurité du contenu fermée.
                    </p>
                    <p>
                      Charge mesurée : 90 requêtes simultanées servies sur 90, 0,41 s en
                      moyenne. Et un mode démo complet, pour que la présentation tienne même si le wifi de la
                      salle tombe.
                    </p>
                  </>
                ),
              },
            ]
          : [
              {
                title: "A deterministic routing engine",
                body: (
                  <>
                    <p>
                      The decision is made by a pure TypeScript engine, not by the model. It discounts the
                      object's value by its real sell-through rate and median days to sell per category: a
                      €200 sofa that takes three weeks to shift is worth less, to someone moving on Saturday,
                      than a €40 coat that goes in two days.
                    </p>
                    <p>
                      The language model is never allowed to write a verdict. When the user pushes back, it
                      corrects facts (condition, age, urgency, category) and the engine re-runs. The engine
                      runs identically in demo mode, with no network.
                    </p>
                  </>
                ),
              },
              {
                title: "Real addresses, not plausible inventions",
                body: (
                  <>
                    <p>
                      Collection points come from ADEME's open register of circular-economy actors (387,590
                      actors), queried server-side and cached. The limits are written down in the documentation: recommended destinations currently cover the area around the campus, and opening hours are shown only where the register has them, never invented.
                    </p>
                    <p>
                      Identification uses a vision model with output constrained by a JSON schema: the shape of
                      the answer is guaranteed. A live market check by web search exists, on demand, because it
                      costs several times more.
                    </p>
                  </>
                ),
              },
              {
                title: "An endpoint that spends money protects itself",
                body: (
                  <>
                    <p>
                      Every scan has a real cost, so nothing is left open: per-endpoint rate limits (8 scans a
                      minute and 80 a day per address), Google tokens verified server-side before any write,
                      point totals recomputed server-side from stored items. The map is hand-drawn SVG rather
                      than served by a tile provider, which keeps the content security policy closed.
                    </p>
                    <p>
                      Measured load: 90 of 90 concurrent requests served, 0.41 s on average.
                      And a complete demo mode, so the presentation holds even if the venue wifi fails.
                    </p>
                  </>
                ),
              },
            ]
      }
    />
  );
}
