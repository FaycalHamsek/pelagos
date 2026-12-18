import { describe, expect, it } from 'vitest';
import { buildRssXml, buildSitemapXml, escapeXml } from '../src/lib/feeds';

describe('escapeXml', () => {
  it('escapes XML special characters and strips invalid XML 1.0 control chars', () => {
    expect(escapeXml('Requins & Raies <"2026"> \'Océan\'\u0000\u0007\u001F')).toBe(
      'Requins &amp; Raies &lt;&quot;2026&quot;&gt; &apos;Océan&apos;'
    );
  });

  it('rejects non-http(s) URLs in buildRssXml and buildSitemapXml', () => {
    expect(() =>
      buildRssXml({
        title: 'PELAGOS',
        description: 'Test',
        siteUrl: 'javascript:alert(1)',
        feedPath: '/rss.xml',
        lang: 'fr',
        items: [],
      })
    ).toThrow(/http/i);

    expect(() => buildSitemapXml('ftp://pelagos.example', ['/'])).toThrow(/http/i);
  });
});

describe('buildRssXml', () => {
  it('generates valid RSS 2.0 XML with escaped items and language tag', () => {
    const xml = buildRssXml({
      title: 'PELAGOS — Chroniques Scientifiques',
      description: 'Science & océans',
      siteUrl: 'https://pelagos.example',
      feedPath: '/rss.xml',
      lang: 'fr',
      items: [
        {
          title: 'ADN & Longévité <400 ans>',
          link: 'https://pelagos.example/actualites/genome',
          description: 'Analyse complète.',
          pubDate: '2026-12-08',
          category: 'Génétique',
        },
      ],
    });

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<?xml-stylesheet type="text/xsl" href="/rss-style.xsl"?>');
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<language>fr</language>');
    expect(xml).toContain('<title>ADN &amp; Longévité &lt;400 ans&gt;</title>');
    expect(xml).toContain('<link>https://pelagos.example/actualites/genome</link>');
    expect(xml).toContain('<category>Génétique</category>');
  });
});

describe('buildSitemapXml', () => {
  it('generates valid urlset XML with deduplicated URLs', () => {
    const xml = buildSitemapXml('https://pelagos.example', [
      '/',
      '/en/',
      '/especes',
      '/especes',
    ]);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain('<loc>https://pelagos.example/</loc>');
    expect(xml).toContain('<loc>https://pelagos.example/en/</loc>');
    expect(xml.match(/<loc>https:\/\/pelagos\.example\/especes<\/loc>/g)).toHaveLength(1);
  });
});
