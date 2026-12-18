import type { Lang } from './i18n';

export const DEFAULT_SITE_URL = 'https://pelagos-mag.vercel.app';

export function resolveSiteUrl(): string {
  const raw =
    (typeof import.meta !== 'undefined' && import.meta.env?.SITE_URL) ||
    (typeof process !== 'undefined' && process.env?.SITE_URL) ||
    DEFAULT_SITE_URL;
  return String(raw).trim().replace(/\/+$/, '');
}

export function resolveAbsoluteUrl(pathOrUrl: string, siteUrl = resolveSiteUrl()): string {
  const trimmed = pathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const base = siteUrl.replace(/\/+$/, '');
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${normalizedPath}`;
}

export function buildWebsiteJsonLd(params: {
  siteUrl: string;
  lang: Lang;
  description: string;
}) {
  const base = params.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PELAGOS',
    url: params.lang === 'en' ? `${base}/en/` : `${base}/`,
    inLanguage: params.lang,
    description: params.description,
    publisher: {
      '@type': 'Organization',
      name: 'PELAGOS',
      url: `${base}/`,
    },
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl: string;
  lang: Lang;
  author?: string;
  publishedDate?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url: params.canonicalUrl,
    mainEntityOfPage: params.canonicalUrl,
    image: params.imageUrl,
    inLanguage: params.lang,
    ...(params.publishedDate ? { datePublished: params.publishedDate } : {}),
    author: {
      '@type': 'Organization',
      name: params.author || (params.lang === 'en' ? 'PELAGOS Editorial' : 'Rédaction PELAGOS'),
    },
    publisher: {
      '@type': 'Organization',
      name: 'PELAGOS',
    },
  };
}

export function serializeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
