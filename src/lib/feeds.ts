import type { Lang } from './i18n';

const HTTP_URL_RE = /^https?:\/\//i;

function assertHttpUrl(url: string, label: string): string {
  const trimmed = url.trim();
  if (!HTTP_URL_RE.test(trimmed)) {
    throw new Error(`Invalid ${label}: expected http:// or https:// URL, got "${url}"`);
  }
  return trimmed;
}

export function escapeXml(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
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
  stylesheetPath?: string;
  items: RssFeedItem[];
}

function toRfc822(dateStr: string): string {
  const parsed = new Date(`${dateStr}T08:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export function buildRssXml(config: RssFeedConfig): string {
  const base = assertHttpUrl(config.siteUrl, 'siteUrl').replace(/\/+$/, '');
  const selfUrl = `${base}${config.feedPath.startsWith('/') ? config.feedPath : `/${config.feedPath}`}`;
  const stylesheetHref = config.stylesheetPath ?? '/rss-style.xsl';

  const itemXml = config.items
    .map((item) => {
      const safeLink = assertHttpUrl(item.link, 'item.link');
      const cat = item.category ? `\n      <category>${escapeXml(item.category)}</category>` : '';
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(safeLink)}</link>
      <guid isPermaLink="true">${escapeXml(safeLink)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${toRfc822(item.pubDate)}</pubDate>${cat}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="${escapeXml(stylesheetHref)}"?>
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
  const base = assertHttpUrl(siteUrl, 'siteUrl').replace(/\/+$/, '');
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
