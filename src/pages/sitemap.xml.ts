import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildSitemapXml } from '../lib/feeds';
import { localizeRoute, ROUTE_PAIRS, type Lang } from '../lib/i18n';
import { withBase } from '../lib/paths';

export const GET: APIRoute = async () => {
  const rawSiteUrl =
    import.meta.env.SITE_URL || process.env.SITE_URL || 'https://pelagos-journal.org';
  const siteUrl = rawSiteUrl.replace(/\/+$/, '');
  const [species, dispatches] = await Promise.all([
    getCollection('especes'),
    getCollection('actualites'),
  ]);

  const paths: string[] = [];

  for (const [key, pair] of Object.entries(ROUTE_PAIRS)) {
    if (key === 'searchIndex' || key === 'rss') continue;
    paths.push(withBase(pair.fr), withBase(pair.en));
  }

  for (const s of species) {
    const lang: Lang = s.data.lang;
    paths.push(withBase(`${localizeRoute('species', lang)}/${s.data.slug}`));
  }

  for (const a of dispatches) {
    const lang: Lang = a.data.lang;
    paths.push(withBase(`${localizeRoute('news', lang)}/${a.data.slug}`));
  }

  const xml = buildSitemapXml(siteUrl, paths);
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
