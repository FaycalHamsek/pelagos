import { describe, expect, it } from 'vitest';
import { isActivePath, withBase } from '../src/lib/paths';
import { getAlternateStaticPath, localizeRoute } from '../src/lib/i18n';

describe('withBase', () => {
  it('joins root base without double slashes', () => {
    expect(withBase('/especes', '/')).toBe('/especes');
    expect(withBase('/', '/')).toBe('/');
    expect(withBase('en/species', '/')).toBe('/en/species');
  });

  it('prefixes subpath base cleanly', () => {
    expect(withBase('/especes', '/pelagos/')).toBe('/pelagos/especes');
    expect(withBase('/search.json', '/pelagos')).toBe('/pelagos/search.json');
    expect(withBase('/', '/pelagos/')).toBe('/pelagos/');
    expect(withBase('/en/', '/pelagos/')).toBe('/pelagos/en/');
  });

  it('leaves external URLs, mailto, and hash links untouched', () => {
    expect(withBase('https://uicn.fr', '/pelagos/')).toBe('https://uicn.fr');
    expect(withBase('mailto:contact@pelagos.org', '/pelagos/')).toBe('mailto:contact@pelagos.org');
    expect(withBase('#comparateur', '/pelagos/')).toBe('#comparateur');
  });
});

describe('isActivePath', () => {
  it('matches exact and nested section paths under root and subpath', () => {
    expect(isActivePath('/especes/grand-requin-blanc', '/especes', '/')).toBe(true);
    expect(isActivePath('/pelagos/actualites/genomique', '/actualites', '/pelagos/')).toBe(true);
    expect(isActivePath('/en/species/goblin-shark', '/en/species', '/')).toBe(true);
    expect(isActivePath('/biologie', '/especes', '/')).toBe(false);
    expect(isActivePath('/en/', '/', '/')).toBe(false);
    expect(isActivePath('/', '/', '/')).toBe(true);
  });
});

describe('i18n static route mapping', () => {
  it('localizes named route keys for FR and EN', () => {
    expect(localizeRoute('home', 'fr')).toBe('/');
    expect(localizeRoute('home', 'en')).toBe('/en/');
    expect(localizeRoute('species', 'fr')).toBe('/especes');
    expect(localizeRoute('species', 'en')).toBe('/en/species');
    expect(localizeRoute('news', 'fr')).toBe('/actualites');
    expect(localizeRoute('news', 'en')).toBe('/en/news');
    expect(localizeRoute('readingClub', 'en')).toBe('/en/reading-club');
    expect(localizeRoute('rssPage', 'fr')).toBe('/flux-rss');
    expect(localizeRoute('rssPage', 'en')).toBe('/en/rss-feed');
    expect(localizeRoute('about', 'fr')).toBe('/a-propos');
    expect(localizeRoute('about', 'en')).toBe('/en/about');
    expect(localizeRoute('pelagics', 'fr')).toBe('/pelagiques');
    expect(localizeRoute('pelagics', 'en')).toBe('/en/pelagics');
    expect(localizeRoute('glossary', 'fr')).toBe('/glossaire');
    expect(localizeRoute('glossary', 'en')).toBe('/en/glossary');
  });

  it('maps static paths bidirectionally between FR and EN', () => {
    expect(getAlternateStaticPath('/', 'en')).toBe('/en/');
    expect(getAlternateStaticPath('/en/', 'fr')).toBe('/');
    expect(getAlternateStaticPath('/especes', 'en')).toBe('/en/species');
    expect(getAlternateStaticPath('/en/species', 'fr')).toBe('/especes');
    expect(getAlternateStaticPath('/biologie', 'en')).toBe('/en/biology');
    expect(getAlternateStaticPath('/en/biology', 'fr')).toBe('/biologie');
    expect(getAlternateStaticPath('/club-de-lecture', 'en')).toBe('/en/reading-club');
    expect(getAlternateStaticPath('/en/reading-club', 'fr')).toBe('/club-de-lecture');
    expect(getAlternateStaticPath('/actualites', 'en')).toBe('/en/news');
    expect(getAlternateStaticPath('/en/news', 'fr')).toBe('/actualites');
    expect(getAlternateStaticPath('/flux-rss', 'en')).toBe('/en/rss-feed');
    expect(getAlternateStaticPath('/en/rss-feed', 'fr')).toBe('/flux-rss');
    expect(getAlternateStaticPath('/a-propos', 'en')).toBe('/en/about');
    expect(getAlternateStaticPath('/en/about', 'fr')).toBe('/a-propos');
    expect(getAlternateStaticPath('/pelagiques', 'en')).toBe('/en/pelagics');
    expect(getAlternateStaticPath('/en/pelagics', 'fr')).toBe('/pelagiques');
    expect(getAlternateStaticPath('/glossaire', 'en')).toBe('/en/glossary');
    expect(getAlternateStaticPath('/en/glossary', 'fr')).toBe('/glossaire');
  });
});
