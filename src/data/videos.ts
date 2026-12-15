import type { Lang } from '../lib/i18n';

export type VideoFormat = 'documentaire' | 'reportage' | 'podcast';

export interface VideoItem {
  id: string;
  source: string;
  format: VideoFormat;
  title: Record<Lang, string>;
  duration: Record<Lang, string>;
  description: Record<Lang, string>;
  thumbnailUrl: string;
  embeddable: boolean;
}

export const VIDEOS: VideoItem[] = [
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
