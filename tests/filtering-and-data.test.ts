import { describe, expect, it } from 'vitest';
import { actualiteInputSchema, normalizeText, slugify } from '../src/lib/article-schema';
import { filterActualites, filterAndSortSpecies, searchSiteIndex } from '../src/lib/filtering';
import { BOOKS, BOOK_CATEGORIES } from '../src/data/books';
import { getFooterColumns, getIucnMeta, getNavItems } from '../src/data/navigation';
import { UI } from '../src/data/ui';
import { VIDEOS } from '../src/data/videos';

describe('normalizeText and slugify', () => {
  it('strips French diacritics and builds clean URL slugs', () => {
    expect(normalizeText('Écologie & Requin-Zèbre')).toBe('ecologie & requin-zebre');
    expect(slugify("L'énigme du requin du Groenland : 400 ans !")).toBe(
      'l-enigme-du-requin-du-groenland-400-ans'
    );
  });

  it('validates bilingual actualite inputs with Zod', () => {
    const parsed = actualiteInputSchema.parse({
      title: 'Génome du requin du Groenland',
      lang: 'fr',
      publishedAt: '2026-12-10',
      summary: 'Une étude majeure décrypte sa longévité exceptionnelle.',
      sourceName: 'bioRxiv / Nature',
      sourceUrl: 'https://www.nature.com/articles/example',
      originalStudyTitle: 'The Greenland shark genome',
      studyYear: 2024,
      topic: 'genetique',
      topicLabel: 'Génétique',
      speciesSlugs: ['requin-du-groenland'],
      readingTimeMinutes: 4,
      body: 'Contenu vulgarisé complet.',
    });
    expect(parsed.pipelineSource).toBe('automated');
    expect(parsed.author).toBe('Rédaction PELAGOS');
  });
});

describe('filterAndSortSpecies', () => {
  const sample = [
    {
      slug: 'requin-baleine',
      title: 'Requin Baleine',
      scientificName: 'Rhincodon typus',
      family: 'Rhincodontidae',
      habitatCategory: 'pelagique' as const,
      iucnCode: 'EN' as const,
      maxLengthMeters: 18,
    },
    {
      slug: 'requin-marteau-halicorne',
      title: 'Requin Marteau Halicorne',
      scientificName: 'Sphyrna lewini',
      family: 'Sphyrnidae',
      habitatCategory: 'pelagique' as const,
      iucnCode: 'CR' as const,
      maxLengthMeters: 4.3,
    },
    {
      slug: 'requin-zebre',
      title: 'Requin-Zèbre',
      scientificName: 'Stegostoma tigrinum',
      family: 'Stegostomatidae',
      habitatCategory: 'benthique' as const,
      iucnCode: 'EN' as const,
      maxLengthMeters: 3.5,
    },
  ];

  it('filters by habitat, IUCN status, and accent-insensitive query', () => {
    expect(
      filterAndSortSpecies(sample, {
        habitat: 'pelagique',
        iucn: 'CR',
        query: '',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['requin-marteau-halicorne']);

    expect(
      filterAndSortSpecies(sample, {
        habitat: 'tous',
        iucn: 'tous',
        query: 'zebre',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['requin-zebre']);
  });

  it('matches hyphenated, spaced, and localized habitat/IUCN labels', () => {
    const richSample = [
      {
        slug: 'requin-zebre',
        title: 'Le Requin-Zèbre',
        scientificName: 'Stegostoma tigrinum',
        family: 'Stegostomatidae',
        habitatCategory: 'benthique' as const,
        habitatLabel: 'Benthique',
        iucnCode: 'EN' as const,
        iucnLabel: 'En danger',
        maxLengthMeters: 3.5,
      },
      {
        slug: 'goblin-shark',
        title: 'The Goblin Shark',
        scientificName: 'Mitsukurina owstoni',
        family: 'Mitsukurinidae',
        habitatCategory: 'profondes' as const,
        habitatLabel: 'Deep Sea',
        iucnCode: 'LC' as const,
        iucnLabel: 'Least Concern',
        maxLengthMeters: 3.8,
      },
      {
        slug: 'requin-pointes-noires',
        title: 'Le Requin à Pointes Noires',
        scientificName: 'Carcharhinus melanopterus',
        family: 'Carcharhinidae',
        habitatCategory: 'recifal' as const,
        habitatLabel: 'Récifal',
        iucnCode: 'VU' as const,
        iucnLabel: 'Vulnérable',
        maxLengthMeters: 1.8,
      },
    ];

    expect(
      filterAndSortSpecies(richSample, {
        habitat: 'tous',
        iucn: 'tous',
        query: 'requin zebre',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['requin-zebre']);

    expect(
      filterAndSortSpecies(richSample, {
        habitat: 'tous',
        iucn: 'tous',
        query: 'requin pointes noires',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['requin-pointes-noires']);

    expect(
      filterAndSortSpecies(richSample, {
        habitat: 'tous',
        iucn: 'tous',
        query: 'deep sea',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['goblin-shark']);
  });

  it('sorts by length descending and threat severity descending', () => {
    expect(
      filterAndSortSpecies(sample, {
        habitat: 'tous',
        iucn: 'tous',
        query: '',
        sort: 'length-desc',
      })[0].slug
    ).toBe('requin-baleine');

    expect(
      filterAndSortSpecies(sample, {
        habitat: 'tous',
        iucn: 'tous',
        query: '',
        sort: 'threat-desc',
      })[0].slug
    ).toBe('requin-marteau-halicorne');
  });

  it('filters cleanly by taxonomic branch (requins vs pelagiques)', () => {
    const mixed = [
      ...sample,
      {
        slug: 'espadon',
        title: "L'Espadon",
        scientificName: 'Xiphias gladius',
        family: 'Xiphiidae',
        speciesGroup: 'pelagiques' as const,
        habitatCategory: 'pelagique' as const,
        iucnCode: 'NT' as const,
        maxLengthMeters: 4.5,
      },
    ];

    expect(
      filterAndSortSpecies(mixed, {
        group: 'pelagiques',
        habitat: 'tous',
        iucn: 'tous',
        query: '',
        sort: 'name',
      }).map((s) => s.slug)
    ).toEqual(['espadon']);

    expect(
      filterAndSortSpecies(mixed, {
        group: 'requins',
        habitat: 'tous',
        iucn: 'tous',
        query: '',
        sort: 'name',
      }).map((s) => s.slug)
    ).toHaveLength(3);
  });
});

describe('filterActualites and searchSiteIndex', () => {
  it('matches accented FR and EN terms case- and accent-insensitively', () => {
    const items = [
      {
        slug: 'a',
        title: 'Écologie des récifs',
        summary: 'Analyse complète',
        topic: 'ecologie' as const,
        topicLabel: 'Écologie',
        sourceName: 'Nature',
      },
      {
        slug: 'b',
        title: 'Greenland Shark Genome',
        summary: 'Record longevity',
        topic: 'genetique' as const,
        topicLabel: 'Genetics',
        sourceName: 'Science',
      },
    ];
    expect(filterActualites(items, 'ecologie', 'recifs').map((i) => i.slug)).toEqual(['a']);
    expect(filterActualites(items, 'tous', 'genetics').map((i) => i.slug)).toEqual(['b']);

    const docs = [
      {
        type: 'espece' as const,
        typeLabel: 'Espèce',
        title: 'Le Requin Marteau Halicorne',
        subtitle: 'Sphyrna lewini',
        url: '/especes/requin-marteau-halicorne',
        keywords: 'pélagique sphyrnidae',
      },
      {
        type: 'actualite' as const,
        typeLabel: 'Actualité',
        title: 'L’Océan et son écologie pélagique',
        subtitle: 'Nature',
        url: '/actualites/ecologie',
        keywords: 'conservation',
      },
    ];
    expect(searchSiteIndex(docs, 'requin-marteau').map((d) => d.url)).toEqual([
      '/especes/requin-marteau-halicorne',
    ]);
    expect(searchSiteIndex(docs, "l'ocean ecologie").map((d) => d.url)).toEqual([
      '/actualites/ecologie',
    ]);
  });
});

describe('bilingual static data integrity', () => {
  it('has 8 unified nav items and 4 footer columns in both FR and EN', () => {
    expect(getNavItems('fr')).toHaveLength(8);
    expect(getNavItems('en')).toHaveLength(8);
    expect(getFooterColumns('fr')).toHaveLength(4);
    expect(getFooterColumns('en')).toHaveLength(4);
    expect(Object.keys(getIucnMeta('fr'))).toEqual(['CR', 'EN', 'VU', 'NT', 'LC']);
    expect(Object.keys(getIucnMeta('en'))).toEqual(['CR', 'EN', 'VU', 'NT', 'LC']);
  });

  it('has 12 curated videos, 15 numbered books across 4 categories, and full FR/EN UI parity', () => {
    expect(VIDEOS).toHaveLength(12);
    expect(
      VIDEOS.every(
        (v) =>
          typeof v.embeddable === 'boolean' &&
          v.id.length === 11 &&
          v.title.fr.length > 0 &&
          v.title.en.length > 0
      )
    ).toBe(true);

    expect(BOOK_CATEGORIES).toHaveLength(4);
    expect(BOOKS).toHaveLength(15);
    expect(BOOKS.map((b) => b.catalogNumber)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
    ]);
    expect(BOOKS.every((b) => b.summary.fr.length > 0 && b.summary.en.length > 0)).toBe(true);

    expect(Object.keys(UI.fr).sort()).toEqual(Object.keys(UI.en).sort());
  });
});
