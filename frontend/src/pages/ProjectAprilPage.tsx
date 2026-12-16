import {
  BadgeCheck,
  CalendarClock,
  CodeXml,
  Gauge,
  Globe,
  Handshake,
  Info,
  Layers,
  Lock,
  Megaphone,
  MessagesSquare,
  Moon,
  Presentation,
  ServerCog,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { FigureNote, Sheet, StepLine, TileGrid, type PointCard, type StepItem, type Tile } from "../components/portfolio/ProjectBlocks";
import { Picture } from "../components/portfolio/ProjectMedia";
import { ProjectPage } from "../components/portfolio/ProjectPage";
import { ShareBars } from "../components/portfolio/ResearchFigures";

interface Props {
  onBack: () => void;
}

function weekend(fr: boolean): StepItem[] {
  return fr
    ? [
        {
          icon: Users,
          label: "samedi matin",
          title: "L'équipe se forme",
          text: "Quatre personnes qui se rencontrent à 6\u00a0h\u00a030, avec des profils IA, business et assurance.",
        },
        {
          icon: MessagesSquare,
          label: "samedi",
          title: "Confronter les versions",
          text: "Chaque version est montrée aux responsables d'APRIL Marine, puis reprise d'après leurs retours.",
        },
        {
          icon: Moon,
          label: "samedi soir",
          title: "Coder le prototype",
          text: "Le code se termine tard, pour avoir une vraie démonstration à montrer.",
        },
        {
          icon: Trophy,
          label: "dimanche",
          title: "Défendre le projet",
          text: "Démonstration en direct devant le jury, puis le 3e prix.",
          tone: "accent",
        },
      ]
    : [
        {
          icon: Users,
          label: "Saturday morning",
          title: "The team forms",
          text: "Four people who meet at 6:30 am, with AI, business and insurance backgrounds.",
        },
        {
          icon: MessagesSquare,
          label: "Saturday",
          title: "Testing each version",
          text: "Every version is shown to APRIL Marine's managers, then reworked from their feedback.",
        },
        {
          icon: Moon,
          label: "Saturday night",
          title: "Coding the prototype",
          text: "We code until late, so that we have a real demo to show.",
        },
        {
          icon: Trophy,
          label: "Sunday",
          title: "Defending the project",
          text: "A live demo in front of the jury, then the 3rd prize.",
          tone: "accent",
        },
      ];
}

const DIR = "/portfolio/april";

function modelRows(fr: boolean) {
  const rows: [string, string, string, string, number][] = [
    ["Les lettres du nom", "The letters of the name", "régression logistique", "logistic regression", 75.7],
    ["Les bateaux au nom proche", "Boats with a close name", "plus proches voisins", "nearest neighbours", 68.8],
    ["Les caractéristiques du bateau", "The boat's features", "arbres de décision, LightGBM", "decision trees, LightGBM", 75.2],
    ["Les trois, pondérés par l'arbitre", "All three, weighed by the referee", "stacking", "stacking", 77.6],
  ];
  return rows.map(([f, e, nf, ne, value]) => ({ label: fr ? f : e, note: fr ? nf : ne, value }));
}

function lessonTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Gauge,
          title: "Croire l'IA quand elle se dit sûre",
          text: "Quand elle annonçait 90\u00a0% de confiance, elle avait raison 67 à 72 fois sur 100. Sa confiance ne sert donc à rien pour décider. Si elle et le moteur ne sont pas d'accord, une personne tranche.",
          chip: "90\u00a0% annoncés, 67 à 72\u00a0% réels",
          chipTone: "accent",
        },
        {
          icon: Globe,
          title: "Lui donner du contexte trouvé sur le web",
          text: "Sur 120 bateaux testés, nous n'avons trouvé du contexte utile que pour 13. Aucune réponse n'a changé\u00a0: 60,8\u00a0% de bonnes réponses avec, 60,8\u00a0% sans. Nous avons abandonné l'idée.",
          chip: "0 réponse changée",
          chipTone: "accent",
        },
      ]
    : [
        {
          icon: Gauge,
          title: "Believing the AI when it says it is sure",
          text: "When it claimed 90% confidence, it was right 67 to 72 times out of 100. So its confidence is no use for deciding. If it disagrees with the engine, a person settles the matter.",
          chip: "90% claimed, 67 to 72% real",
          chipTone: "accent",
        },
        {
          icon: Globe,
          title: "Giving it context found on the web",
          text: "Out of 120 boats tested, we found useful context for only 13. No answer changed: 60.8% right with it, 60.8% without. We dropped the idea.",
          chip: "0 answers changed",
          chipTone: "accent",
        },
      ];
}

function hoodCards(fr: boolean): PointCard[] {
  return fr
    ? [
        {
          icon: Layers,
          title: "Trois modèles qui se trompent différemment",
          points: [
            "Le premier découpe le nom en petits groupes de lettres. Il reconnaît ainsi les habitudes d'un constructeur, même sur un modèle qu'il n'a jamais vu.",
            "Le deuxième cherche les noms les plus proches. Seul, c'est le moins bon des trois, mais l'arbitre sait quand l'écouter.",
            "Le troisième lit la longueur, le type, le matériau et le constructeur, sans s'occuper du nom du modèle.",
          ],
        },
        {
          icon: CalendarClock,
          title: "Un test dans l'ordre du temps",
          points: [
            "Les modèles apprennent sur les bateaux les plus anciens et sont notés sur les plus récents. C'est ce qui se passera en service, où chaque bateau à classer sera nouveau.",
            "Un tirage au hasard aurait mis des bateaux d'une même gamme des deux côtés, et le score aurait été flatteur.",
          ],
        },
        {
          icon: ServerCog,
          title: "Des appels d'IA tenus de près",
          points: [
            "Le moteur tourne en local en cinq minutes, sans IA générative. Elle n'intervient qu'ensuite.",
            "Ses réponses suivent un format imposé, chaque appel a une limite de longueur et tout est noté dans un journal.",
            "Nous avons passé plus de 5\u00a0000 appels dans le week-end, avec 74\u00a0% des tokens relus depuis le cache, donc bien moins chers.",
          ],
        },
        {
          icon: BadgeCheck,
          title: "Une correction demande deux preuves",
          points: [
            "L'outil signale aussi les bateaux qui semblent mal classés. Il ne propose une correction que si deux indices indépendants la soutiennent.",
            "L'IA reprend ensuite le cas à l'aveugle, sans connaître la réponse attendue, puis une personne décide.",
          ],
        },
      ]
    : [
        {
          icon: Layers,
          title: "Three models that fail differently",
          points: [
            "The first cuts the name into small groups of letters. It can then recognise a builder's habits, even on a model it has never seen.",
            "The second looks for the closest names. On its own it is the weakest of the three, but the referee knows when to listen to it.",
            "The third reads the length, type, material and builder, and ignores the name of the model.",
          ],
        },
        {
          icon: CalendarClock,
          title: "A test that follows time",
          points: [
            "The models learn from the older boats and are graded on the most recent ones. That is what will happen in service, where every boat to classify will be new.",
            "A random draw would have put boats of the same range on both sides, and the score would have been flattering.",
          ],
        },
        {
          icon: ServerCog,
          title: "AI calls on a short leash",
          points: [
            "The engine runs locally in five minutes, with no generative AI, which only comes in afterwards.",
            "Its answers follow an imposed format, each call has a length limit and everything is written to a log.",
            "We made more than 5,000 calls over the weekend, with 74% of tokens read back from the cache, hence much cheaper.",
          ],
        },
        {
          icon: BadgeCheck,
          title: "A correction takes two proofs",
          points: [
            "The tool also flags boats that look wrongly classified. It suggests a correction only if two independent clues support it.",
            "The AI then takes the case blind, without knowing the expected answer, and a person decides.",
          ],
        },
      ];
}

function pitchTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: Megaphone,
          title: "Parler la langue des décideurs",
          text: "Pas de cours sur les algorithmes. Le jury veut savoir ce que l'outil change pour son métier.",
        },
        {
          icon: Presentation,
          title: "Montrer avant d'expliquer",
          text: "L'outil tourne en direct, et la technique vient après.",
        },
        {
          icon: TrendingUp,
          title: "La valeur avant les modèles",
          text: "Juste après la démonstration, ce qu'elle change pour APRIL Marine\u00a0: le chiffre d'affaires, le temps gagné, le quotidien des équipes.",
        },
      ]
    : [
        {
          icon: Megaphone,
          title: "Speaking the decision-makers' language",
          text: "No lecture on algorithms. The jury wants to know what the tool changes for their business.",
        },
        {
          icon: Presentation,
          title: "Showing before explaining",
          text: "The tool runs live, and the technology comes afterwards.",
        },
        {
          icon: TrendingUp,
          title: "Value before models",
          text: "Right after the demo, what it changes for APRIL Marine: revenue, time saved, the teams' daily work.",
        },
      ];
}

function partTiles(fr: boolean): Tile[] {
  return fr
    ? [
        {
          icon: CodeXml,
          title: "Ma part\u00a0: le moteur d'IA",
          text: "J'ai construit les modèles qui classent les bateaux, puis défendu le projet en parlant de rentabilité plutôt que d'algorithmes.",
        },
        {
          icon: Handshake,
          title: "Le reste de l'équipe",
          text: "Un deuxième profil tech, qui connaît l'assurance, et deux profils business pour l'interface, la démonstration et le pitch.",
        },
      ]
    : [
        {
          icon: CodeXml,
          title: "My part: the AI engine",
          text: "I built the models that classify the boats, then defended the project by talking about profitability rather than algorithms.",
        },
        {
          icon: Handshake,
          title: "The rest of the team",
          text: "A second tech profile, who knows insurance, and two business profiles for the interface, the demo and the pitch.",
        },
      ];
}

/**
 * The HEC IA x APRIL x Bain & Company hackathon (/projets/april-bain). The
 * participants signed a confidentiality agreement. Decided by Loïc on 16
 * December 2026: the team's method, its own scores and two of its slides can
 * be shown. Never here: code, APRIL's data, business figures, prices,
 * processes and systems, the team members' names or faces. The two slides are
 * cleaned of those (and translated for the English page).
 */
export function ProjectAprilPage({ onBack }: Props) {
  const { t, i18n } = useTranslation();
  const fr = i18n.language.startsWith("fr");

  return (
    <ProjectPage
      onBack={onBack}
      backLabel={t("project.back")}
      technicalHeading={t("project.under_the_hood")}
      cover="/portfolio/shot-april-bain.webp"
      accessNote={fr ? "Données et code confidentiels" : "Confidential data and code"}
      eyebrow={fr ? "Hackathon HEC IA × APRIL × Bain & Company" : "HEC IA × APRIL × Bain & Company hackathon"}
      title={fr ? "48 heures chez APRIL" : "48 hours at APRIL"}
      tags={
        fr
          ? ["IA appliquée", "Stacking", "LightGBM", "LLM", "Assurance", "Démonstration en direct"]
          : ["Applied AI", "Stacking", "LightGBM", "LLM", "Insurance", "Live demo"]
      }
      tagline={
        fr
          ? "Un week-end au siège d'APRIL, à Lyon, pour accélérer avec l'IA la tarification des bateaux de plaisance. Notre équipe a remporté le 3e prix."
          : "A weekend at APRIL's headquarters in Lyon, using AI to speed up the pricing of pleasure boats. Our team won 3rd prize."
      }
      facts={
        fr
          ? [
              { label: "Rôle", value: "Moteur d'IA du prototype" },
              { label: "Équipe", value: "4 personnes\u00a0: 2 tech, 2 business" },
              { label: "Période", value: "21 et 22 novembre 2026" },
              { label: "État", value: "3e prix, défi assurance plaisance" },
            ]
          : [
              { label: "Role", value: "AI engine of the prototype" },
              { label: "Team", value: "4 people: 2 tech, 2 business" },
              { label: "Period", value: "21 and 22 November 2026" },
              { label: "Status", value: "3rd prize, boat insurance challenge" },
            ]
      }
      stats={
        fr
          ? [
              { value: "3e", label: "prix, sur le défi d'APRIL Marine" },
              { value: "48\u00a0h", label: "pour comprendre le métier, construire et convaincre" },
              { value: "79,5\u00a0%", label: "des bateaux du cas rangés dans la bonne catégorie" },
            ]
          : [
              { value: "3rd", label: "prize, on the APRIL Marine challenge" },
              { value: "48h", label: "to understand the business, build and convince" },
              { value: "79.5%", label: "of the case's boats put in the right category" },
            ]
      }
      hood={hoodCards(fr)}
      overview={[
        {
          title: fr ? "De la rencontre à la démonstration, en un week-end" : "From strangers to a live demo, in one weekend",
          lead: fr
            ? "APRIL Marine, la branche d'APRIL qui assure les bateaux de plaisance, voulait savoir comment l'IA peut accélérer sa tarification. Le samedi matin, nous étions quatre inconnus autour d'une table. Le dimanche, nous faisions la démonstration d'un outil devant le jury."
            : "APRIL Marine, the part of APRIL that insures pleasure boats, wanted to know how AI could speed up its pricing. On Saturday morning we were four strangers around a table. On Sunday we were demonstrating a tool to the jury.",
          figure: (
            <>
              <div className="mb-6 grid gap-4 md:grid-cols-3 md:gap-6">
                <div className="md:col-span-2">
                  <Picture
                    src={`${DIR}/equipe.webp`}
                    width={1600}
                    height={1067}
                    alt={fr ? "Les quatre membres de l'équipe côte à côte, bras sur les épaules, dans les bureaux d'APRIL." : "The four team members side by side, arms around each other's shoulders, in APRIL's offices."}
                    caption={fr ? "Notre équipe, dans les bureaux d'APRIL. Photo\u00a0: Agustin Lucardi, Lyon Video." : "Our team, in APRIL's offices. Photo: Agustin Lucardi, Lyon Video."}
                  />
                </div>
                <div className="grid content-start gap-4 md:gap-6">
                  <Picture
                    src={`${DIR}/siege.webp`}
                    width={1200}
                    height={800}
                    alt={fr ? "L'entrée du siège d'APRIL, à Lyon, avec le logo lumineux au mur." : "The entrance of APRIL's headquarters in Lyon, with the lit logo on the wall."}
                    caption={fr ? "Le siège d'APRIL, à Lyon. Photo\u00a0: Agustin Lucardi, Lyon Video." : "APRIL's headquarters in Lyon. Photo: Agustin Lucardi, Lyon Video."}
                  />
                  <Picture
                    src={`${DIR}/tableau.webp`}
                    width={1200}
                    height={800}
                    alt={fr ? "Un tableau blanc\u00a0: «\u00a0Best Team, Dream Team, Dream Boat\u00a0!\u00a0» et un voilier dessiné avec quatre personnes à bord." : "A whiteboard: \"Best Team, Dream Team, Dream Boat!\" and a drawn sailing boat with four people on board."}
                    caption={fr ? "Un tableau du week-end. Photo\u00a0: Agustin Lucardi, Lyon Video." : "A whiteboard from the weekend. Photo: Agustin Lucardi, Lyon Video."}
                  />
                </div>
              </div>
              <Sheet>
                <StepLine steps={weekend(fr)} />
              </Sheet>
              <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
                <Picture
                  src={`${DIR}/echange.webp`}
                  width={1200}
                  height={800}
                  alt={fr ? "Un membre de l'équipe discute avec une personne en veste APRIL Marine, devant un ordinateur portable." : "A team member talking with someone in an APRIL Marine jacket, in front of a laptop."}
                  caption={fr ? "Samedi soir, un échange avec APRIL Marine. Photo\u00a0: Agustin Lucardi, Lyon Video." : "Saturday evening, talking with APRIL Marine. Photo: Agustin Lucardi, Lyon Video."}
                />
                <Picture
                  src={`${DIR}/travail.webp`}
                  width={1200}
                  height={800}
                  alt={fr ? "Trois membres de l'équipe au travail, l'un sur son ordinateur, les deux autres penchés sur le même bureau." : "Three team members at work, one on a computer, the other two leaning over the same desk."}
                  caption={fr ? "L'équipe en plein travail. Photo\u00a0: Agustin Lucardi, Lyon Video." : "The team at work. Photo: Agustin Lucardi, Lyon Video."}
                />
              </div>
            </>
          ),
        },
        {
          title: fr ? "Trois avis, un arbitre, puis une personne" : "Three opinions, a referee, then a person",
          lead: fr ? (
            <>
              <p>
                Pour donner un prix, il faut d'abord savoir à quel genre de bateau on a affaire. Mon moteur lit la fiche d'un bateau
                et propose sa catégorie. J'ai fait travailler trois modèles qui ne regardent pas la même chose, et qui ne se
                trompent donc pas toujours aux mêmes endroits.
              </p>
              <p className="mt-4">
                Un quatrième modèle joue l'arbitre&nbsp;: il a appris à qui faire confiance selon les cas. Quand il hésite encore, une IA
                générative relit la fiche. Et rien n'est enregistré sans qu'une personne valide.
              </p>
            </>
          ) : (
            <>
              <p>
                To give a price, you first need to know what kind of boat you are dealing with. My engine reads a boat's
                description and suggests its category. I put three models to work that do not look at the same things, so they do
                not always fail in the same places.
              </p>
              <p className="mt-4">
                A fourth model acts as the referee: it has learned whom to trust in which case. When it still hesitates, a
                generative AI reads the description again. And nothing is recorded until a person approves it.
              </p>
            </>
          ),
          figure: (
            <Picture
              src={`${DIR}/slide-engine-${fr ? "fr" : "en"}.webp`}
              zoom={fr ? "Ouvrir la slide en grand" : "Open the slide full size"}
              width={1920}
              height={1080}
              alt={
                fr
                  ? "Slide «\u00a0Trois modèles, un arbitre, puis une IA\u00a0»\u00a0: modèle linéaire 75,7\u00a0%, plus proches voisins 68,8\u00a0%, arbres LightGBM 75,2\u00a0%, méta-modèle 77,6\u00a0%, relecture par une IA, puis une personne valide ou corrige."
                  : "Slide \"Three models, a referee, then an AI\": linear model 75.7%, nearest neighbours 68.8%, LightGBM trees 75.2%, meta-model 77.6%, review by an AI, then a person approves or corrects."
              }
              caption={
                fr
                  ? "Notre slide sur le moteur, montrée au jury. J'ai retiré deux mentions qui concernent l'informatique d'APRIL."
                  : "Our slide about the engine, shown to the jury, translated for this page. I removed two mentions of APRIL's IT."
              }
            />
          ),
        },
        {
          title: fr ? "Noté sur des bateaux qu'il n'avait jamais vus" : "Graded on boats it had never seen",
          lead: fr ? (
            <>
              <p>
                J'ai mis de côté plus d'un millier de bateaux, tous plus récents que ceux de l'entraînement. Chaque barre donne la
                part de ceux que le modèle range dans la bonne catégorie. L'arbitre gagne deux points sur le meilleur des trois,
                soit une vingtaine de bateaux sur ce test. Le gain est modeste.
              </p>
              <p className="mt-4">
                Deux autres chiffres comptent davantage pour l'usage. La bonne catégorie est dans les deux premières propositions
                90,6&nbsp;% du temps. Et quand le moteur se dit sûr à 90&nbsp;% ou plus, ce qui arrive pour un bateau sur deux, il a
                raison 91 fois sur 100. On peut donc aller vite sur cette moitié et garder du temps humain pour l'autre.
              </p>
            </>
          ) : (
            <>
              <p>
                I set aside more than a thousand boats, all more recent than the ones used for training. Each bar is the share of
                them that the model puts in the right category. The referee gains two points over the best of the three,
                about twenty boats in this test. The gain is modest.
              </p>
              <p className="mt-4">
                Two other figures matter more in use. The right category is among the first two suggestions 90.6% of the time. And
                when the engine says it is at least 90% sure, which happens for one boat in two, it is right 91 times out of 100.
                So that half can go fast, and people's time is kept for the other.
              </p>
            </>
          ),
          figure: (
            <>
              <ShareBars format={(n) => (fr ? `${n.toFixed(1).replace(".", ",")}\u00a0%` : `${n.toFixed(1)}%`)} rows={modelRows(fr)} />
              <FigureNote icon={Info}>
                {fr
                  ? "Le 79,5\u00a0% du haut de la page vient d'un autre test\u00a0: les 200 bateaux fournis par le concours, corrigés par les organisateurs."
                  : "The 79.5% at the top of the page comes from another test: the 200 boats supplied by the contest and marked by the organisers."}
              </FigureNote>
            </>
          ),
        },
        {
          title: fr ? "Deux idées qui n'ont pas marché" : "Two ideas that did not work",
          lead: fr
            ? "L'IA générative arrive en second, pour les cas difficiles. Nous avons mesuré ce qu'elle apportait vraiment, et cela nous a fait abandonner deux idées."
            : "Generative AI comes second, for the hard cases. We measured what it really brought, and that made us drop two ideas.",
          figure: <TileGrid tiles={lessonTiles(fr)} columns={2} />,
        },
        {
          title: fr ? "Devant le jury, parler d'abord de l'entreprise" : "In front of the jury, the company comes first",
          lead: fr
            ? "Un bon modèle ne suffit pas à convaincre un assureur. Notre première slide ne parle donc pas d'algorithmes. Elle dit ce que l'outil change pour le client et pour APRIL, avec les trois résultats que le concours pouvait vérifier."
            : "A good model is not enough to convince an insurer. So our first slide does not mention algorithms. It says what the tool changes for the customer and for APRIL, with the three results the contest could check.",
          figure: (
            <>
              <div className="mb-6">
                <Picture
                  src={`${DIR}/slide-cover-${fr ? "fr" : "en"}.webp`}
                  zoom={fr ? "Ouvrir la slide en grand" : "Open the slide full size"}
                  width={1920}
                  height={1080}
                  alt={
                    fr
                      ? "Slide d'ouverture «\u00a0Le bon tarif, sans attendre\u00a0»\u00a0: 79,5\u00a0% des segments retrouvés sur les 200 bateaux du cas, 50 anomalies sur 50 validées, 22 nouveaux modèles sur 25 identifiés."
                      : "Opening slide \"The right price, without the wait\": 79.5% of segments found on the 200 boats of the case, 50 anomalies out of 50 confirmed, 22 new models out of 25 found."
                  }
                  caption={fr ? "La première slide du pitch." : "The first slide of the pitch, translated for this page."}
                />
              </div>
              <TileGrid tiles={pitchTiles(fr)} />
            </>
          ),
        },
        {
          title: fr ? "Un travail d'équipe, et ma part" : "A team effort, and my part",
          lead: fr
            ? "Écouter les gens du métier, leur montrer une version, corriger, recommencer\u00a0: c'est le genre de poste que je cherche."
            : "Listen to the people who do the job, show them a version, fix it, start again: it is the kind of job I am looking for.",
          figure: (
            <>
              <TileGrid tiles={partTiles(fr)} columns={2} />
              <FigureNote icon={Lock}>
                {fr
                  ? "Cette page raconte notre méthode et nos scores au concours. Les données d'APRIL, ses chiffres d'activité et le code restent confidentiels."
                  : "This page covers our method and our scores in the contest. APRIL's data, its business figures and the code remain confidential."}
              </FigureNote>
            </>
          ),
        },
      ]}
    />
  );
}
