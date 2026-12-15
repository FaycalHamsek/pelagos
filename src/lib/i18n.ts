export type Lang = 'fr' | 'en';

export type RouteKey =
  | 'home'
  | 'species'
  | 'news'
  | 'biology'
  | 'conservation'
  | 'myths'
  | 'podcast'
  | 'readingClub'
  | 'searchIndex';

export const ROUTE_PAIRS: Record<RouteKey, Record<Lang, string>> = {
  home: { fr: '/', en: '/en/' },
  species: { fr: '/especes', en: '/en/species' },
  news: { fr: '/actualites', en: '/en/news' },
  biology: { fr: '/biologie', en: '/en/biology' },
  conservation: { fr: '/conservation', en: '/en/conservation' },
  myths: { fr: '/mythes', en: '/en/myths' },
  podcast: { fr: '/podcast', en: '/en/podcast' },
  readingClub: { fr: '/club-de-lecture', en: '/en/reading-club' },
  searchIndex: { fr: '/search.json', en: '/en/search.json' },
};

export function getOppositeLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}

export function localizeRoute(key: RouteKey, lang: Lang): string {
  return ROUTE_PAIRS[key][lang];
}

function normalizeStaticPath(path: string): string {
  if (!path || path === '/') return '/';
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/en' || clean === '/en/') return '/en/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function getAlternateStaticPath(path: string, targetLang: Lang): string {
  const normalized = normalizeStaticPath(path);
  for (const pair of Object.values(ROUTE_PAIRS)) {
    if (normalizeStaticPath(pair.fr) === normalized || normalizeStaticPath(pair.en) === normalized) {
      return pair[targetLang];
    }
  }
  return targetLang === 'en' ? '/en/' : '/';
}
