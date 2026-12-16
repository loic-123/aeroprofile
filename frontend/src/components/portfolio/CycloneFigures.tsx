import { Legend, LoopVideo, MediaFigure } from "./ProjectMedia";

/**
 * Figures of the cyclone page, drawn from the project's data (TropiCycloneNet,
 * CC BY 4.0). The particles are carried by the real 850 hPa wind; their speed
 * on screen is stylised. The predictions come from the FNO trained again in
 * December 2026 with the settings of March, which gives the same scores.
 */

const DIR = "/portfolio/cyclones";
const CYAN = "#22d3ee";
const VIOLET = "#9489e5";
const AMBER = "#fbbf24";

const CREDIT = {
  fr: "Données\u00a0: TropiCycloneNet (Huang et al., 2025), CC BY 4.0.",
  en: "Data: TropiCycloneNet (Huang et al., 2025), CC BY 4.0.",
};

/** One storm per hemisphere, side by side: the same thing, the other way round. */
export function TwoStorms({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={2}
      legend={
        <Legend
          items={[
            { color: VIOLET, text: fr ? "vent modéré" : "moderate wind" },
            { color: CYAN, text: fr ? "vent fort" : "strong wind" },
            { color: AMBER, text: fr ? "chemin déjà parcouru" : "path so far" },
          ]}
        />
      }
      caption={
        fr
          ? `Chaque trait suit le vent à environ 1\u00a0500 mètres d'altitude, dans une carte de 20 degrés de côté centrée sur la tempête. Les deux vidéos ont la même échelle. ${CREDIT.fr}`
          : `Each streak follows the wind at an altitude of about 1,500 metres, on a map 20 degrees wide centred on the storm. Both videos share the same scale. ${CREDIT.en}`
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
        <LoopVideo
          fr={fr}
          src={`${DIR}/storm-wp.mp4`}
          poster={`${DIR}/storm-wp.webp`}
          width={900}
          height={900}
          label={
            fr
              ? "Le cyclone Mangkhut avance vers l'ouest, des Mariannes à la Chine. Le vent tourne dans le sens inverse des aiguilles d'une montre."
              : "Cyclone Mangkhut moves west, from the Marianas to China. The wind turns anticlockwise."
          }
          labels={[{ top: 0, text: fr ? "Mangkhut, Pacifique Ouest, 2018" : "Mangkhut, Western Pacific, 2018" }]}
        />
        <LoopVideo
          fr={fr}
          src={`${DIR}/storm-sp.mp4`}
          poster={`${DIR}/storm-sp.webp`}
          width={900}
          height={900}
          label={
            fr
              ? "Le cyclone Harold avance vers le sud-est, des îles Salomon aux Tonga. Le vent tourne dans le sens des aiguilles d'une montre."
              : "Cyclone Harold moves south-east, from the Solomon Islands to Tonga. The wind turns clockwise."
          }
          labels={[{ top: 0, text: fr ? "Harold, Pacifique Sud, 2020" : "Harold, South Pacific, 2020" }]}
        />
      </div>
    </MediaFigure>
  );
}

/** Every storm of the two basins, on one map. */
export function TrackMap({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 900}
      legend={
        <Legend
          items={[
            { color: VIOLET, text: fr ? "Pacifique Ouest, 145 tempêtes" : "Western Pacific, 145 storms" },
            { color: CYAN, text: fr ? "Pacifique Sud, 30 tempêtes" : "South Pacific, 30 storms" },
            { color: AMBER, text: fr ? "Mangkhut et Harold" : "Mangkhut and Harold" },
          ]}
        />
      }
      caption={
        fr
          ? `Trajectoires de 2017 à 2023. Le point marque le départ de chaque tempête, le trait en tirets est l'équateur. ${CREDIT.fr}`
          : `Tracks from 2017 to 2023. The dot marks where each storm starts, the dashed line is the equator. ${CREDIT.en}`
      }
    >
      <img
        src={`${DIR}/tracks.webp`}
        alt={
          fr
            ? "Carte du Pacifique. Au nord de l'équateur, les trajectoires, nombreuses, partent vers l'ouest puis remontent vers le nord-est. Au sud, elles sont bien moins nombreuses et descendent surtout vers le sud-est."
            : "Map of the Pacific. North of the equator, many tracks head west, then curve up to the north-east. South of it, far fewer tracks, mostly heading south-east."
        }
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-xl"
      />
    </MediaFigure>
  );
}

/** Harold before and after our mirroring step, and as it should have been. */
export function MirrorCompare({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1560 / 510}
      caption={
        fr
          ? "Le vent de Harold le 7 avril 2020. À gauche, il tourne dans le sens des aiguilles d'une montre. Au milieu, ce que nos modèles ont reçu. À droite, un cyclone retourné correctement, qui tourne comme ceux du nord."
          : "Harold's wind on 7 April 2020. On the left, it turns clockwise. In the middle, what our models were given. On the right, a cyclone mirrored properly, which turns like the northern ones."
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/mirror-3.mp4`}
        poster={`${DIR}/mirror-3.webp`}
        width={1560}
        height={510}
        label={
          fr
            ? "Trois cartes de vent. La première et la troisième montrent un tourbillon. Dans celle du milieu, le vent arrive par deux côtés et repart par les deux autres, sans tourner."
            : "Three wind maps. The first and the third show a whirl. In the middle one, the wind comes in from two sides and leaves through the other two, without turning."
        }
        labels={
          fr
            ? [
                { top: 0, left: 0, text: "Tel quel" },
                { top: 0, left: 33.6, text: "Notre miroir" },
                { top: 0, left: 67.2, text: "Complet" },
              ]
            : [
                { top: 0, left: 0, text: "As it is" },
                { top: 0, left: 33.6, text: "Our mirror" },
                { top: 0, left: 67.2, text: "Full" },
              ]
        }
      />
    </MediaFigure>
  );
}

/** A real wind map rebuilt from its broadest waves, adding one at a time. */
export function WaveRebuild({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1600 / 900}
      caption={
        fr
          ? "Le vent de Mangkhut le 13 septembre 2018. À gauche, toutes les ondes de la carte, les plus larges au milieu du bord gauche\u00a0; le cadre entoure celles que l'on garde. Au milieu, leur nombre dans chaque direction, en ambre quand il atteint celui de mon modèle. À droite, la carte reconstruite avec ces seules ondes. La vidéo montre l'opération sur le vent lui-même\u00a0; dans le réseau, elle s'applique à des cartes intermédiaires qu'il a apprises."
          : "Mangkhut's wind on 13 September 2018. On the left, all the waves of the map, the broadest halfway up the left edge; the frame surrounds the ones we keep. In the middle, how many are kept in each direction, in amber when it reaches my model's setting. On the right, the map rebuilt from those waves alone. The video shows the operation on the wind itself; in the network, it applies to intermediate maps that it has learned."
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/waves.mp4`}
        poster={`${DIR}/waves.webp`}
        width={1600}
        height={900}
        label={
          fr
            ? "Avec une seule onde, la carte n'a que deux bandes de vent opposées. Avec deux, un tourbillon apparaît, et avec quatre son œil se dessine. Avec vingt, la carte est presque identique à l'originale."
            : "With a single wave, the map only has two opposite bands of wind. With two, a whirl appears, and with four its eye takes shape. With twenty, the map is almost identical to the original."
        }
      />
    </MediaFigure>
  );
}

/** Two storms, one prediction every six hours, against what really happened. */
export function PredictionReplay({ fr }: { fr: boolean }) {
  return (
    <MediaFigure
      ratio={1580 / 900}
      legend={
        <Legend
          items={[
            { color: "#ffffff", text: fr ? "contour\u00a0: la vraie direction" : "outline: the real direction" },
            { color: CYAN, text: fr ? "prévision juste" : "right prediction" },
            { color: AMBER, text: fr ? "prévision fausse" : "wrong prediction" },
          ]}
        />
      }
      caption={
        fr
          ? "Le FNO réentraîné en décembre 2026 avec les réglages de mars\u00a0: il redonne exactement les mêmes scores. Pour chaque océan, la tempête choisie est celle dont le score est le plus proche de la moyenne, parmi celles d'au moins 30 relevés."
          : "The FNO trained again in December 2026 with the settings of March: it gives exactly the same scores. For each ocean, the storm shown is the one whose score is closest to the average, among those with at least 30 readings."
      }
    >
      <LoopVideo
        fr={fr}
        src={`${DIR}/predictions.mp4`}
        poster={`${DIR}/predictions.webp`}
        width={1580}
        height={900}
        controlBottom={14}
        label={
          fr
            ? "Deux cartes où une tempête avance. Autour d'elle, un secteur coloré montre la direction prévue. À la fin, le modèle a juste 23 fois sur 49 pour Talim et 12 fois sur 38 pour Gita."
            : "Two maps where a storm moves along. Around it, a coloured sector shows the predicted direction. At the end, the model is right 23 times out of 49 for Talim and 12 times out of 38 for Gita."
        }
        labels={[
          { top: 0, left: 0, text: fr ? "Talim, Ouest, 2017" : "Talim, West, 2017" },
          { top: 0, left: 50.6, text: fr ? "Gita, Sud, 2018" : "Gita, South, 2018" },
        ]}
      />
    </MediaFigure>
  );
}
