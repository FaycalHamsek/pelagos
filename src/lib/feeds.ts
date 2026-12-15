import type { Lang } from './i18n';

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface RssFeedItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  category?: string;
}

export interface RssFeedConfig {
  title: string;
  description: string;
  siteUrl: string;
  feedPath: string;
  lang: Lang;
  items: RssFeedItem[];
}

function toRfc822(dateStr: string): string {
  const parsed = new Date(`${dateStr}T08:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export function buildRssXml(config: RssFeedConfig): string {
  const base = config.siteUrl.replace(/\/+$/, '');
  const selfUrl = `${base}${config.feedPath.startsWith('/') ? config.feedPath : `/${config.feedPath}`}`;

  const itemXml = config.items
    .map((item) => {
      const cat = item.category ? `\n      <category>${escapeXml(item.category)}</category>` : '';
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${toRfc822(item.pubDate)}</pubDate>${cat}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(config.title)}</title>
    <link>${escapeXml(base)}</link>
    <description>${escapeXml(config.description)}</description>
    <language>${config.lang}</language>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>
`;
}

export function buildSitemapXml(siteUrl: string, paths: string[]): string {
  const base = siteUrl.replace(/\/+$/, '');
  const uniquePaths = Array.from(new Set(paths));

  const urls = uniquePaths
    .map((path) => {
      const normalized = path.startsWith('/') ? path : `/${path}`;
      return `  <url>\n    <loc>${escapeXml(`${base}${normalized}`)}</loc>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
