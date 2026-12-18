import { describe, expect, it } from 'vitest';
import {
  buildArticleJsonLd,
  buildWebsiteJsonLd,
  resolveAbsoluteUrl,
} from '../src/lib/seo';
import { resolveDispatchMediaKey } from '../src/lib/dispatch-media';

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
});
