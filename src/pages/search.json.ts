import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BOOKS, BOOK_CATEGORIES } from '../data/books';
import { UI } from '../data/ui';
import { VIDEOS } from '../data/videos';
import type { SearchDocument } from '../lib/filtering';
import { localizeRoute, type Lang } from '../lib/i18n';
import { withBase } from '../lib/paths';

export async function buildSearchDocuments(lang: Lang): Promise<SearchDocument[]> {
  const labels = UI[lang].searchTypeLabels;
  const [speciesAll, dossiersAll, actualitesAll] = await Promise.all([
    getCollection('especes', (e) => e.data.lang === lang),
    getCollection('dossiers', (e) => e.data.lang === lang),
    getCollection('actualites', (e) => e.data.lang === lang),
  ]);

  const docs: SearchDocument[] = [];

  for (const s of speciesAll) {
    docs.push({
      type: 'espece',
      typeLabel: labels.espece,
      title: s.data.title,
      subtitle: `${s.data.scientificName} • ${s.data.habitatLabel} • ${s.data.iucnLabel}`,
      url: withBase(`${localizeRoute('species', lang)}/${s.data.slug}`),
      keywords: `${s.data.family} ${s.data.order} ${s.data.iucnCode} ${s.data.diet} ${s.data.distribution}`,
    });
  }

  for (const a of actualitesAll) {
    docs.push({
      type: 'actualite',
      typeLabel: labels.actualite,
      title: a.data.title,
      subtitle: `${a.data.sourceName} (${a.data.studyYear}) — ${a.data.summary}`,
      url: withBase(`${localizeRoute('news', lang)}/${a.data.slug}`),
      keywords: `${a.data.topicLabel} ${a.data.originalStudyTitle} ${a.data.speciesSlugs.join(' ')}`,
    });
  }

  const dossierRouteMap: Record<string, string> = {
    biology: localizeRoute('biology', lang),
    conservation: localizeRoute('conservation', lang),
    myths: localizeRoute('myths', lang),
  };

  for (const d of dossiersAll) {
    docs.push({
      type: 'dossier',
      typeLabel: labels.dossier,
      title: d.data.title,
      subtitle: d.data.subtitle,
      url: withBase(dossierRouteMap[d.data.translationKey] || localizeRoute('home', lang)),
      keywords: `${d.data.tag} ${d.data.slug}`,
    });
  }

  docs.push({
    type: 'dossier',
    typeLabel: UI[lang].atlasTag,
    title: UI[lang].atlasTitle,
    subtitle: UI[lang].atlasSubtitle,
    url: withBase(localizeRoute('atlas', lang)),
    keywords:
      lang === 'fr'
        ? 'atlas profondeurs carte oceans sanctuaires bahamas polynesie palaos maldives'
        : 'atlas depth ocean map sanctuaries bahamas polynesia palau maldives',
  });

  const formatLabelMap: Record<string, string> = {
    documentaire: UI[lang].podcastFormatDoc,
    reportage: UI[lang].podcastFormatReport,
    podcast: UI[lang].podcastFormatAudio,
  };

  for (const v of VIDEOS) {
    docs.push({
      type: 'video',
      typeLabel: labels.video,
      title: v.title[lang],
      subtitle: `${v.source} • ${v.duration[lang]}`,
      url: withBase(localizeRoute('podcast', lang)),
      keywords: `${v.source} ${v.format} ${formatLabelMap[v.format] ?? ''} ${v.description[lang]}`,
    });
  }

  const bookCatLabelMap = Object.fromEntries(
    BOOK_CATEGORIES.map((c) => [c.key, c.label[lang]])
  );

  for (const b of BOOKS) {
    docs.push({
      type: 'livre',
      typeLabel: labels.livre,
      title: b.title[lang],
      subtitle: `${b.author} — ${b.summary[lang]}`,
      url: withBase(localizeRoute('readingClub', lang)),
      keywords: `${b.author} ${b.category} ${bookCatLabelMap[b.category] ?? ''}`,
    });
  }

  return docs;
}

export const GET: APIRoute = async () => {
  const docs = await buildSearchDocuments('fr');
  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
