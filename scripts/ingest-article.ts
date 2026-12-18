import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  actualiteInputSchema,
  slugify,
  type ActualiteInput,
} from '../src/lib/article-schema';
import type { Lang } from '../src/lib/i18n';

function yamlString(value: string): string {
  return JSON.stringify(value);
}

function normalizeUrlForDedup(url: string): string {
  return url.trim().replace(/\/+$/, '').toLowerCase();
}

export function formatActualiteMarkdown(input: ActualiteInput, slug: string): string {
  const lines: string[] = [
    '---',
    `lang: ${yamlString(input.lang)}`,
    `slug: ${yamlString(slug)}`,
  ];

  if (input.translationKey) {
    lines.push(`translationKey: ${yamlString(input.translationKey)}`);
  }

  lines.push(
    `title: ${yamlString(input.title)}`,
    `publishedAt: ${yamlString(input.publishedAt)}`,
    `summary: ${yamlString(input.summary)}`,
    `sourceName: ${yamlString(input.sourceName)}`,
    `sourceUrl: ${yamlString(input.sourceUrl)}`,
    `originalStudyTitle: ${yamlString(input.originalStudyTitle)}`,
    `studyYear: ${input.studyYear}`,
    `topic: ${yamlString(input.topic)}`,
    `topicLabel: ${yamlString(input.topicLabel)}`,
    `speciesSlugs: [${input.speciesSlugs.map((s) => yamlString(s)).join(', ')}]`,
    `readingTimeMinutes: ${input.readingTimeMinutes}`,
    `author: ${yamlString(input.author)}`,
    `pipelineSource: ${yamlString(input.pipelineSource)}`
  );

  if (input.heroImageUrl) {
    lines.push(`heroImageUrl: ${yamlString(input.heroImageUrl)}`);
  }
  if (input.heroAlt) {
    lines.push(`heroAlt: ${yamlString(input.heroAlt)}`);
  }
  if (input.heroCredit) {
    lines.push(`heroCredit: ${yamlString(input.heroCredit)}`);
  }

  lines.push('---', '', input.body.trim(), '');
  return lines.join('\n');
}

function extractSourceUrlFromFrontmatter(raw: string): string | null {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) return null;
  const lineMatch = fmMatch[1].match(/^sourceUrl:\s*(.+)$/m);
  if (!lineMatch) return null;
  const value = lineMatch[1].trim();
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1);
  }
  return value;
}

function findDuplicateSourceUrl(langDir: string, sourceUrl: string): string | null {
  if (!existsSync(langDir)) return null;
  const targetNormalized = normalizeUrlForDedup(sourceUrl);
  for (const file of readdirSync(langDir)) {
    if (!file.endsWith('.md')) continue;
    const raw = readFileSync(join(langDir, file), 'utf-8');
    const existing = extractSourceUrlFromFrontmatter(raw);
    if (existing && normalizeUrlForDedup(existing) === targetNormalized) {
      return file;
    }
  }
  return null;
}

export function hasExistingSourceUrl(
  targetBaseDir: string,
  lang: Lang,
  sourceUrl: string
): boolean {
  return findDuplicateSourceUrl(join(targetBaseDir, lang), sourceUrl) !== null;
}

export interface IngestResult {
  filePath: string;
  slug: string;
  lang: Lang;
}

interface PreparedWrite {
  lang: Lang;
  langDir: string;
  filePath: string;
  slug: string;
  markdown: string;
}

export function ingestArticleBatch(rawItems: unknown[], targetBaseDir: string): IngestResult[] {
  const prepared: PreparedWrite[] = [];
  const batchSeenSources = new Set<string>();
  const batchSeenPaths = new Set<string>();

  // Phase 1: Validate every item & check all duplicates before touching disk
  for (const rawInput of rawItems) {
    const parsed = actualiteInputSchema.parse(rawInput);
    const slugBase = slugify(parsed.title).slice(0, 90).replace(/-+$/, '');
    if (!slugBase) {
      throw new Error('Impossible de générer un slug valide depuis le titre.');
    }

    const slug = `${parsed.publishedAt}-${slugBase}`;
    const langDir = join(targetBaseDir, parsed.lang);
    const filePath = join(langDir, `${slug}.md`);

    const sourceKey = `${parsed.lang}::${normalizeUrlForDedup(parsed.sourceUrl)}`;
    if (batchSeenSources.has(sourceKey)) {
      throw new Error(
        `Doublon détecté dans le lot : sourceUrl "${parsed.sourceUrl}" apparaît deux fois pour "${parsed.lang}".`
      );
    }
    if (batchSeenPaths.has(filePath)) {
      throw new Error(`Doublon détecté dans le lot : le fichier "${filePath}" apparaît deux fois.`);
    }

    const duplicateBySource = findDuplicateSourceUrl(langDir, parsed.sourceUrl);
    if (duplicateBySource) {
      throw new Error(
        `Doublon détecté : une chronique (${parsed.lang}/${duplicateBySource}) référence déjà sourceUrl "${parsed.sourceUrl}".`
      );
    }

    if (existsSync(filePath)) {
      throw new Error(`Doublon détecté : le fichier "${filePath}" already exists.`);
    }

    batchSeenSources.add(sourceKey);
    batchSeenPaths.add(filePath);
    prepared.push({
      lang: parsed.lang,
      langDir,
      filePath,
      slug,
      markdown: formatActualiteMarkdown(parsed, slug),
    });
  }

  // Phase 2: All items valid -> write to disk
  const results: IngestResult[] = [];
  for (const item of prepared) {
    mkdirSync(item.langDir, { recursive: true });
    writeFileSync(item.filePath, item.markdown, 'utf-8');
    results.push({ filePath: item.filePath, slug: item.slug, lang: item.lang });
  }
  return results;
}

export function ingestArticleToDir(rawInput: unknown, targetBaseDir: string): IngestResult {
  return ingestArticleBatch([rawInput], targetBaseDir)[0];
}

function runCli(): void {
  const args = process.argv.slice(2);
  const inputPath = args[0];

  let rawJson: string;
  if (inputPath && inputPath !== '-') {
    rawJson = readFileSync(resolve(inputPath), 'utf-8');
  } else {
    rawJson = readFileSync(0, 'utf-8');
  }

  const payload = JSON.parse(rawJson);
  const items = Array.isArray(payload) ? payload : [payload];
  const defaultTargetDir = resolve(
    fileURLToPath(new URL('../src/content/actualites', import.meta.url))
  );

  const results = ingestArticleBatch(items, defaultTargetDir);
  for (const result of results) {
    console.log(`✓ Chronique générée [${result.lang}] : ${result.filePath}`);
  }
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isMain) {
  try {
    runCli();
  } catch (err) {
    console.error('✗ Échec ingestion :', err instanceof Error ? err.message : err);
    process.exit(1);
  }
}
