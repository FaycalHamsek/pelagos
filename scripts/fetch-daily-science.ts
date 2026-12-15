import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  actualiteInputSchema,
  normalizeSearchText,
  slugify,
  type ActualiteInput,
  type ActualiteTopic,
} from '../src/lib/article-schema';
import { ingestArticleBatch } from './ingest-article';

export interface OpenAlexWork {
  id: string;
  doi?: string | null;
  title?: string | null;
  publication_year?: number | null;
  primary_location?: {
    landing_page_url?: string | null;
    source?: {
      display_name?: string | null;
    } | null;
  } | null;
  abstract_inverted_index?: Record<string, number[]> | null;
}

export interface ScienceCandidate {
  id: string;
  originalStudyTitle: string;
  sourceName: string;
  sourceUrl: string;
  studyYear: number;
  abstractText: string;
  topic: ActualiteTopic;
  topicLabelFr: string;
  topicLabelEn: string;
  speciesFr: string[];
  speciesEn: string[];
}

const SPECIES_MATCHERS: Array<{ fr: string; en: string; patterns: string[] }> = [
  {
    fr: 'grand-requin-blanc',
    en: 'great-white-shark',
    patterns: ['carcharodon carcharias', 'great white shark', 'white shark'],
  },
  {
    fr: 'requin-marteau-halicorne',
    en: 'scalloped-hammerhead',
    patterns: ['sphyrna lewini', 'scalloped hammerhead', 'hammerhead shark'],
  },
  {
    fr: 'requin-baleine',
    en: 'whale-shark',
    patterns: ['rhincodon typus', 'whale shark'],
  },
  {
    fr: 'requin-tigre',
    en: 'tiger-shark',
    patterns: ['galeocerdo cuvier', 'tiger shark'],
  },
  {
    fr: 'requin-nourrice',
    en: 'nurse-shark',
    patterns: ['ginglymostoma cirratum', 'nurse shark'],
  },
  {
    fr: 'requin-du-groenland',
    en: 'greenland-shark',
    patterns: ['somniosus microcephalus', 'greenland shark'],
  },
  {
    fr: 'requin-mako',
    en: 'shortfin-mako',
    patterns: ['isurus oxyrinchus', 'shortfin mako', 'mako shark'],
  },
  {
    fr: 'requin-pointes-noires',
    en: 'blacktip-reef-shark',
    patterns: ['carcharhinus melanopterus', 'blacktip reef shark'],
  },
  {
    fr: 'requin-zebre',
    en: 'zebra-shark',
    patterns: ['stegostoma tigrinum', 'stegostoma fasciatum', 'zebra shark'],
  },
  {
    fr: 'requin-lutin',
    en: 'goblin-shark',
    patterns: ['mitsukurina owstoni', 'goblin shark'],
  },
];

const TOPIC_RULES: Array<{
  topic: ActualiteTopic;
  fr: string;
  en: string;
  keywords: string[];
}> = [
  {
    topic: 'genetique',
    fr: 'Génétique',
    en: 'Genetics',
    keywords: ['genome', 'genomic', 'dna', 'genetic', 'phylogen', 'transcriptom', 'sequencing'],
  },
  {
    topic: 'conservation',
    fr: 'Conservation',
    en: 'Conservation',
    keywords: ['conservation', 'bycatch', 'fishery', 'fisheries', 'sanctuary', 'endangered', 'iucn', 'finning', 'mpa', 'protected area'],
  },
  {
    topic: 'comportement',
    fr: 'Comportement',
    en: 'Behavior',
    keywords: ['behavior', 'behaviour', 'foraging', 'hunting', 'social', 'diving', 'predation', 'feeding'],
  },
  {
    topic: 'ecologie',
    fr: 'Écologie',
    en: 'Ecology',
    keywords: ['ecology', 'ecological', 'migration', 'habitat', 'trophic', 'ecosystem', 'telemetry', 'climate', 'reef'],
  },
  {
    topic: 'biologie',
    fr: 'Biologie',
    en: 'Biology',
    keywords: ['anatomy', 'physiology', 'metabolism', 'denticle', 'sensory', 'reproduction', 'shark'],
  },
];

export function reconstructAbstract(
  invertedIndex?: Record<string, number[]> | null
): string {
  if (!invertedIndex) return '';
  const words: string[] = [];
  for (const [word, positions] of Object.entries(invertedIndex)) {
    for (const pos of positions) {
      words[pos] = word;
    }
  }
  return words.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function detectTopic(text: string): { topic: ActualiteTopic; fr: string; en: string } {
  const norm = normalizeSearchText(text);
  for (const rule of TOPIC_RULES) {
    if (rule.keywords.some((kw) => norm.includes(kw))) {
      return { topic: rule.topic, fr: rule.fr, en: rule.en };
    }
  }
  return { topic: 'biologie', fr: 'Biologie', en: 'Biology' };
}

function detectSpecies(text: string): { fr: string[]; en: string[] } {
  const norm = normalizeSearchText(text);
  const fr: string[] = [];
  const en: string[] = [];
  for (const item of SPECIES_MATCHERS) {
    if (item.patterns.some((p) => norm.includes(p))) {
      fr.push(item.fr);
      en.push(item.en);
    }
  }
  return { fr, en };
}

function resolveHttpUrl(work: OpenAlexWork): string | null {
  const candidates = [work.doi, work.primary_location?.landing_page_url, work.id];
  for (const raw of candidates) {
    if (typeof raw === 'string' && /^https?:\/\//i.test(raw.trim())) {
      return raw.trim();
    }
  }
  return null;
}

const SHARK_TERMS_RE =
  /\b(sharks?|elasmobranchs?|chondrichthy(?:es|ans?)|selachimorpha|carcharodon|sphyrna|rhincodon|galeocerdo|isurus|somniosus|mitsukurina|stegostoma|ginglymostoma|carcharhinus|prionace|squalus)\b/i;

const MARINE_BIO_CONTEXT_RE =
  /\b(marine|ocean(?:ic)?|sea|reef|pelagic|benthic|fish(?:es|ery|eries)?|species|predator|prey|fin(?:s|ning)?|gill|habitat|migration|telemetry|conservation|ecosystem|trophic|genome|genomic|dna|reproduction|denticle|arctic|pacific|atlantic|coastal|deep-sea|bycatch)\b/i;

export function isRelevantSharkStudy(title: string, abstractText: string): boolean {
  const combined = `${title} ${abstractText}`;
  return SHARK_TERMS_RE.test(title) && MARINE_BIO_CONTEXT_RE.test(combined);
}

export function mapOpenAlexWorkToCandidate(work: OpenAlexWork): ScienceCandidate | null {
  const title = work.title?.replace(/<[^>]+>/g, '').trim();
  const sourceUrl = resolveHttpUrl(work);
  const abstractText = reconstructAbstract(work.abstract_inverted_index);

  if (!title || title.length < 10 || !sourceUrl || abstractText.length < 30) {
    return null;
  }

  if (!isRelevantSharkStudy(title, abstractText)) {
    return null;
  }

  const combinedText = `${title} ${abstractText}`;
  const topic = detectTopic(combinedText);
  const species = detectSpecies(combinedText);
  const sourceName = work.primary_location?.source?.display_name?.trim() || 'OpenAlex Marine Research';
  const studyYear =
    work.publication_year && work.publication_year >= 1900 && work.publication_year <= 2100
      ? work.publication_year
      : new Date().getUTCFullYear();

  return {
    id: work.id,
    originalStudyTitle: title,
    sourceName,
    sourceUrl,
    studyYear,
    abstractText,
    topic: topic.topic,
    topicLabelFr: topic.fr,
    topicLabelEn: topic.en,
    speciesFr: species.fr,
    speciesEn: species.en,
  };
}

export function buildDeterministicDispatches(
  candidate: ScienceCandidate,
  publishedAt: string
): [ActualiteInput, ActualiteInput] {
  const keyBase = slugify(candidate.originalStudyTitle).slice(0, 48) || 'shark-study';
  const translationKey = `${publishedAt}-${keyBase}`;
  const shortAbstract =
    candidate.abstractText.length > 340
      ? `${candidate.abstractText.slice(0, 337).trimEnd()}…`
      : candidate.abstractText;

  const frDispatch = actualiteInputSchema.parse({
    lang: 'fr',
    translationKey,
    title: `Veille scientifique : ${candidate.originalStudyTitle}`,
    publishedAt,
    summary: `Nouvelle publication parue dans ${candidate.sourceName} (${candidate.studyYear}) en ${candidate.topicLabelFr.toLowerCase()} marine sur les requins.`,
    sourceName: candidate.sourceName,
    sourceUrl: candidate.sourceUrl,
    originalStudyTitle: candidate.originalStudyTitle,
    studyYear: candidate.studyYear,
    topic: candidate.topic,
    topicLabel: candidate.topicLabelFr,
    speciesSlugs: candidate.speciesFr,
    readingTimeMinutes: 3,
    author: 'Rédaction PELAGOS',
    pipelineSource: 'automated',
    body: `Une étude récemment publiée dans **${candidate.sourceName}** (${candidate.studyYear}) apporte un éclairage nouveau en ${candidate.topicLabelFr.toLowerCase()} des élasmobranches.\n\n## Résumé de la publication originale\n\n${shortAbstract}\n\n## Pour aller plus loin\n\nCette synthèse automatisée renvoie directement vers la publication scientifique originale afin de permettre une vérification complète des données et de la méthodologie.`,
  });

  const enDispatch = actualiteInputSchema.parse({
    lang: 'en',
    translationKey,
    title: `Science Watch: ${candidate.originalStudyTitle}`,
    publishedAt,
    summary: `Newly indexed research from ${candidate.sourceName} (${candidate.studyYear}) advancing shark ${candidate.topicLabelEn.toLowerCase()}.`,
    sourceName: candidate.sourceName,
    sourceUrl: candidate.sourceUrl,
    originalStudyTitle: candidate.originalStudyTitle,
    studyYear: candidate.studyYear,
    topic: candidate.topic,
    topicLabel: candidate.topicLabelEn,
    speciesSlugs: candidate.speciesEn,
    readingTimeMinutes: 3,
    author: 'PELAGOS Editorial',
    pipelineSource: 'automated',
    body: `Newly published research in **${candidate.sourceName}** (${candidate.studyYear}) expands our understanding of elasmobranch ${candidate.topicLabelEn.toLowerCase()}.\n\n## Key Findings From the Abstract\n\n${shortAbstract}\n\n## Reading the Source\n\nThis automated research dispatch links directly to the original peer-reviewed publication for full methodology and primary data.`,
  });

  return [frDispatch, enDispatch];
}

async function popularizeWithLlm(
  candidate: ScienceCandidate,
  publishedAt: string
): Promise<[ActualiteInput, ActualiteInput]> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!geminiKey && !openaiKey) {
    return buildDeterministicDispatches(candidate, publishedAt);
  }

  const prompt = `You are an editorial marine science journalist for PELAGOS magazine (Service95 / National Geographic tone).
Based strictly on this scientific paper, return a valid JSON object (no markdown fences) with keys "fr" and "en", each containing:
- "title": engaging magazine headline (50-95 chars)
- "summary": 1-2 sentence accessible deck (100-200 chars)
- "body": 3 short editorial paragraphs in Markdown with two "## " subheadings and one "> " editorial pull-quote, accurate to the abstract without inventing unsupported numbers.

Paper Title: ${candidate.originalStudyTitle}
Journal: ${candidate.sourceName} (${candidate.studyYear})
Abstract: ${candidate.abstractText}`;

  try {
    let rawJsonText = '';
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      rawJsonText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else if (openaiKey) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}`);
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      rawJsonText = data.choices?.[0]?.message?.content || '';
    }

    const llmOut = JSON.parse(rawJsonText) as {
      fr?: { title?: string; summary?: string; body?: string };
      en?: { title?: string; summary?: string; body?: string };
    };

    const [fallbackFr, fallbackEn] = buildDeterministicDispatches(candidate, publishedAt);
    const frDispatch = actualiteInputSchema.parse({
      ...fallbackFr,
      title: llmOut.fr?.title || fallbackFr.title,
      summary: llmOut.fr?.summary || fallbackFr.summary,
      body: llmOut.fr?.body || fallbackFr.body,
    });
    const enDispatch = actualiteInputSchema.parse({
      ...fallbackEn,
      title: llmOut.en?.title || fallbackEn.title,
      summary: llmOut.en?.summary || fallbackEn.summary,
      body: llmOut.en?.body || fallbackEn.body,
    });
    return [frDispatch, enDispatch];
  } catch (err) {
    console.warn(
      '⚠ Vulgarisation LLM indisponible, bascule sur la synthèse déterministe :',
      err instanceof Error ? err.message : err
    );
    return buildDeterministicDispatches(candidate, publishedAt);
  }
}

export async function fetchRecentSharkWorks(perPage = 25): Promise<OpenAlexWork[]> {
  const url =
    'https://api.openalex.org/works?' +
    new URLSearchParams({
      filter:
        'title_and_abstract.search:shark|elasmobranch|selachimorpha,has_abstract:true,type:article',
      sort: 'publication_date:desc',
      'per-page': String(perPage),
    });

  const res = await fetch(url, {
    headers: { 'User-Agent': 'PELAGOS-ScienceWatch/2.0 (mailto:contact@pelagos-journal.org)' },
  });
  if (!res.ok) {
    throw new Error(`OpenAlex API returned HTTP ${res.status}`);
  }
  const data = (await res.json()) as { results?: OpenAlexWork[] };
  return data.results ?? [];
}

async function runCli(): Promise<void> {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const limitArg = args.find((a) => a.startsWith('--limit='));
  const limit = Math.max(1, Number(limitArg?.split('=')[1] || '1'));
  const today = new Date().toISOString().slice(0, 10);
  const targetDir = resolve(
    fileURLToPath(new URL('../src/content/actualites', import.meta.url))
  );

  console.log(`→ Interrogation OpenAlex (limit=${limit}, dryRun=${dryRun})…`);
  const works = await fetchRecentSharkWorks(25);
  const candidates = works
    .map(mapOpenAlexWorkToCandidate)
    .filter((c): c is ScienceCandidate => Boolean(c));

  console.log(`→ ${candidates.length} publications scientifiques exploitables trouvées.`);

  let published = 0;
  for (const candidate of candidates) {
    if (published >= limit) break;
    const pair = await popularizeWithLlm(candidate, today);

    if (dryRun) {
      console.log(`✓ [DRY-RUN] Candidat prêt : "${pair[0].title}" (${candidate.sourceName}, ${candidate.studyYear})`);
      console.log(`  FR slugs: [${pair[0].speciesSlugs.join(', ')}] | EN slugs: [${pair[1].speciesSlugs.join(', ')}]`);
      published += 1;
      continue;
    }

    try {
      const results = ingestArticleBatch(pair, targetDir);
      for (const r of results) {
        console.log(`✓ Publié [${r.lang}] : ${r.filePath}`);
      }
      published += 1;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/doublon|already exists/i.test(msg)) {
        console.log(`↷ Ignoré (déjà publié) : ${candidate.sourceUrl}`);
        continue;
      }
      throw err;
    }
  }

  console.log(`✓ Terminé : ${published} étude(s) traitée(s).`);
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isMain) {
  runCli().catch((err) => {
    console.error('✗ Erreur pipeline quotidien :', err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
