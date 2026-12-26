import type { ActualiteTopic, HabitatCategory, IucnCode } from '../lib/article-schema';
import { localizeRoute, type Lang } from '../lib/i18n';

export interface NavItem {
  key: string;
  label: string;
  href: string;
}

export function getNavItems(lang: Lang): NavItem[] {
  if (lang === 'en') {
    return [
      { key: 'species', label: 'Species', href: localizeRoute('species', 'en') },
      { key: 'atlas', label: 'Atlas', href: localizeRoute('atlas', 'en') },
      { key: 'news', label: 'Dispatches', href: localizeRoute('news', 'en') },
      { key: 'biology', label: 'Biology', href: localizeRoute('biology', 'en') },
      { key: 'conservation', label: 'Conservation', href: localizeRoute('conservation', 'en') },
      { key: 'myths', label: 'Myths', href: localizeRoute('myths', 'en') },
      { key: 'podcast', label: 'Podcast', href: localizeRoute('podcast', 'en') },
      { key: 'readingClub', label: 'Library', href: localizeRoute('readingClub', 'en') },
    ];
  }

  return [
    { key: 'species', label: 'Espèces', href: localizeRoute('species', 'fr') },
    { key: 'atlas', label: 'Atlas', href: localizeRoute('atlas', 'fr') },
    { key: 'news', label: 'Actualités', href: localizeRoute('news', 'fr') },
    { key: 'biology', label: 'Biologie', href: localizeRoute('biology', 'fr') },
    { key: 'conservation', label: 'Conservation', href: localizeRoute('conservation', 'fr') },
    { key: 'myths', label: 'Mythes', href: localizeRoute('myths', 'fr') },
    { key: 'podcast', label: 'Podcast', href: localizeRoute('podcast', 'fr') },
    { key: 'readingClub', label: 'Club de Lecture', href: localizeRoute('readingClub', 'fr') },
  ];
}

export interface FooterColumn {
  heading: string;
  links?: Array<{ label: string; href: string; external?: boolean }>;
  description?: string;
}

export function getFooterColumns(lang: Lang): FooterColumn[] {
  if (lang === 'en') {
    return [
      {
        heading: 'PELAGOS',
        description:
          'The bilingual editorial journal dedicated to marine science, sharks, and great pelagic ocean giants.',
      },
      {
        heading: 'Explore',
        links: [
          { label: 'The Species Index (24)', href: localizeRoute('species', 'en') },
          { label: '1v1 Species Duel', href: `${localizeRoute('species', 'en')}#duel` },
          { label: 'Ocean Atlas & Depths', href: localizeRoute('atlas', 'en') },
          { label: 'Ocean Records & IUCN', href: `${localizeRoute('atlas', 'en')}#records` },
          { label: 'Science Dispatches', href: localizeRoute('news', 'en') },
          { label: 'RSS Feed', href: localizeRoute('rssPage', 'en') },
          { label: 'About & Methodology', href: localizeRoute('about', 'en') },
        ],
      },
      {
        heading: 'Dossiers & Library',
        links: [
          { label: 'Biology & Anatomy', href: localizeRoute('biology', 'en') },
          { label: 'Great Pelagics & Speed', href: localizeRoute('pelagics', 'en') },
          { label: 'Conservation & Stakes', href: localizeRoute('conservation', 'en') },
          { label: 'Myths & Realities', href: localizeRoute('myths', 'en') },
          { label: 'Marine Glossary', href: localizeRoute('glossary', 'en') },
          { label: 'PELAGOS Library', href: localizeRoute('readingClub', 'en') },
        ],
      },
      {
        heading: 'Resources',
        links: [
          {
            label: 'IUCN Red List',
            href: 'https://uicn.fr/liste-rouge-requins-raies-chimeres/',
            external: true,
          },
          {
            label: 'Support APECS',
            href: 'https://asso-apecs.org/nous-soutenir/faire-un-don/',
            external: true,
          },
          {
            label: 'Stop Finning (Ailerons)',
            href: 'https://www.asso-ailerons.fr/agir-a-son-echelle/les-initiatives/petition-stop-finning/',
            external: true,
          },
        ],
      },
    ];
  }

  return [
    {
      heading: 'PELAGOS',
      description:
        'La revue éditoriale bilingue dédiée à la science marine, aux requins et aux grands pélagiques du grand large.',
    },
    {
      heading: 'Explorer',
      links: [
        { label: "L'Index des Espèces (24)", href: localizeRoute('species', 'fr') },
        { label: "Duel d'Espèces (1v1)", href: `${localizeRoute('species', 'fr')}#duel` },
        { label: 'Atlas & Profondeurs', href: localizeRoute('atlas', 'fr') },
        { label: 'Records & Pouls UICN', href: `${localizeRoute('atlas', 'fr')}#records` },
        { label: 'Chroniques Scientifiques', href: localizeRoute('news', 'fr') },
        { label: 'Flux RSS', href: localizeRoute('rssPage', 'fr') },
        { label: 'À propos & Sources', href: localizeRoute('about', 'fr') },
      ],
    },
    {
      heading: 'Dossiers & Lectures',
      links: [
        { label: 'Biologie & Anatomie', href: localizeRoute('biology', 'fr') },
        { label: 'Grands Pélagiques', href: localizeRoute('pelagics', 'fr') },
        { label: 'Conservation & Enjeux', href: localizeRoute('conservation', 'fr') },
        { label: 'Mythes & Réalités', href: localizeRoute('myths', 'fr') },
        { label: 'Glossaire Marin', href: localizeRoute('glossary', 'fr') },
        { label: 'Club de Lecture', href: localizeRoute('readingClub', 'fr') },
      ],
    },
    {
      heading: 'Ressources',
      links: [
        {
          label: 'La Liste Rouge (UICN)',
          href: 'https://uicn.fr/liste-rouge-requins-raies-chimeres/',
          external: true,
        },
        {
          label: 'Soutenir APECS',
          href: 'https://asso-apecs.org/nous-soutenir/faire-un-don/',
          external: true,
        },
        {
          label: 'Pétition Stop Finning',
          href: 'https://www.asso-ailerons.fr/agir-a-son-echelle/les-initiatives/petition-stop-finning/',
          external: true,
        },
      ],
    },
  ];
}

export interface IucnMetaItem {
  code: IucnCode;
  label: string;
  urgent: boolean;
}

export function getIucnMeta(lang: Lang): Record<IucnCode, IucnMetaItem> {
  if (lang === 'en') {
    return {
      CR: { code: 'CR', label: 'Critically Endangered', urgent: true },
      EN: { code: 'EN', label: 'Endangered', urgent: true },
      VU: { code: 'VU', label: 'Vulnerable', urgent: false },
      NT: { code: 'NT', label: 'Near Threatened', urgent: false },
      LC: { code: 'LC', label: 'Least Concern', urgent: false },
    };
  }

  return {
    CR: { code: 'CR', label: 'En danger critique', urgent: true },
    EN: { code: 'EN', label: 'En danger', urgent: true },
    VU: { code: 'VU', label: 'Vulnérable', urgent: false },
    NT: { code: 'NT', label: 'Quasi menacé', urgent: false },
    LC: { code: 'LC', label: 'Préoccupation mineure', urgent: false },
  };
}

export function getHabitatFilters(
  lang: Lang
): Array<{ value: HabitatCategory | 'tous'; label: string }> {
  if (lang === 'en') {
    return [
      { value: 'tous', label: 'All' },
      { value: 'pelagique', label: 'Pelagic' },
      { value: 'recifal', label: 'Reef' },
      { value: 'benthique', label: 'Benthic' },
      { value: 'profondes', label: 'Deep Sea' },
    ];
  }

  return [
    { value: 'tous', label: 'Tous' },
    { value: 'pelagique', label: 'Pélagiques' },
    { value: 'recifal', label: 'Récifaux' },
    { value: 'benthique', label: 'Benthiques' },
    { value: 'profondes', label: 'Eaux profondes' },
  ];
}

export function getActualiteTopics(
  lang: Lang
): Array<{ value: ActualiteTopic | 'tous'; label: string }> {
  if (lang === 'en') {
    return [
      { value: 'tous', label: 'All' },
      { value: 'genetique', label: 'Genetics' },
      { value: 'ecologie', label: 'Ecology' },
      { value: 'conservation', label: 'Conservation' },
      { value: 'biologie', label: 'Biology' },
      { value: 'comportement', label: 'Behavior' },
    ];
  }

  return [
    { value: 'tous', label: 'Tous' },
    { value: 'genetique', label: 'Génétique' },
    { value: 'ecologie', label: 'Écologie' },
    { value: 'conservation', label: 'Conservation' },
    { value: 'biologie', label: 'Biologie' },
    { value: 'comportement', label: 'Comportement' },
  ];
}
