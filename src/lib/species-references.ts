import type { Lang } from './i18n';

export interface SpeciesScientificReference {
  id: 'iucn' | 'fishbase' | 'worms';
  label: string;
  description: Record<Lang, string>;
  url: string;
}

/**
 * Builds authoritative primary scientific database links (IUCN Red List,
 * FishBase, and WoRMS) from a species' binomial scientific name.
 */
export function buildSpeciesScientificReferences(
  scientificName: string
): SpeciesScientificReference[] {
  const clean = scientificName.trim().replace(/\s+/g, ' ');
  const binomialParts = clean.split(' ').slice(0, 2);
  const binomial = binomialParts.join(' ');
  const fishBaseSlug = binomialParts
    .map((part, idx) =>
      idx === 0
        ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
        : part.toLowerCase()
    )
    .join('-');
  const encodedQuery = encodeURIComponent(binomial);

  return [
    {
      id: 'iucn',
      label: 'IUCN Red List',
      description: {
        fr: 'Évaluation officielle de conservation',
        en: 'Official conservation assessment',
      },
      url: `https://www.iucnredlist.org/search?query=${encodedQuery}&searchType=species`,
    },
    {
      id: 'fishbase',
      label: 'FishBase',
      description: {
        fr: 'Données biologiques et répartition',
        en: 'Biological traits and distribution',
      },
      url: `https://www.fishbase.se/summary/${encodeURIComponent(fishBaseSlug)}.html`,
    },
    {
      id: 'worms',
      label: 'WoRMS',
      description: {
        fr: 'Registre mondial taxonomie marine',
        en: 'World Register of Marine Species',
      },
      url: `https://www.marinespecies.org/aphia.php?p=taxlist&tName=${encodedQuery}`,
    },
  ];
}
