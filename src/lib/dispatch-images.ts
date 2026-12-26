import type { ImageMetadata } from 'astro';
import type { ActualiteTopic } from './article-schema';
import type { Lang } from './i18n';
import {
  assignDispatchMediaKeys,
  resolveDispatchMediaKey,
  sortDispatchesDeterministically,
  type DispatchMediaKey,
  type ResolveDispatchMediaOptions,
} from './dispatch-media';

import greatWhiteImg from '../assets/images/grand-requin-blanc-hero.jpg';
import hammerheadImg from '../assets/images/requin-marteau-hero.jpg';
import hammerheadDetailImg from '../assets/images/requin-marteau-detail.jpg';
import whaleSharkImg from '../assets/images/requin-baleine-hero.jpg';
import whaleSharkDetailImg from '../assets/images/requin-baleine-detail.jpg';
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

import oceanicWhitetipImg from '../assets/images/actualites/oceanic-whitetip.jpg';
import greyReefSharkImg from '../assets/images/actualites/grey-reef-shark.jpg';
import lemonSharkImg from '../assets/images/actualites/lemon-shark.jpg';
import silvertipSharkImg from '../assets/images/actualites/silvertip-shark.jpg';
import sandTigerSharkImg from '../assets/images/actualites/sand-tiger-shark.jpg';
import leopardSharkImg from '../assets/images/actualites/leopard-shark.jpg';
import elephantSharkImg from '../assets/images/actualites/elephant-shark.jpg';
import caribbeanReefSharkImg from '../assets/images/actualites/caribbean-reef-shark.jpg';
import catsharkImg from '../assets/images/actualites/catshark.jpg';
import spottedEagleRayImg from '../assets/images/actualites/spotted-eagle-ray.jpg';
import silkySharkImg from '../assets/images/actualites/silky-shark.jpg';
import aquariumSandbarImg from '../assets/images/actualites/aquarium-sandbar.jpg';
import duskySharkImg from '../assets/images/actualites/dusky-shark.jpg';
import bambooSharkImg from '../assets/images/actualites/bamboo-shark.jpg';
import smoothHoundImg from '../assets/images/actualites/smooth-hound.jpg';
import wobbegongSharkImg from '../assets/images/actualites/wobbegong-shark.jpg';
import yellowfinTunaImg from '../assets/images/actualites/yellowfin-tuna.jpg';
import blueMarlinImg from '../assets/images/actualites/blue-marlin.jpg';

export interface ResolvedDispatchVisual {
  image: ImageMetadata;
  alt: string;
  credit: string;
}

export interface DispatchVisualSource {
  slug: string;
  publishedAt: string;
  translationKey?: string;
  speciesSlugs: readonly string[];
  topic: ActualiteTopic;
  originalStudyTitle?: string;
  title?: string;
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
  'hammerhead-detail': {
    image: hammerheadDetailImg,
    alt: {
      fr: 'Banc de requins-marteaux halicornes en eaux pélagiques',
      en: 'School of scalloped hammerhead sharks in pelagic waters',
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
  'whale-shark-detail': {
    image: whaleSharkDetailImg,
    alt: {
      fr: 'Détail de la robe mouchetée d’un requin-baleine sous la surface',
      en: 'Close-up of a whale shark’s spotted skin beneath the surface',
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
  'oceanic-whitetip': {
    image: oceanicWhitetipImg,
    alt: {
      fr: 'Requin longimane (Carcharhinus longimanus) en haute mer',
      en: 'Oceanic whitetip shark (Carcharhinus longimanus) in open sea',
    },
    credit: 'Johan Lantz / Wikimedia Commons (CC BY-SA 3.0)',
  },
  'grey-reef-shark': {
    image: greyReefSharkImg,
    alt: {
      fr: 'Requin bordé (Carcharhinus limbatus) patrouillant un récif tropical',
      en: 'Blacktip shark (Carcharhinus limbatus) patrolling a tropical reef',
    },
    credit: 'Albert Kok / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'lemon-shark': {
    image: lemonSharkImg,
    alt: {
      fr: 'Requin-citron (Negaprion brevirostris) évoluant en eaux côtières claires',
      en: 'Lemon shark (Negaprion brevirostris) cruising in clear coastal waters',
    },
    credit: 'Albert Kok / Wikimedia Commons (CC BY-SA 3.0)',
  },
  'silvertip-shark': {
    image: silvertipSharkImg,
    alt: {
      fr: 'Requin pointe blanche des récifs (Carcharhinus albimarginatus) en pleine eau',
      en: 'Silvertip shark (Carcharhinus albimarginatus) gliding in open water',
    },
    credit: 'Wikimedia Commons (Public Domain)',
  },
  'sand-tiger-shark': {
    image: sandTigerSharkImg,
    alt: {
      fr: 'Requin cuivre (Carcharhinus brachyurus) évoluant en eaux tempérées côtières',
      en: 'Copper shark (Carcharhinus brachyurus) gliding through coastal waters',
    },
    credit: 'Robert Nyman / Wikimedia Commons (CC BY 2.0)',
  },
  'leopard-shark': {
    image: leopardSharkImg,
    alt: {
      fr: 'Requin léopard (Triakis semifasciata) dans une forêt de kelp',
      en: 'Leopard shark (Triakis semifasciata) swimming through a kelp forest',
    },
    credit: 'Matthew Field / Wikimedia Commons (CC BY-SA 3.0)',
  },
  'elephant-shark': {
    image: elephantSharkImg,
    alt: {
      fr: 'Requin-éléphant australien (Callorhinchus milii), chimère cartilagineuse',
      en: 'Australian elephant shark (Callorhinchus milii), cartilaginous chimaera',
    },
    credit: 'Fir0002 / Flagstaffotos / Wikimedia Commons (GFDL 1.2)',
  },
  'caribbean-reef-shark': {
    image: caribbeanReefSharkImg,
    alt: {
      fr: 'Requins de récif des Caraïbes (Carcharhinus perezi) dans une zone protégée',
      en: 'Caribbean reef sharks (Carcharhinus perezi) in a protected marine area',
    },
    credit: 'Albert Kok / Wikimedia Commons (CC0)',
  },
  catshark: {
    image: catsharkImg,
    alt: {
      fr: 'Petite roussette (Scyliorhinus canicula), modèle d’étude des élasmobranches',
      en: 'Small-spotted catshark (Scyliorhinus canicula), model elasmobranch species',
    },
    credit: 'Hans Hillewaert / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'spotted-eagle-ray': {
    image: spottedEagleRayImg,
    alt: {
      fr: 'Raie léopard (Aetobatus narinari) planant au-dessus d’un plateau récifal',
      en: 'Spotted eagle ray (Aetobatus narinari) gliding over a reef shelf',
    },
    credit: 'Wikimedia Commons (Public Domain)',
  },
  'silky-shark': {
    image: silkySharkImg,
    alt: {
      fr: 'Requin soyeux (Carcharhinus falciformis) en eaux pélagiques tropicales',
      en: 'Silky shark (Carcharhinus falciformis) in tropical pelagic waters',
    },
    credit: 'Alex Chernikh / Wikimedia Commons (CC BY 2.5)',
  },
  'aquarium-sandbar': {
    image: aquariumSandbarImg,
    alt: {
      fr: 'Requin gris (Carcharhinus plumbeus) évoluant dans un grand bassin multi-espèces',
      en: 'Sandbar shark (Carcharhinus plumbeus) swimming in a mixed-species aquarium habitat',
    },
    credit: 'Brian Gratwicke / Wikimedia Commons (CC BY 2.0)',
  },
  'dusky-shark': {
    image: duskySharkImg,
    alt: {
      fr: 'Requin sombre (Carcharhinus obscurus) en mer Rouge',
      en: 'Dusky shark (Carcharhinus obscurus) swimming in open coastal waters',
    },
    credit: 'Eliad Malin / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'bamboo-shark': {
    image: bambooSharkImg,
    alt: {
      fr: 'Requin-chabot gris (Hemiscylliidae), proche parent du requin-chabot ocellé',
      en: 'Grey bamboo shark (Hemiscylliidae), close relative of the epaulette shark',
    },
    credit: 'Citron / Wikimedia Commons (CC BY-SA 3.0)',
  },
  'smooth-hound': {
    image: smoothHoundImg,
    alt: {
      fr: 'Émissole tachetée (Mustelus asterias), squale benthique de Méditerranée et d’Atlantique',
      en: 'Starry smooth-hound (Mustelus asterias), benthic houndshark of European waters',
    },
    credit: 'Hans Hillewaert / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'wobbegong-shark': {
    image: wobbegongSharkImg,
    alt: {
      fr: 'Requin-tapis tacheté (Orectolobus maculatus) camouflé sur un récif',
      en: 'Spotted wobbegong shark (Orectolobus maculatus) resting on a coral reef',
    },
    credit: 'Wikimedia Commons (CC BY-SA 3.0)',
  },
  'yellowfin-tuna': {
    image: yellowfinTunaImg,
    alt: {
      fr: 'Thon albacore (Thunnus albacares) en chasse dans le courant océanique',
      en: 'Yellowfin tuna (Thunnus albacares) cruising through oceanic currents',
    },
    credit: 'Al McGlashan / Wikimedia Commons (CC BY-SA 4.0)',
  },
  'blue-marlin': {
    image: blueMarlinImg,
    alt: {
      fr: 'Makaire bleu de l’Atlantique (Makaira nigricans) en eaux pélagiques',
      en: 'Atlantic blue marlin (Makaira nigricans) in open pelagic waters',
    },
    credit: 'NOAA / Wikimedia Commons (Public Domain)',
  },
};

export function getDispatchVisualByKey(
  key: DispatchMediaKey,
  lang: Lang
): ResolvedDispatchVisual {
  const entry = VISUAL_MAP[key];
  return {
    image: entry.image,
    alt: entry.alt[lang],
    credit: entry.credit,
  };
}

export function resolveDispatchVisual(
  speciesSlugs: readonly string[],
  topic: ActualiteTopic,
  lang: Lang,
  options?: ResolveDispatchMediaOptions
): ResolvedDispatchVisual {
  const key = resolveDispatchMediaKey(speciesSlugs, topic, options);
  return getDispatchVisualByKey(key, lang);
}

/**
 * Computes a consistent, non-repeating cover visual map for an entire language feed.
 * Uses language-independent keys (publishedAt, translationKey, originalStudyTitle) so
 * FR and EN pairs and index/detail views always display the exact same photograph.
 */
export function buildDispatchVisualMap(
  entries: readonly DispatchVisualSource[],
  lang: Lang
): Map<string, ResolvedDispatchVisual> {
  const sorted = sortDispatchesDeterministically(entries);
  const keyMap = assignDispatchMediaKeys(
    sorted.map((item) => ({
      id: item.slug,
      speciesSlugs: item.speciesSlugs,
      topic: item.topic,
      seed: item.translationKey || item.slug,
      contextText: item.originalStudyTitle || item.title || '',
    }))
  );

  const visualMap = new Map<string, ResolvedDispatchVisual>();
  for (const [slug, key] of keyMap.entries()) {
    visualMap.set(slug, getDispatchVisualByKey(key, lang));
  }
  return visualMap;
}
