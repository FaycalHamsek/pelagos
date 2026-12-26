import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildArticleJsonLd,
  buildWebsiteJsonLd,
  resolveAbsoluteUrl,
} from '../src/lib/seo';
import {
  ALL_DISPATCH_MEDIA_KEYS,
  assignDispatchMediaKeys,
  resolveDispatchMediaKey,
  sortDispatchesDeterministically,
} from '../src/lib/dispatch-media';
import { buildSpeciesScientificReferences } from '../src/lib/species-references';
import type { ActualiteTopic } from '../src/lib/article-schema';

describe('SEO helpers', () => {
  it('resolves relative paths and leaves absolute http(s) URLs untouched', () => {
    expect(resolveAbsoluteUrl('/actualites', 'https://pelagos-mag.vercel.app/')).toBe(
      'https://pelagos-mag.vercel.app/actualites'
    );
    expect(resolveAbsoluteUrl('/_astro/hero.webp', 'https://pelagos-mag.vercel.app')).toBe(
      'https://pelagos-mag.vercel.app/_astro/hero.webp'
    );
    expect(
      resolveAbsoluteUrl('https://cdn.example.org/img.jpg', 'https://pelagos-mag.vercel.app')
    ).toBe('https://cdn.example.org/img.jpg');
  });

  it('builds valid WebSite and Article JSON-LD payloads with absolute URLs', () => {
    const siteLd = buildWebsiteJsonLd({
      siteUrl: 'https://pelagos-mag.vercel.app',
      lang: 'fr',
      description: 'Revue scientifique sur les requins',
    });
    expect(siteLd['@type']).toBe('WebSite');
    expect(siteLd.url).toBe('https://pelagos-mag.vercel.app/');
    expect(siteLd.inLanguage).toBe('fr');

    const articleLd = buildArticleJsonLd({
      title: 'Génome du requin du Groenland',
      description: 'Analyse complète de la longévité.',
      canonicalUrl: 'https://pelagos-mag.vercel.app/actualites/genome',
      imageUrl: 'https://pelagos-mag.vercel.app/_astro/hero.webp',
      lang: 'fr',
      author: 'Rédaction PELAGOS',
      publishedDate: '2026-12-08',
    });
    expect(articleLd['@type']).toBe('Article');
    expect(articleLd.headline).toBe('Génome du requin du Groenland');
    expect(articleLd.image).toBe('https://pelagos-mag.vercel.app/_astro/hero.webp');
    expect(articleLd.datePublished).toBe('2026-12-08');
  });
});

describe('dispatch cover visual resolver', () => {
  it('prefers matched species artwork (FR or EN slug) before topic fallback', () => {
    expect(resolveDispatchMediaKey(['grand-requin-blanc'], 'conservation')).toBe('great-white');
    expect(resolveDispatchMediaKey(['whale-shark'], 'biologie')).toBe('whale-shark');
    expect(resolveDispatchMediaKey(['requin-tigre'], 'ecologie')).toBe('tiger-shark');
    expect(resolveDispatchMediaKey(['greenland-shark'], 'genetique')).toBe('greenland-shark');
  });

  it('falls back to a cohesive thematic visual when no specific species is tagged', () => {
    expect(resolveDispatchMediaKey([], 'conservation')).toBe('conservation');
    expect(resolveDispatchMediaKey([], 'genetique')).toBe('biology-gills');
    expect(resolveDispatchMediaKey([], 'ecologie')).toBe('reef');
    expect(resolveDispatchMediaKey([], 'comportement')).toBe('myths');
    expect(resolveDispatchMediaKey([], 'biologie')).toBe('biology');
  });

  it('exposes a rich expanded photo library (40+ distinct keys)', () => {
    expect(ALL_DISPATCH_MEDIA_KEYS.length).toBeGreaterThanOrEqual(40);
  });

  it('matches biologically specific visuals from study context when speciesSlugs is empty', () => {
    expect(
      resolveDispatchMediaKey([], 'conservation', {
        contextText: 'Functional Characterization of the U6-1 Promoter from Elephant Shark (Callorhinchus milii)',
      })
    ).toBe('elephant-shark');

    expect(
      resolveDispatchMediaKey([], 'conservation', {
        contextText: 'The age of aquariums: managing elasmobranch behaviour in a mixed-species habitat',
      })
    ).toBe('aquarium-sandbar');

    expect(
      resolveDispatchMediaKey([], 'conservation', {
        contextText: 'Tube-Entry Behaviour and Extinction in the Epaulette Shark (Hemiscyllium ocellatum)',
      })
    ).toBe('bamboo-shark');

    expect(
      resolveDispatchMediaKey([], 'genetique', {
        contextText: 'Diet and stable isotopes in Mediterranean smooth-hound sharks (Mustelus)',
      })
    ).toBe('smooth-hound');

    expect(
      resolveDispatchMediaKey([], 'conservation', {
        contextText: 'Effects of shark removal on spatial partitioning among large mesopredators on coral reefs',
      })
    ).toBe('grey-reef-shark');
  });

  it('varies cover visuals deterministically across untagged dispatches in the same topic', () => {
    const seeds = ['study-a', 'study-b', 'study-c', 'study-d', 'study-e', 'study-f', 'study-g', 'study-h'];
    const keys = seeds.map((seed) => resolveDispatchMediaKey([], 'conservation', { seed }));
    expect(new Set(keys).size).toBeGreaterThanOrEqual(4);
    // Deterministic across repeated calls
    expect(resolveDispatchMediaKey([], 'conservation', { seed: 'study-a' })).toBe(keys[0]);
  });

  it('assigns non-repeating visuals across a feed and guarantees zero consecutive duplicates', () => {
    const feed = Array.from({ length: 12 }, (_, idx) => ({
      id: `item-${idx}`,
      speciesSlugs: [] as string[],
      topic: 'conservation' as ActualiteTopic,
      seed: `2026-12-${String(26 - idx).padStart(2, '0')}-conservation-study`,
      contextText: 'General marine elasmobranch fisheries assessment',
    }));

    const assigned = assignDispatchMediaKeys(feed);
    const values = feed.map((item) => assigned.get(item.id)!);

    expect(new Set(values).size).toBe(12);
    for (let i = 1; i < values.length; i++) {
      expect(values[i]).not.toBe(values[i - 1]);
    }
  });

  it('assigns diverse, non-repeating visuals to all real actualites on disk with FR/EN parity', () => {
    const parseFrontmatter = (dir: string) => {
      return readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((file) => {
          const raw = readFileSync(join(dir, file), 'utf8');
          const get = (key: string) => {
            const match = raw.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?`, 'm'));
            return match ? match[1].trim() : '';
          };
          const speciesMatch = raw.match(/^speciesSlugs:\s*\[([^\]]*)\]/m);
          const speciesSlugs = speciesMatch
            ? speciesMatch[1]
                .split(',')
                .map((s) => s.trim().replace(/^["']|["']$/g, ''))
                .filter(Boolean)
            : [];
          return {
            id: get('slug'),
            publishedAt: get('publishedAt'),
            translationKey: get('translationKey') || get('slug'),
            speciesSlugs,
            topic: (get('topic') || 'biologie') as ActualiteTopic,
            seed: get('translationKey') || get('slug'),
            contextText: get('originalStudyTitle'),
          };
        });
    };

    const frDir = join(process.cwd(), 'src/content/actualites/fr');
    const enDir = join(process.cwd(), 'src/content/actualites/en');
    const frSorted = sortDispatchesDeterministically(parseFrontmatter(frDir));
    const enSorted = sortDispatchesDeterministically(parseFrontmatter(enDir));

    const frMap = assignDispatchMediaKeys(frSorted);
    const enMap = assignDispatchMediaKeys(enSorted);

    const frKeys = frSorted.map((item) => frMap.get(item.id)!);
    // Every single current dispatch gets a unique visual (zero duplicates across the feed)
    expect(new Set(frKeys).size).toBe(frSorted.length);
    for (let i = 1; i < frKeys.length; i++) {
      expect(frKeys[i]).not.toBe(frKeys[i - 1]);
    }

    // FR and EN translations sharing a translationKey always get the exact same cover image
    for (const frItem of frSorted) {
      const enMatch = enSorted.find((e) => e.translationKey === frItem.translationKey);
      if (enMatch) {
        expect(enMap.get(enMatch.id)).toBe(frMap.get(frItem.id));
      }
    }
  });
});

describe('species primary scientific references builder', () => {
  it('generates valid IUCN Red List, FishBase, and WoRMS URLs from binomial names', () => {
    const refs = buildSpeciesScientificReferences('Carcharhinus longimanus');
    expect(refs).toHaveLength(3);
    expect(refs.map((r) => r.id)).toEqual(['iucn', 'fishbase', 'worms']);
    expect(refs[0].url).toBe(
      'https://www.iucnredlist.org/search?query=Carcharhinus%20longimanus&searchType=species'
    );
    expect(refs[1].url).toBe('https://www.fishbase.se/summary/Carcharhinus-longimanus.html');
    expect(refs[2].url).toBe(
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Carcharhinus%20longimanus'
    );
  });
});
