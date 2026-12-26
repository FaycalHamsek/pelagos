import type { Lang } from '../lib/i18n';

export interface SpeciesVersusMetrics {
  maxSpeedKmh: number;
  speedDisplay: Record<Lang, string>;
  speedNote?: Record<Lang, string>;
  maxDepthMeters: number;
  maxLifespanYears: number;
  superpower: Record<Lang, string>;
}

export const BIOMECHANICS_SPEED_FOOTNOTE: Record<Lang, string> = {
  fr: 'Note scientifique : chez les poissons à rostre (voilier, espadon, makaire), les records historiques de 80 à 110 km/h proviennent d’estimations de surface ; la biomécanique moderne (Svendsen et al., 2016) situe la vitesse soutenue mesurée autour de 35 à 55 km/h en raison des limites de cavitation.',
  en: 'Scientific note: for billfish (sailfish, swordfish, marlin), classic 80–110 km/h figures come from historical surface estimates; modern biomechanics (Svendsen et al., 2016) measures sustained hunting speeds around 35–55 km/h due to fin cavitation limits.',
};

export const SPECIES_VERSUS_META: Record<string, SpeciesVersusMetrics> = {
  'great-white': {
    maxSpeedKmh: 56,
    speedDisplay: { fr: '56 km/h', en: '56 km/h' },
    maxDepthMeters: 1200,
    maxLifespanYears: 70,
    superpower: {
      fr: 'Endothermie régionale (+14 °C) et attaques verticales depuis les abysses.',
      en: 'Regional endothermy (+14 °C) and breaching ambush strikes from deep water.',
    },
  },
  'scalloped-hammerhead': {
    maxSpeedKmh: 40,
    speedDisplay: { fr: '40 km/h', en: '40 km/h' },
    maxDepthMeters: 1000,
    maxLifespanYears: 35,
    superpower: {
      fr: 'Céphalofoil à vision 360° et plongées en apnée volontaire à 800 m.',
      en: '360° stereoscopic cephalofoil and breath-holding dives down to 800 m.',
    },
  },
  'whale-shark': {
    maxSpeedKmh: 5,
    speedDisplay: { fr: '5 km/h', en: '5 km/h' },
    maxDepthMeters: 1928,
    maxLifespanYears: 100,
    superpower: {
      fr: 'Plus grand poisson vivant sur Terre (18 m) capable de plonger à près de 2 000 m.',
      en: 'Largest living fish on Earth (18 m) capable of diving nearly 2,000 m deep.',
    },
  },
  'tiger-shark': {
    maxSpeedKmh: 32,
    speedDisplay: { fr: '32 km/h', en: '32 km/h' },
    maxDepthMeters: 1136,
    maxLifespanYears: 50,
    superpower: {
      fr: 'Dents crénelées en ouvre-boîte capables de briser la carapace des tortues.',
      en: 'Serrated notched teeth engineered to shear straight through sea turtle shells.',
    },
  },
  'nurse-shark': {
    maxSpeedKmh: 25,
    speedDisplay: { fr: '25 km/h', en: '25 km/h' },
    maxDepthMeters: 130,
    maxLifespanYears: 30,
    superpower: {
      fr: 'Pompage buccal permettant de respirer immobile et aspiration éclair des proies.',
      en: 'Buccal pumping for motionless breathing and explosive suction feeding.',
    },
  },
  'greenland-shark': {
    maxSpeedKmh: 3,
    speedDisplay: { fr: '3 km/h', en: '3 km/h' },
    maxDepthMeters: 2200,
    maxLifespanYears: 400,
    superpower: {
      fr: 'Record absolu de longévité vertébrée (jusqu’à 400 ans) dans les eaux arctiques.',
      en: 'Longest-lived vertebrate known on Earth (up to 400 years) in Arctic waters.',
    },
  },
  'shortfin-mako': {
    maxSpeedKmh: 74,
    speedDisplay: { fr: '74 km/h', en: '74 km/h' },
    maxDepthMeters: 740,
    maxLifespanYears: 35,
    superpower: {
      fr: 'Requin le plus rapide au monde avec denticules micro-flexibles anti-traînée.',
      en: 'Fastest shark on Earth with flexible micro-denticles that suppress drag.',
    },
  },
  'blacktip-reef': {
    maxSpeedKmh: 35,
    speedDisplay: { fr: '35 km/h', en: '35 km/h' },
    maxDepthMeters: 75,
    maxLifespanYears: 25,
    superpower: {
      fr: 'Agilité chirurgicale dans 30 cm d’eau sur les platiers coralliens.',
      en: 'Pinpoint agility hunting across shallow coral flats barely 30 cm deep.',
    },
  },
  'zebra-shark': {
    maxSpeedKmh: 18,
    speedDisplay: { fr: '18 km/h', en: '18 km/h' },
    maxDepthMeters: 90,
    maxLifespanYears: 30,
    superpower: {
      fr: 'Métamorphose complète des rayures en taches et capacité de parthénogenèse.',
      en: 'Complete juvenile-to-adult pattern shift and documented parthenogenesis.',
    },
  },
  'goblin-shark': {
    maxSpeedKmh: 12,
    speedDisplay: { fr: '12 km/h', en: '12 km/h' },
    maxDepthMeters: 1300,
    maxLifespanYears: 60,
    superpower: {
      fr: 'Mâchoire catapulte projetée à 3 m/s dans l’obscurité totale des abysses.',
      en: 'Slingshot jaw projection firing at 3 m/s in pitch-black abyssal depths.',
    },
  },
  'pelagic-thresher': {
    maxSpeedKmh: 45,
    speedDisplay: { fr: '45 km/h (queue 80 km/h)', en: '45 km/h (whip 80 km/h)' },
    maxDepthMeters: 300,
    maxLifespanYears: 29,
    superpower: {
      fr: 'Coup de fouet caudal supersonique créant une onde de choc qui assomme les bancs.',
      en: 'Overhead tail-whip generating shockwaves that stun schooling sardines.',
    },
  },
  'blue-shark': {
    maxSpeedKmh: 39,
    speedDisplay: { fr: '39 km/h', en: '39 km/h' },
    maxDepthMeters: 1000,
    maxLifespanYears: 20,
    superpower: {
      fr: 'Planeur transocéanique bouclant jusqu’à 9 000 km en exploitant les gyres marins.',
      en: 'Transoceanic glider cruising up to 9,000 km along warm ocean gyres.',
    },
  },
  'bull-shark': {
    maxSpeedKmh: 40,
    speedDisplay: { fr: '40 km/h', en: '40 km/h' },
    maxDepthMeters: 150,
    maxLifespanYears: 32,
    superpower: {
      fr: 'Osmorégulation rénale unique permettant de remonter l’Amazone sur 3 700 km.',
      en: 'Kidney osmoregulation enabling 3,700 km journeys up freshwater rivers.',
    },
  },
  'basking-shark': {
    maxSpeedKmh: 18,
    speedDisplay: { fr: '18 km/h (sauts rapides)', en: '18 km/h (breaching)' },
    maxDepthMeters: 1200,
    maxLifespanYears: 50,
    superpower: {
      fr: 'Filtre jusqu’à 2 millions de litres d’eau par heure tout en pouvant sauter hors de l’eau.',
      en: 'Filters 2 million liters of seawater per hour yet breaches fully airborne.',
    },
  },
  swordfish: {
    maxSpeedKmh: 97,
    speedDisplay: { fr: '~50–97 km/h*', en: '~50–97 km/h*' },
    speedNote: {
      fr: 'Estimations historiques jusqu’à 97 km/h ; vitesse biomécanique soutenue mesurée ~35–50 km/h.',
      en: 'Historical estimates up to 97 km/h; measured biomechanical sustained speed ~35–50 km/h.',
    },
    maxDepthMeters: 900,
    maxLifespanYears: 20,
    superpower: {
      fr: 'Organe chauffant cérébral (+15 °C) multipliant par 10 la vitesse de vision abyssale.',
      en: 'Biological brain heater (+15 °C) boosting deep-sea visual speed tenfold.',
    },
  },
  sailfish: {
    maxSpeedKmh: 110,
    speedDisplay: { fr: '~55–110 km/h*', en: '~55–110 km/h*' },
    speedNote: {
      fr: 'Estimations historiques jusqu’à 110 km/h ; mesures biomécaniques récentes ~35–55 km/h (limite de cavitation, Svendsen et al. 2016).',
      en: 'Historical estimates up to 110 km/h; recent biomechanical measurements ~35–55 km/h (cavitation limit, Svendsen et al. 2016).',
    },
    maxDepthMeters: 200,
    maxLifespanYears: 15,
    superpower: {
      fr: 'Sprinter pélagique hors norme, capable d’allumer des flashs bleu électrique en chasse coordonnée.',
      en: 'Extraordinary pelagic sprinter flashing electric-blue stripes during coordinated group hunts.',
    },
  },
  'bluefin-tuna': {
    maxSpeedKmh: 70,
    speedDisplay: { fr: '70 km/h', en: '70 km/h' },
    maxDepthMeters: 1000,
    maxLifespanYears: 40,
    superpower: {
      fr: 'Muscles chauffés à +20 °C traversant l’Atlantique entier en moins de 60 jours.',
      en: 'Warm-blooded muscles (+20 °C) crossing the entire Atlantic in under 60 days.',
    },
  },
  'manta-ray': {
    maxSpeedKmh: 35,
    speedDisplay: { fr: '35 km/h', en: '35 km/h' },
    maxDepthMeters: 1200,
    maxLifespanYears: 45,
    superpower: {
      fr: 'Plus grand ratio cerveau/masse de tous les poissons et envergure géante de 7 m.',
      en: 'Highest brain-to-body ratio of any fish on a monumental 7 m wingspan.',
    },
  },
  'oceanic-whitetip': {
    maxSpeedKmh: 38,
    speedDisplay: { fr: '38 km/h', en: '38 km/h' },
    maxDepthMeters: 1080,
    maxLifespanYears: 25,
    superpower: {
      fr: 'Nageoires pectorales en pagaies géantes conçues pour planer sur des milliers de kilomètres de haute mer.',
      en: 'Oversized paddle-like pectoral fins built to glide effortlessly across open-ocean deserts.',
    },
  },
  'lemon-shark': {
    maxSpeedKmh: 30,
    speedDisplay: { fr: '30 km/h', en: '30 km/h' },
    maxDepthMeters: 90,
    maxLifespanYears: 30,
    superpower: {
      fr: 'Apprentissage social avéré et retour fidèle dans sa mangrove natale 15 ans après sa naissance.',
      en: 'Proven social learning and homing precision back to its exact birth mangrove after 15 years.',
    },
  },
  'leopard-shark': {
    maxSpeedKmh: 22,
    speedDisplay: { fr: '22 km/h', en: '22 km/h' },
    maxDepthMeters: 90,
    maxLifespanYears: 30,
    superpower: {
      fr: 'Aspiration benthique chirurgicale et agrégations thermorégulatrices en eaux chaudes peu profondes.',
      en: 'Precision benthic suction feeding and warm-shallow thermal aggregations to speed gestation.',
    },
  },
  'blue-marlin': {
    maxSpeedKmh: 82,
    speedDisplay: { fr: '~50–82 km/h*', en: '~50–82 km/h*' },
    speedNote: {
      fr: 'Estimations historiques jusqu’à 82 km/h ; vitesses mesurées par balises et biomécanique autour de 35–50 km/h.',
      en: 'Historical estimates up to 82 km/h; tag and biomechanical measurements around 35–50 km/h.',
    },
    maxDepthMeters: 800,
    maxLifespanYears: 27,
    superpower: {
      fr: 'Colosse de 800 kg à flashs bleu électrique (chromatophores) doté d’un radiateur cérébral.',
      en: '800 kg titan flashing electric-blue chromatophores with a built-in cranial heater.',
    },
  },
  'yellowfin-tuna': {
    maxSpeedKmh: 75,
    speedDisplay: { fr: '75 km/h', en: '75 km/h' },
    maxDepthMeters: 1160,
    maxLifespanYears: 9,
    superpower: {
      fr: 'Muscles chauffés à haute fréquence et nageoires escamotables pour fendre les courants à 75 km/h.',
      en: 'Heated swimming muscles and retractable fins engineered for 75 km/h pelagic sprints.',
    },
  },
  'spotted-eagle-ray': {
    maxSpeedKmh: 28,
    speedDisplay: { fr: '28 km/h', en: '28 km/h' },
    maxDepthMeters: 80,
    maxLifespanYears: 20,
    superpower: {
      fr: 'Plaques dentaires en chevrons broyant les conques et sauts acrobatiques hors des vagues.',
      en: 'Chevron tooth plates that crush hard conchs and soaring leaps clear above the waves.',
    },
  },
};

export interface FeaturedDuel {
  leftKey: string;
  rightKey: string;
  label: Record<Lang, string>;
}

export const FEATURED_DUELS: FeaturedDuel[] = [
  {
    leftKey: 'shortfin-mako',
    rightKey: 'swordfish',
    label: { fr: 'Mako vs Espadon', en: 'Mako vs Swordfish' },
  },
  {
    leftKey: 'blue-marlin',
    rightKey: 'sailfish',
    label: { fr: 'Makaire Bleu vs Voilier', en: 'Blue Marlin vs Sailfish' },
  },
  {
    leftKey: 'yellowfin-tuna',
    rightKey: 'bluefin-tuna',
    label: { fr: 'Albacore vs Thon Rouge', en: 'Yellowfin vs Bluefin Tuna' },
  },
  {
    leftKey: 'whale-shark',
    rightKey: 'manta-ray',
    label: { fr: 'Requin-Baleine vs Raie Manta', en: 'Whale Shark vs Manta Ray' },
  },
  {
    leftKey: 'great-white',
    rightKey: 'oceanic-whitetip',
    label: { fr: 'Grand Blanc vs Longimane', en: 'Great White vs Oceanic Whitetip' },
  },
  {
    leftKey: 'spotted-eagle-ray',
    rightKey: 'tiger-shark',
    label: { fr: 'Raie Léopard vs Requin-Tigre', en: 'Eagle Ray vs Tiger Shark' },
  },
];
