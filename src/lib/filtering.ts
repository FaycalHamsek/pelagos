import { normalizeSearchText, tokenizeSearch } from './text';
import type { ActualiteTopic, HabitatCategory, IucnCode, SpeciesGroup } from './article-schema';

export interface SpeciesFilterItem {
  slug: string;
  title: string;
  scientificName: string;
  family: string;
  speciesGroup?: SpeciesGroup;
  habitatCategory: HabitatCategory;
  habitatLabel?: string;
  iucnCode: IucnCode;
  iucnLabel?: string;
  maxLengthMeters: number;
}

export type SpeciesSortOption = 'name' | 'length-desc' | 'length-asc' | 'threat-desc';

export interface SpeciesFilterState {
  group?: SpeciesGroup | 'tous';
  habitat: HabitatCategory | 'tous';
  iucn: IucnCode | 'tous';
  query: string;
  sort: SpeciesSortOption;
}

export const IUCN_SEVERITY: Record<IucnCode, number> = {
  CR: 5,
  EN: 4,
  VU: 3,
  NT: 2,
  LC: 1,
};

export function filterAndSortSpecies<T extends SpeciesFilterItem>(
  items: readonly T[],
  state: SpeciesFilterState
): T[] {
  const tokens = tokenizeSearch(state.query);

  const filtered = items.filter((item) => {
    const itemGroup = item.speciesGroup ?? 'requins';
    if (state.group && state.group !== 'tous' && itemGroup !== state.group) {
      return false;
    }
    if (state.habitat !== 'tous' && item.habitatCategory !== state.habitat) {
      return false;
    }
    if (state.iucn !== 'tous' && item.iucnCode !== state.iucn) {
      return false;
    }
    if (tokens.length > 0) {
      const haystack = normalizeSearchText(
        `${item.title} ${item.scientificName} ${item.family} ${item.habitatCategory} ${item.habitatLabel ?? ''} ${item.iucnCode} ${item.iucnLabel ?? ''}`
      );
      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (state.sort) {
      case 'length-desc':
        return b.maxLengthMeters - a.maxLengthMeters || a.title.localeCompare(b.title);
      case 'length-asc':
        return a.maxLengthMeters - b.maxLengthMeters || a.title.localeCompare(b.title);
      case 'threat-desc':
        return (
          IUCN_SEVERITY[b.iucnCode] - IUCN_SEVERITY[a.iucnCode] ||
          a.title.localeCompare(b.title)
        );
      case 'name':
      default:
        return a.title.localeCompare(b.title);
    }
  });
}

export interface ActualiteFilterItem {
  slug: string;
  title: string;
  summary: string;
  topic: ActualiteTopic;
  topicLabel?: string;
  sourceName: string;
}

export function filterActualites<T extends ActualiteFilterItem>(
  items: readonly T[],
  topic: ActualiteTopic | 'tous',
  query: string
): T[] {
  const tokens = tokenizeSearch(query);
  return items.filter((item) => {
    if (topic !== 'tous' && item.topic !== topic) {
      return false;
    }
    if (tokens.length > 0) {
      const haystack = normalizeSearchText(
        `${item.title} ${item.summary} ${item.sourceName} ${item.topic} ${item.topicLabel ?? ''}`
      );
      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }
    return true;
  });
}

export type SearchDocumentType = 'espece' | 'actualite' | 'dossier' | 'video' | 'livre';

export interface SearchDocument {
  type: SearchDocumentType;
  typeLabel: string;
  title: string;
  subtitle: string;
  url: string;
  keywords: string;
}

export function searchSiteIndex(docs: readonly SearchDocument[], query: string): SearchDocument[] {
  const tokens = tokenizeSearch(query);
  if (tokens.length === 0) return [];

  return docs
    .filter((doc) => {
      const haystack = normalizeSearchText(
        `${doc.title} ${doc.subtitle} ${doc.typeLabel} ${doc.keywords}`
      );
      return tokens.every((token) => haystack.includes(token));
    })
    .slice(0, 12);
}
