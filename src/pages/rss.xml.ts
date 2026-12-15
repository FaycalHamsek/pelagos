import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { UI } from '../data/ui';
import { buildRssXml } from '../lib/feeds';
import { localizeRoute, type Lang } from '../lib/i18n';
import { withBase } from '../lib/paths';

export async function generateLangRss(lang: Lang): Promise<string> {
  const rawSiteUrl =
    import.meta.env.SITE_URL || process.env.SITE_URL || 'https://pelagos-journal.org';
  const siteUrl = rawSiteUrl.replace(/\/+$/, '');
  const t = UI[lang];
  const newsBase = localizeRoute('news', lang);

  const dispatches = (await getCollection('actualites', (e) => e.data.lang === lang)).sort((a, b) =>
    b.data.publishedAt.localeCompare(a.data.publishedAt)
  );

  return buildRssXml({
    title: `PELAGOS — ${t.scienceDispatches}`,
    description: t.scienceDispatchesSubtitle,
    siteUrl,
    feedPath: withBase(localizeRoute('rss', lang)),
    lang,
    items: dispatches.map((post) => ({
      title: post.data.title,
      link: `${siteUrl}${withBase(`${newsBase}/${post.data.slug}`)}`,
      description: `${post.data.summary} (${post.data.sourceName}, ${post.data.studyYear})`,
      pubDate: post.data.publishedAt,
      category: post.data.topicLabel,
    })),
  });
}

export const GET: APIRoute = async () => {
  const xml = await generateLangRss('fr');
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
