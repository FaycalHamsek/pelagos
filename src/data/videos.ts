import type { Lang } from '../lib/i18n';

export type VideoFormat = 'documentaire' | 'reportage' | 'podcast';

export interface VideoItem {
  id: string;
  source: string;
  format: VideoFormat;
  featured?: boolean;
  title: Record<Lang, string>;
  duration: Record<Lang, string>;
  description: Record<Lang, string>;
  thumbnailUrl: string;
  embeddable: boolean;
}

export const VIDEOS: VideoItem[] = [
  {
    id: 'rGlb2qbPDrc',
    source: 'Nat Geo Wild',
    format: 'documentaire',
    featured: true,
    title: {
      fr: 'Requins contre le reste du monde (Documentaire complet)',
      en: 'Sharks vs. The World (Full Episode)',
    },
    duration: { fr: '44 min', en: '44 min' },
    description: {
      fr: 'Plongée grand format au cœur des stratégies de chasse, des migrations et des interactions entre requins et grands prédateurs marins.',
      en: 'A full-length documentary investigating shark hunting tactics, oceanic migrations, and clashes with rival marine apex predators.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/rGlb2qbPDrc/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'UKDJ3QaVRvM',
    source: 'ARTE',
    format: 'documentaire',
    title: {
      fr: 'Les épaves, des oasis pour la nature | Documentaire',
      en: 'Shipwrecks: Underwater Oases for Marine Life | Documentary',
    },
    duration: { fr: '43 min', en: '43 min' },
    description: {
      fr: 'Comment les navires engloutis deviennent des récifs artificiels abritant requins, raies et biodiversité pélagique.',
      en: 'How sunken vessels become thriving artificial reefs sheltering sharks, rays, and pelagic biodiversity.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/UKDJ3QaVRvM/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'rAUxjX23euE',
    source: 'Moth Light Media',
    format: 'documentaire',
    title: {
      fr: 'La vie extrême de l’espadon dans les courants profonds',
      en: 'The Ridiculously Extreme Lives of Swordfish',
    },
    duration: { fr: '14 min', en: '14 min' },
    description: {
      fr: 'Anatomie, chauffage cérébral et plongées crépusculaires de Xiphias gladius, le gladiateur solitaire du grand large.',
      en: 'Anatomy, brain-heating optics, and twilight-zone dives of Xiphias gladius, the solitary gladiator of the open sea.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/rAUxjX23euE/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'pRyFGSTaQ_Y',
    source: 'BBC Earth',
    format: 'reportage',
    title: {
      fr: 'Le voilier, maître chasseur en haute mer | Planet Earth',
      en: 'Sailfish Are Master Hunters | Planet Earth',
    },
    duration: { fr: '5 min', en: '5 min' },
    description: {
      fr: 'Images haute vitesse d’un banc de voiliers encerclant des sardines grâce à leurs dorsales déployées et leurs flashs électriques.',
      en: 'High-speed sequences of sailfish coordinating baitball hunts with flared dorsal sails and flashing cobalt stripes.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/pRyFGSTaQ_Y/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'rMtumsxoT8c',
    source: 'BBC Earth',
    format: 'reportage',
    title: {
      fr: 'Sur la piste du thon rouge de l’Atlantique | A Perfect Planet',
      en: 'Tracking Bluefin Tuna | A Perfect Planet',
    },
    duration: { fr: '6 min', en: '6 min' },
    description: {
      fr: 'Comment les balises scientifiques révèlent les traversées transocéaniques et la renaissance du thon rouge.',
      en: 'How scientific satellite tracking reveals the epic ocean crossings and ecological recovery of bluefin tuna.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/rMtumsxoT8c/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'lG194JmsN_A',
    source: 'Brut.',
    format: 'reportage',
    title: {
      fr: 'Quels sont les secrets de ce mystérieux requin qui résiste aux siècles ?',
      en: 'Inside the Secrets of the Mysterious Shark That Outlives Centuries',
    },
    duration: { fr: '16 min', en: '16 min' },
    description: {
      fr: 'Enquête scientifique sur le requin du Groenland, le vertébré à la plus grande longévité connue sur Terre.',
      en: 'A scientific deep-dive into the Greenland shark, the longest-lived vertebrate known on Earth.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/lG194JmsN_A/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: '8yVarAiWvWw',
    source: 'National Geographic',
    format: 'reportage',
    title: {
      fr: 'Le requin du Groenland, ce chasseur lent et aveugle des eaux glacées',
      en: 'The Greenland Shark: Slow, Nearly Blind Hunter of Frozen Waters',
    },
    duration: { fr: '2 min', en: '2 min' },
    description: {
      fr: 'Un portrait bref et saisissant de la vie au ralenti sous les glaces de l’Atlantique Nord.',
      en: 'A concise, haunting look at slow-motion life beneath the ice of the North Atlantic.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/8yVarAiWvWw/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'LtxslAGt4V8',
    source: 'Média24',
    format: 'reportage',
    title: {
      fr: 'Pourquoi les requins disparaissent-ils malgré les interdictions de pêche ?',
      en: 'Why Are Sharks Still Declining Despite Fishing Bans?',
    },
    duration: { fr: '1 min', en: '1 min' },
    description: {
      fr: 'Décryptage des angles morts réglementaires, des prises accessoires et du commerce international d’ailerons.',
      en: 'Unpacking regulatory loopholes, industrial bycatch, and the global fin trade.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/LtxslAGt4V8/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'ngAdoFz5y8c',
    source: 'Sea Shepherd',
    format: 'reportage',
    title: {
      fr: 'Stop Shark Finning — Sea Shepherd Conservation Society',
      en: 'Stop Shark Finning — Sea Shepherd Conservation Society',
    },
    duration: { fr: '1 min', en: '1 min' },
    description: {
      fr: 'Campagne de sensibilisation sur l’impact écologique critique de la pêche aux ailerons.',
      en: 'Awareness campaign highlighting the ecological cost of industrial shark finning.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/ngAdoFz5y8c/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'svlEfxTyJQE',
    source: 'TED-Ed',
    format: 'podcast',
    title: {
      fr: 'CONFÉRENCE — Pourquoi les requins sont-ils si extraordinaires ? (Tierney Thys)',
      en: 'TALK — Why Are Sharks So Awesome? (Tierney Thys)',
    },
    duration: { fr: 'Talk • 5 min', en: 'Talk • 5 min' },
    description: {
      fr: 'La biologiste marine Tierney Thys décrypte 450 millions d’années d’innovations sensorielles et évolutives chez les squales.',
      en: 'Marine biologist Tierney Thys explores 450 million years of sensory and evolutionary breakthroughs in sharks.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/svlEfxTyJQE/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: 'lo_nApYawZk',
    source: 'TEDx Talks',
    format: 'podcast',
    title: {
      fr: 'CONFÉRENCE — Requins : pas des monstres, mais des chefs-d’œuvre (Emer Shovlin)',
      en: 'TALK — Sharks: Not Monsters, But Masterpieces (Emer Shovlin)',
    },
    duration: { fr: 'Talk • 12 min', en: 'Talk • 12 min' },
    description: {
      fr: 'Un plaidoyer éclairé pour remplacer la peur médiatique par la compréhension écologique des grands prédateurs marins.',
      en: 'A compelling talk replacing cinematic fear with ecological appreciation for oceanic apex predators.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/lo_nApYawZk/hqdefault.jpg',
    embeddable: true,
  },
  {
    id: '8fBsAnrqqvI',
    source: "30 Millions d'Amis",
    format: 'podcast',
    title: {
      fr: 'PODCAST — Les requins sont nos amis !',
      en: 'PODCAST — Why Sharks Are Our Ocean Allies',
    },
    duration: { fr: 'Audio • 7 min', en: 'Audio • 7 min' },
    description: {
      fr: 'Un épisode accessible pour démonter les clichés tenaces et comprendre le rôle vital des requins.',
      en: 'An accessible audio episode dismantling persistent clichés and explaining sharks’ vital ecological role.',
    },
    thumbnailUrl: 'https://i.ytimg.com/vi/8fBsAnrqqvI/hqdefault.jpg',
    embeddable: true,
  },
];
