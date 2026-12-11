import {
  Armchair,
  Braces,
  Camera,
  Gauge,
  HandHeart,
  MapPin,
  MessageSquareReply,
  MousePointerClick,
  PenLine,
  Recycle,
  Route,
  Scale,
  ScanSearch,
  ShieldCheck,
  Signpost,
  Tag,
  Trash2,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { RoutingAccent } from "../components/portfolio/accents";
import { Block, HArrow, VArrow, Zone } from "../components/portfolio/McpDiagrams";
import { FigureNote, Sheet, StepLine, TileGrid, type Tile } from "../components/portfolio/ProjectBlocks";

interface Props {
  onBack: () => void;
}

/** The two sector figures behind the problem, each with its source. */
function problemTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Trash2,
          title: "78\u00a0%",
          big: true,
          text: "Part des objets réutilisables identifiés dans la benne qui étaient en parfait état ou ne demandaient qu'une petite réparation.",
          chip: "étude de caractérisation en déchèterie",
          chipTone: "muted",
        },
        {
          icon: Armchair,
          title: "1,4\u00a0%",
          big: true,
          text: "Part du mobilier mis sur le marché français qui est réemployé.",
          chip: "ADEME",
          chipTone: "muted",
        },
      ]
    : [
        {
          icon: Trash2,
          title: "78%",
          big: true,
          text: "Share of the reusable objects identified in the skip that were in perfect condition or needed only a minor repair.",
          chip: "recycling-centre skip study",
          chipTone: "muted",
        },
        {
          icon: Armchair,
          title: "1.4%",
          big: true,
          text: "Share of the furniture placed on the French market that is reused.",
          chip: "ADEME",
          chipTone: "muted",
        },
      ];
}

/** The product stance: what is a commodity, and where the value is. */
function stanceTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: ScanSearch,
          title: "Identifier\u00a0: une commodité",
          text: "Reconnaître un objet sur une photo\u00a0: n'importe quelle équipe peut appeler le même modèle.",
        },
        {
          icon: Route,
          title: "Router\u00a0: là où est la valeur",
          text: "La décision de routage est la partie que l'on peut expliquer, tester et défendre.",
        },
      ]
    : [
        {
          icon: ScanSearch,
          title: "Identifying: a commodity",
          text: "Recognising an object in a photo: any team can call the same model.",
        },
        {
          icon: Route,
          title: "Routing: where the value is",
          text: "The routing decision is the part we can explain, test and defend.",
        },
      ];
}

// ── From the photo to the recommendation ───────────────────────────────────

interface JourneyCopy {
  steps: { title: string; text: string }[];
  infoLabel: string;
  info: string[];
  listing: string;
}

const JOURNEY: Record<"fr" | "en", JourneyCopy> = {
  fr: {
    steps: [
      { title: "Une photo", text: "L'application identifie l'objet." },
      { title: "Une seule question", text: "Une précision, en trois boutons. Jamais de clavier." },
      {
        title: "Une destination",
        text: "Vendre, donner, réparer ou recycler, avec trois informations que l'on juge mal à l'instinct.",
      },
      {
        title: "On peut la contredire",
        text: "La photo ne voit pas une batterie gonflée ni un déménagement samedi\u00a0: on le dit, et la recommandation se recalcule.",
      },
    ],
    infoLabel: "Avec la destination, trois informations",
    info: ["La valeur réaliste", "L'effort, en minutes", "Ce qui existe vraiment à proximité"],
    listing:
      "Si la voie retenue est la vente, DropWise rédige l'annonce, défauts visibles compris, puis ouvre le formulaire de la plateforme avec le texte déjà copié.",
  },
  en: {
    steps: [
      { title: "One photo", text: "The app identifies the object." },
      { title: "A single question", text: "One follow-up, with three buttons. Never a keyboard." },
      {
        title: "A destination",
        text: "Sell, donate, repair or recycle, with three things people judge badly by instinct.",
      },
      {
        title: "You can argue with it",
        text: "The photo cannot see a swollen battery or a move on Saturday: say so, and the recommendation is recomputed.",
      },
    ],
    infoLabel: "With the destination, three things",
    info: ["The realistic value", "The effort, in minutes", "What actually exists nearby"],
    listing:
      "If the chosen route is selling, DropWise writes the listing, visible flaws included, then opens the marketplace's own form with the text already copied.",
  },
};

const JOURNEY_ICON: LucideIcon[] = [Camera, MousePointerClick, Signpost, MessageSquareReply];

/** The four beats of a scan, then what comes with the recommendation. */
function Journey({ fr }: { fr: boolean }) {
  const c = JOURNEY[fr ? "fr" : "en"];
  return (
    <>
      <Sheet>
        <StepLine
          steps={c.steps.map((s, i) => ({
            icon: JOURNEY_ICON[i],
            title: s.title,
            text: s.text,
            tone: i === 3 ? "accent" : "primary",
          }))}
        />
        <Zone label={c.infoLabel} className="mt-9 px-4 pb-4 pt-10 sm:px-5 sm:pb-5">
          <div className="grid gap-3 md:grid-cols-3">
            {c.info.map((title) => (
              <Block key={title} title={title} />
            ))}
          </div>
        </Zone>
      </Sheet>
      <FigureNote icon={PenLine}>{c.listing}</FigureNote>
    </>
  );
}

// ── Who decides: the model reports facts, the engine routes ────────────────

interface RoutingCopy {
  model: { title: string; note: string };
  engine: { title: string; note: string };
  facts: string;
  verdict: string;
  routes: string[];
  caption: string;
  example: string;
}

const ROUTING: Record<"fr" | "en", RoutingCopy> = {
  fr: {
    model: {
      title: "Le modèle",
      note: "Identifie l'objet. Quand l'utilisateur conteste, il corrige des faits\u00a0: état, âge, urgence, catégorie. Il n'a jamais le droit d'écrire un verdict.",
    },
    engine: {
      title: "Le moteur de routage",
      note: "TypeScript pur. Il pondère la valeur de l'objet par son taux de vente réel et son délai médian de vente par catégorie, et recalcule quand un fait change.",
    },
    facts: "des faits",
    verdict: "le verdict",
    routes: ["Vendre", "Donner", "Réparer", "Recycler"],
    caption: "Le moteur tourne à l'identique en mode démo, sans réseau.",
    example:
      "Pour quelqu'un qui déménage samedi, un canapé à 200\u00a0€ qui met trois semaines à partir vaut moins qu'un manteau à 40\u00a0€ vendu en deux jours.",
  },
  en: {
    model: {
      title: "The model",
      note: "Identifies the object. When the user pushes back, it corrects facts: condition, age, urgency, category. It is never allowed to write a verdict.",
    },
    engine: {
      title: "The routing engine",
      note: "Pure TypeScript. It discounts the object's value by its real sell-through rate and median days to sell per category, and re-runs when a fact changes.",
    },
    facts: "facts",
    verdict: "the verdict",
    routes: ["Sell", "Donate", "Repair", "Recycle"],
    caption: "The engine runs identically in demo mode, with no network.",
    example:
      "To someone moving on Saturday, a €200 sofa that takes three weeks to shift is worth less than a €40 coat that goes in two days.",
  },
};

const ROUTE_ICON: LucideIcon[] = [Tag, HandHeart, Wrench, Recycle];

function RoutingFlow({ fr }: { fr: boolean }) {
  const c = ROUTING[fr ? "fr" : "en"];
  return (
    <>
      <Sheet caption={c.caption}>
        <div className="grid gap-y-0 lg:grid-cols-[1fr_110px_1fr_110px_190px] lg:items-stretch">
          <Block tone="claude" title={c.model.title} note={c.model.note} />
          <div className="flex flex-col justify-center px-2 max-lg:hidden">
            <HArrow label={c.facts} />
          </div>
          <VArrow label={c.facts} className="h-11 lg:hidden" />
          <Block title={c.engine.title} note={c.engine.note} />
          <div className="flex flex-col justify-center px-2 max-lg:hidden">
            <HArrow label={c.verdict} />
          </div>
          <VArrow label={c.verdict} className="h-11 lg:hidden" />
          <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-1 lg:self-center">
            {c.routes.map((name, i) => {
              const Icon = ROUTE_ICON[i];
              return (
                <li
                  key={name}
                  className="flex items-center gap-2.5 rounded-xl border border-border-strong/70 bg-panel px-4 py-2.5 text-[15px] font-semibold leading-snug text-text shadow-e1"
                >
                  <Icon size={16} aria-hidden className="shrink-0 text-primary" />
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      </Sheet>
      <FigureNote icon={Scale}>{c.example}</FigureNote>
    </>
  );
}

/**
 * Dedicated project page for DropWise (/projets/dropwise).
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
          ? "Photographie un objet que tu allais jeter\u00a0: DropWise l'identifie, estime sa valeur et dit où il devrait vraiment aller, entre vendre, donner, réparer et recycler."
          : "Photograph something you were about to throw away: DropWise identifies it, estimates its value and says where it should really go, whether to sell, donate, repair or recycle."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Produit et ingénierie\u00a0: application, moteur de routage, déploiement" },
              { label: "Période", value: "11 au 14 septembre 2026, en équipe de 6" },
              { label: "Contexte", value: "Waste-Fighting Sprint, client Phenix" },
              { label: "Résultat", value: "Projet vainqueur de l'AI-ckathon HEC Paris" },
            ]
          : [
              { label: "Role", value: "Product and engineering: app, routing engine, deployment" },
              { label: "Period", value: "11 to 14 September 2026, team of 6" },
              { label: "Context", value: "Waste-Fighting Sprint, client Phenix" },
              { label: "Result", value: "Winning project of the HEC Paris AI-ckathon" },
            ]
      }
      stats={
        fr
          ? [
              { value: "1er", label: "sur 18 équipes" },
              { value: "4", label: "jours pour livrer" },
              { value: "387\u00a0590", label: "acteurs de l'économie circulaire dans le registre ouvert de l'ADEME" },
              { value: "0,41\u00a0s", label: "en moyenne, 90 requêtes simultanées servies sur 90" },
            ]
          : [
              { value: "1st", label: "of 18 teams" },
              { value: "4", label: "days to ship" },
              { value: "387,590", label: "circular-economy actors in ADEME's open register" },
              { value: "0.41 s", label: "on average, 90 of 90 concurrent requests served" },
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
                title: "Le doute tranche toujours de la même façon",
                lead: "Personne ne sait, en dix secondes, si un objet vaut la peine d'être vendu, donné ou réparé, ou s'il a vraiment sa place dans la benne.",
                figure: <TileGrid tiles={problemTiles(true)} columns={2} />,
              },
              {
                title: "Une photo suffit",
                lead: "Quatre temps\u00a0: une photo, une question, une destination. Et le droit de la contredire.",
                figure: <Journey fr />,
              },
              {
                title: "La valeur est dans la décision, pas dans l'identification",
                lead: "C'est notre parti pris produit, et nous le disons tel quel.",
                figure: <TileGrid tiles={stanceTiles(true)} columns={2} />,
              },
            ]
          : [
              {
                title: "Doubt always decides the same way",
                lead: "Nobody knows, in ten seconds, whether an object is worth selling, donating or repairing, or whether it really belongs in the skip.",
                figure: <TileGrid tiles={problemTiles(false)} columns={2} />,
              },
              {
                title: "One photo is enough",
                lead: "Four beats: a photo, a question, a destination. And the right to argue with it.",
                figure: <Journey fr={false} />,
              },
              {
                title: "The value is in the decision, not in the identification",
                lead: "That is our product stance, and we say it as it is.",
                figure: <TileGrid tiles={stanceTiles(false)} columns={2} />,
              },
            ]
      }
      technicalLead={
        fr
          ? "Le moteur de routage en un schéma, puis quatre choix techniques."
          : "The routing engine in one diagram, then four technical choices."
      }
      technical={
        fr
          ? [
              {
                title: "Un moteur de routage déterministe",
                lead: "La décision est prise par un moteur en TypeScript pur, pas par le modèle.",
                figure: <RoutingFlow fr />,
              },
            ]
          : [
              {
                title: "A deterministic routing engine",
                lead: "The decision is made by a pure TypeScript engine, not by the model.",
                figure: <RoutingFlow fr={false} />,
              },
            ]
      }
      hood={
        fr
          ? [
              {
                icon: MapPin,
                title: "De vraies adresses, pas des inventions plausibles",
                points: [
                  "Les points de collecte viennent du registre ouvert de l'ADEME (387\u00a0590 acteurs), interrogé côté serveur et mis en cache.",
                  "Une limite écrite dans la documentation\u00a0: pour l'instant, les destinations couvrent les environs du campus.",
                  "Les horaires ne sont affichés que s'ils existent dans le registre, jamais inventés.",
                ],
              },
              {
                icon: Braces,
                title: "Une identification à la forme garantie",
                points: [
                  "Un modèle de vision, avec une sortie contrainte par schéma JSON\u00a0: la forme de la réponse est garantie.",
                  "Une vérification de marché par recherche web existe, à la demande, car elle coûte plusieurs fois plus cher.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Un endpoint qui dépense de l'argent se protège",
                points: [
                  "Limites de débit par endpoint\u00a0: 8 analyses par minute et 80 par jour par adresse.",
                  "Jetons Google vérifiés côté serveur avant toute écriture, points recalculés côté serveur à partir des objets enregistrés.",
                  "Carte dessinée en SVG plutôt que servie par un fournisseur de tuiles\u00a0: la politique de sécurité du contenu reste fermée.",
                ],
              },
              {
                icon: Gauge,
                title: "Une charge mesurée, une démo qui tient",
                points: [
                  "Charge mesurée\u00a0: 90 requêtes simultanées servies sur 90, 0,41\u00a0s en moyenne.",
                  "Un mode démo complet\u00a0: la présentation tient même si le wifi de la salle tombe.",
                ],
              },
            ]
          : [
              {
                icon: MapPin,
                title: "Real addresses, not plausible inventions",
                points: [
                  "Collection points come from ADEME's open register (387,590 actors), queried server-side and cached.",
                  "A limit written down in the documentation: for now, destinations cover the area around the campus.",
                  "Opening hours are shown only where the register has them, never invented.",
                ],
              },
              {
                icon: Braces,
                title: "An identification whose shape is guaranteed",
                points: [
                  "A vision model, with output constrained by a JSON schema: the shape of the answer is guaranteed.",
                  "A live market check by web search exists, on demand, because it costs several times more.",
                ],
              },
              {
                icon: ShieldCheck,
                title: "An endpoint that spends money protects itself",
                points: [
                  "Per-endpoint rate limits: 8 scans a minute and 80 a day per address.",
                  "Google tokens verified server-side before any write, point totals recomputed server-side from stored items.",
                  "The map is hand-drawn SVG, not served by a tile provider: the content security policy stays closed.",
                ],
              },
              {
                icon: Gauge,
                title: "A measured load, a demo that holds",
                points: [
                  "Measured load: 90 of 90 concurrent requests served, 0.41 s on average.",
                  "A complete demo mode: the presentation holds even if the venue wifi fails.",
                ],
              },
            ]
      }
    />
  );
}
