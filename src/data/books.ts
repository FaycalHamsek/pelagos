import type { Lang } from '../lib/i18n';

export type BookCategory = 'anatomie' | 'immersion' | 'photographie' | 'pelagiques';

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
  {
    key: 'pelagiques',
    label: { fr: 'Grands Pélagiques & Science Marine', en: 'Great Pelagics & Ocean Science' },
  },
];

export interface BookItem {
  catalogNumber: string;
  category: BookCategory;
  author: string;
  year: number;
  publisher: string;
  editorsPick?: boolean;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  url: string;
}

export const BOOKS: BookItem[] = [
  {
    catalogNumber: '01',
    category: 'anatomie',
    author: 'Tom Jackson',
    year: 2023,
    publisher: 'Glénat / DK',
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
    year: 2021,
    publisher: 'Little Urban',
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
    year: 2010,
    publisher: 'Larousse',
    editorsPick: true,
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
    year: 2015,
    publisher: 'Vagnon',
    editorsPick: true,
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
    year: 2023,
    publisher: 'Sciences & Avenir',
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
    year: 2020,
    publisher: 'Delachaux & Niestlé',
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
    year: 2016,
    publisher: 'TASCHEN',
    editorsPick: true,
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
    year: 2020,
    publisher: 'First Éditions',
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
    year: 2022,
    publisher: 'Leduc',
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
  {
    catalogNumber: '10',
    category: 'pelagiques',
    author: 'David Shiffman',
    year: 2022,
    publisher: 'Johns Hopkins University Press',
    editorsPick: true,
    title: {
      fr: 'Why Sharks Matter : science et conservation des squales',
      en: 'Why Sharks Matter: A Deep Dive with the World’s Most Misunderstood Predator',
    },
    summary: {
      fr: 'Le biologiste marin David Shiffman résume vingt ans de recherche sur la biologie, les menaces et les vraies solutions de protection des requins.',
      en: 'Marine conservation biologist David Shiffman distills two decades of shark science, policy, and myth-busting into an essential modern field read.',
    },
    url: 'https://www.press.jhu.edu/books/title/12316/why-sharks-matter',
  },
  {
    catalogNumber: '11',
    category: 'pelagiques',
    author: 'Carl Safina',
    year: 1998,
    publisher: 'Holt Paperbacks',
    editorsPick: true,
    title: {
      fr: 'Song for the Blue Ocean : l’épopée du thon rouge et du grand large',
      en: 'Song for the Blue Ocean: Encounters Along the World’s Coasts and Beneath the Seas',
    },
    summary: {
      fr: 'Un grand reportage scientifique et littéraire suivant la piste du thon rouge de l’Atlantique, des espadons et des écosystèmes pélagiques menacés.',
      en: 'A landmark work of marine journalism tracing Atlantic bluefin tuna, billfish, and the fragile pulse of pelagic ocean ecosystems.',
    },
    url: 'https://us.macmillan.com/books/9780805061222/songfortheblueocean',
  },
  {
    catalogNumber: '12',
    category: 'pelagiques',
    author: 'William McKeever',
    year: 2019,
    publisher: 'HarperOne',
    title: {
      fr: 'Emperors of the Deep : les gardiens des océans',
      en: 'Emperors of the Deep: Sharks — The Ocean’s Most Mysterious, Most Misunderstood, and Most Important Guardians',
    },
    summary: {
      fr: 'Une enquête mondiale reliant la survie du requin mako, du marteau et du requin-tigre à la santé climatique de la planète.',
      en: 'A global investigation connecting the survival of mako, hammerhead, and tiger sharks directly to the ocean’s carbon balance.',
    },
    url: 'https://www.harpercollins.com/products/emperors-of-the-deep-william-mckeever',
  },
  {
    catalogNumber: '13',
    category: 'pelagiques',
    author: 'Ernest Hemingway',
    year: 1952,
    publisher: 'Gallimard / Scribner',
    title: {
      fr: 'Le Vieil Homme et la Mer',
      en: 'The Old Man and the Sea',
    },
    summary: {
      fr: 'Le chef-d’œuvre intemporel du prix Nobel de littérature mettant en scène le face-à-face mythique entre un pêcheur cubain, un marlin géant et les requins du Gulf Stream.',
      en: 'The Nobel-winning maritime classic portraying an unforgettable duel in the Gulf Stream between an aging fisherman, a giant marlin, and pelagic sharks.',
    },
    url: 'https://www.gallimard.fr/catalogue/le-vieil-homme-et-la-mer/9782070360079',
  },
  {
    catalogNumber: '14',
    category: 'pelagiques',
    author: 'David A. Ebert, Marc Dando & Sarah Fowler',
    year: 2021,
    publisher: 'Princeton University Press',
    title: {
      fr: 'Sharks of the World : le guide complet de référence',
      en: 'Sharks of the World: A Complete Guide',
    },
    summary: {
      fr: 'L’encyclopédie taxonomique ultime répertoriant plus de 530 espèces de requins avec planches scientifiques, cartes de répartition et critères d’identification.',
      en: 'The definitive taxonomic handbook documenting over 530 shark species with scientific plates, distribution maps, and field identification keys.',
    },
    url: 'https://press.princeton.edu/books/hardcover/9780691205991/sharks-of-the-world',
  },
  {
    catalogNumber: '15',
    category: 'pelagiques',
    author: 'Helen Scales',
    year: 2021,
    publisher: 'Bloomsbury Sigma',
    title: {
      fr: 'The Brilliant Abyss : explorations des grands fonds',
      en: 'The Brilliant Abyss: True Tales of Exploring the Deep Sea, Discovering Hidden Life and Selling the Seabed',
    },
    summary: {
      fr: 'La biologiste marine Helen Scales éclaire la zone crépusculaire et les abysses où plongent requins du Groenland, espadons et raies mantas géantes.',
      en: 'Marine biologist Helen Scales illuminates the twilight and abyssal ocean zones frequented by Greenland sharks, swordfish, and giant manta rays.',
    },
    url: 'https://www.bloomsbury.com/uk/brilliant-abyss-9781472966865/',
  },
];
