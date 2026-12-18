import type { ImageMetadata } from 'astro';
import type { ActualiteTopic } from './article-schema';
import type { Lang } from './i18n';
import { resolveDispatchMediaKey, type DispatchMediaKey } from './dispatch-media';

import greatWhiteImg from '../assets/images/grand-requin-blanc-hero.jpg';
import hammerheadImg from '../assets/images/requin-marteau-hero.jpg';
import whaleSharkImg from '../assets/images/requin-baleine-hero.jpg';
import tigerSharkImg from '../assets/images/requin-tigre-hero.jpg';
import nurseSharkImg from '../assets/images/requin-nourrice-hero.jpg';
import greenlandImg from '../assets/images/requin-groenland-hero.jpg';
import makoImg from '../assets/images/requin-mako-hero.jpg';
import blacktipImg from '../assets/images/requin-pointes-noires-hero.jpg';
import zebraImg from '../assets/images/requin-zebre-hero.png';
import goblinImg from '../assets/images/requin-lutin-hero.jpg';
import thresherImg from '../assets/images/requin-renard-hero.jpg';
import blueSharkImg from '../assets/images/requin-bleu-hero.jpg';
import bullSharkImg from '../assets/images/requin-bouledogue-hero.jpg';
import baskingSharkImg from '../assets/images/requin-pelerin-hero.jpg';
import swordfishImg from '../assets/images/espadon-hero.jpg';
import sailfishImg from '../assets/images/voilier-hero.jpg';
import bluefinImg from '../assets/images/thon-rouge-hero.jpg';
import mantaImg from '../assets/images/raie-manta-hero.jpg';
import conservationImg from '../assets/images/conservation-hero.jpg';
import biologyImg from '../assets/images/biologie-hero.jpg';
import biologyGillsImg from '../assets/images/biologie-gills.jpg';
import reefImg from '../assets/images/conservation-reef.jpg';
import mythsImg from '../assets/images/mythes-hero.jpg';

export interface ResolvedDispatchVisual {
  image: ImageMetadata;
  alt: string;
  credit: string;
}

const VISUAL_MAP: Record<
  DispatchMediaKey,
  { image: ImageMetadata; alt: Record<Lang, string>; credit: string }
> = {
  'great-white': {
    image: greatWhiteImg,
    alt: {
      fr: 'Grand requin blanc évoluant en pleine eau',
      en: 'Great white shark cruising in open water',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  hammerhead: {
    image: hammerheadImg,
    alt: {
      fr: 'Requin-marteau halicorne dans les courants océaniques',
      en: 'Scalloped hammerhead shark in oceanic currents',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'whale-shark': {
    image: whaleSharkImg,
    alt: {
      fr: 'Requin-baleine filtrant le plancton en mer ouverte',
      en: 'Whale shark filter-feeding in open water',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'tiger-shark': {
    image: tigerSharkImg,
    alt: {
      fr: 'Requin-tigre patrouillant près d’un récif tropical',
      en: 'Tiger shark patrolling a tropical reef edge',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'nurse-shark': {
    image: nurseSharkImg,
    alt: {
      fr: 'Requin-nourrice posé sur un récif sableux',
      en: 'Nurse shark resting near a sandy reef',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'greenland-shark': {
    image: greenlandImg,
    alt: {
      fr: 'Requin du Groenland dans les eaux profondes arctiques',
      en: 'Greenland shark gliding through Arctic deep waters',
    },
    credit: 'NOAA Okeanos Explorer / Wikimedia Commons',
  },
  'shortfin-mako': {
    image: makoImg,
    alt: {
      fr: 'Requin mako fendant la haute mer',
      en: 'Shortfin mako shark slicing through pelagic waters',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'blacktip-reef': {
    image: blacktipImg,
    alt: {
      fr: 'Requin à pointes noires au-dessus d’un lagon corallien',
      en: 'Blacktip reef shark patrolling a coral lagoon',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'zebra-shark': {
    image: zebraImg,
    alt: {
      fr: 'Requin-zèbre sur un fond corallien indo-pacifique',
      en: 'Zebra shark over an Indo-Pacific coral seabed',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'goblin-shark': {
    image: goblinImg,
    alt: {
      fr: 'Requin lutin des grands fonds marins',
      en: 'Deep-sea goblin shark specimen',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'thresher-shark': {
    image: thresherImg,
    alt: {
      fr: 'Requin-renard pélagique dans le bleu océanique',
      en: 'Pelagic thresher shark in open ocean',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'blue-shark': {
    image: blueSharkImg,
    alt: {
      fr: 'Requin peau bleue au large des Açores',
      en: 'Blue shark swimming in the North Atlantic',
    },
    credit: 'Diego Delso / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'bull-shark': {
    image: bullSharkImg,
    alt: {
      fr: 'Requin-bouledogue en eaux côtières',
      en: 'Bull shark patrolling coastal waters',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'basking-shark': {
    image: baskingSharkImg,
    alt: {
      fr: 'Requin-pèlerin filtrant le zooplancton',
      en: 'Basking shark filter-feeding near the surface',
    },
    credit: 'Greg Skomal / NOAA / Wikimedia Commons',
  },
  swordfish: {
    image: swordfishImg,
    alt: {
      fr: 'Espadon évoluant dans les eaux pélagiques',
      en: 'Swordfish gliding through pelagic waters',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  sailfish: {
    image: sailfishImg,
    alt: {
      fr: 'Voilier de l’Indo-Pacifique déployant sa dorsale',
      en: 'Indo-Pacific sailfish flaring its dorsal sail',
    },
    credit: 'Ifremer / Wikimedia Commons (CC BY 4.0)',
  },
  'bluefin-tuna': {
    image: bluefinImg,
    alt: {
      fr: 'Banc de thons rouges de l’Atlantique',
      en: 'School of Atlantic bluefin tuna in open sea',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'manta-ray': {
    image: mantaImg,
    alt: {
      fr: 'Raie manta océanique géante en plein vol pélagique',
      en: 'Giant oceanic manta ray gliding through open water',
    },
    credit: 'Arturo de Frias Marques / Wikimedia Commons (CC BY-SA 4.0)',
  },
  conservation: {
    image: conservationImg,
    alt: {
      fr: 'Requins évoluant dans un sanctuaire marin protégé',
      en: 'Sharks swimming in a protected marine sanctuary',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  biology: {
    image: biologyImg,
    alt: {
      fr: 'Anatomie hydrodynamique d’un requin en milieu marin',
      en: 'Hydrodynamic shark anatomy in open ocean',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  'biology-gills': {
    image: biologyGillsImg,
    alt: {
      fr: 'Détail biologique d’un élasmobranche en mer',
      en: 'Biological close-up of an elasmobranch underwater',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  reef: {
    image: reefImg,
    alt: {
      fr: 'Écosystème corallien et prédateurs récifaux',
      en: 'Coral reef ecosystem and resident reef predators',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
  myths: {
    image: mythsImg,
    alt: {
      fr: 'Observation pacifique de requins en plongée',
      en: 'Peaceful underwater shark observation',
    },
    credit: 'Wikimedia Commons / PELAGOS Archive',
  },
};

export function resolveDispatchVisual(
  speciesSlugs: readonly string[],
  topic: ActualiteTopic,
  lang: Lang
): ResolvedDispatchVisual {
  const key = resolveDispatchMediaKey(speciesSlugs, topic);
  const entry = VISUAL_MAP[key];
  return {
    image: entry.image,
    alt: entry.alt[lang],
    credit: entry.credit,
  };
}
