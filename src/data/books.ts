import type { Lang } from '../lib/i18n';

export type BookCategory = 'anatomie' | 'immersion' | 'photographie';

export interface BookCategoryMeta {
  key: BookCategory;
  label: Record<Lang, string>;
}

export const BOOK_CATEGORIES: BookCategoryMeta[] = [
  {
    key: 'anatomie',
    label: { fr: 'Anatomie & Prédateurs', en: 'Anatomy & Predators' },
  },
  {
    key: 'immersion',
    label: { fr: 'Immersion & Interaction', en: 'Immersion & Interaction' },
  },
  {
    key: 'photographie',
    label: { fr: 'Photographie & Engagement', en: 'Photography & Conservation' },
  },
];

export interface BookItem {
  catalogNumber: string;
  category: BookCategory;
  author: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  url: string;
}

export const BOOKS: BookItem[] = [
  {
    catalogNumber: '01',
    category: 'anatomie',
    author: 'Tom Jackson',
    title: {
      fr: 'Requins et prédateurs des profondeurs',
      en: 'Sharks & Predators of the Deep',
    },
    summary: {
      fr: "Une immersion technique dans l'arsenal biologique des prédateurs les plus redoutables de l'océan.",
      en: 'A technical deep dive into the biological engineering of the ocean’s most accomplished predators.',
    },
    url: 'https://www.fnac.com/a18294014/Tom-Jackson-Requins-et-autres-predateurs-des-profondeurs',
  },
  {
    catalogNumber: '02',
    category: 'anatomie',
    author: 'Collectif — Little Urban',
    title: {
      fr: 'Le livre extraordinaire des requins',
      en: 'The Extraordinary Book of Sharks',
    },
    summary: {
      fr: 'Un format géant pour admirer les détails anatomiques des squales comme vous ne les avez jamais vus.',
      en: 'An oversized illustrated volume revealing the fine anatomical details of sharks at monumental scale.',
    },
    url: 'https://www.little-urban.fr/produit/le-livre-extraordinaire-des-requins/',
  },
  {
    catalogNumber: '03',
    category: 'anatomie',
    author: 'Alessandro de Maddalena',
    title: {
      fr: 'Requins : Les Parfaits Chasseurs',
      en: 'Sharks: The Perfect Hunters',
    },
    summary: {
      fr: "Une analyse comportementale poussée par l'un des plus grands experts mondiaux du grand requin blanc.",
      en: 'An in-depth behavioral study written by one of the world’s leading great white shark researchers.',
    },
    url: 'https://www.fnac.com/a2827813/Alessandro-de-Maddalena-Requins-Les-Parfaits-Chasseurs',
  },
  {
    catalogNumber: '04',
    category: 'immersion',
    author: 'Erich Ritter',
    title: {
      fr: "Requins : Guide de l'interaction",
      en: 'Sharks: A Field Guide to Interaction',
    },
    summary: {
      fr: 'Le manuel de référence pour comprendre le langage corporel des requins et interagir avec eux en toute sécurité.',
      en: 'The definitive manual for reading shark body language and sharing the water safely and respectfully.',
    },
    url: 'https://www.scubazar.fr/autour-du-plongeur/librairie/biologie-marine/requins-guide-de-l-interaction.html',
  },
  {
    catalogNumber: '05',
    category: 'immersion',
    author: 'Collectif',
    title: {
      fr: "Abysses : L'ultime frontière",
      en: 'Abyss: The Final Frontier',
    },
    summary: {
      fr: 'Une plongée éclairante dans les grands fonds, là où la lumière ne pénètre jamais et où la vie défie nos intuitions.',
      en: 'An illuminating expedition into the deep ocean, where sunlight disappears and evolution rewrites every rule.',
    },
    url: 'https://www.sciencesetavenir.fr/decouvrir/livres/livre-abysses-l-ultime-frontiere-une-plongee-eclairante-dans-les-grands-fonds-marins_173968',
  },
  {
    catalogNumber: '06',
    category: 'immersion',
    author: 'Ouvrage Collectif',
    title: {
      fr: "Océans : L'Écosystème",
      en: 'Oceans: The Living Ecosystem',
    },
    summary: {
      fr: 'Une vision globale sur les interactions biologiques complexes qui régissent nos océans.',
      en: 'A wide-angle look at the intricate biological webs sustaining marine ecosystems across the globe.',
    },
    url: 'https://www.librairie-permaculturelle.fr/ecosystemes-ecologie/2543-livre-oceans-ouvrage-collectif.html',
  },
  {
    catalogNumber: '07',
    category: 'photographie',
    author: 'Michael Muller',
    title: {
      fr: 'Requins : Rencontre avec le prédateur',
      en: 'Sharks: Face-to-Face with the Ocean’s Endangered Predator',
    },
    summary: {
      fr: 'Le photographe Michael Muller repousse les limites de la photographie sous-marine avec des clichés studio en plein océan.',
      en: 'Photographer Michael Muller pushes underwater portraiture to its limits with studio lighting in open water.',
    },
    url: 'https://www.taschen.com/fr/books/photography/03162/michael-muller-requins-rencontre-avec-le-predateur-menace-des-oceans/',
  },
  {
    catalogNumber: '08',
    category: 'photographie',
    author: 'P. Cousteau & K. Mandoske',
    title: {
      fr: 'Sauvons Nos Océans',
      en: 'Saving Our Oceans',
    },
    summary: {
      fr: "Un plaidoyer nécessaire et des solutions concrètes pour préserver l'avenir du monde marin.",
      en: 'An urgent plea backed by concrete conservation strategies to protect the future of marine life.',
    },
    url: 'https://www.amazon.fr/Sauvons-Nos-Oc%C3%A9ans-Cousteau-Mandoske/dp/2809828946',
  },
  {
    catalogNumber: '09',
    category: 'photographie',
    author: 'Leduc Éditions',
    title: {
      fr: 'Océans : Face à Face',
      en: 'Oceans: Face to Face',
    },
    summary: {
      fr: 'Un recueil de rencontres intimes avec la faune marine, capturées par les meilleurs photographes contemporains.',
      en: 'A curated anthology of intimate encounters with marine wildlife by leading contemporary photographers.',
    },
    url: 'https://www.editionsleduc.com/produit/2639/9791028522728/oceans-face-a-face',
  },
];
