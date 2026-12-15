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

function findDuplicateSourceUrl(langDir: string, sourceUrl: string): string | null {
  if (!existsSync(langDir)) return null;
  const escapedTarget = yamlString(sourceUrl);
  for (const file of readdirSync(langDir)) {
    if (!file.endsWith('.md')) continue;
    const raw = readFileSync(join(langDir, file), 'utf-8');
    if (raw.includes(`sourceUrl: ${escapedTarget}`) || raw.includes(`sourceUrl: '${sourceUrl}'`)) {
      return file;
    }
  }
  return null;
}

export interface IngestResult {
  filePath: string;
  slug: string;
  lang: Lang;
}

export function ingestArticleToDir(rawInput: unknown, targetBaseDir: string): IngestResult {
  const parsed = actualiteInputSchema.parse(rawInput);
  const slugBase = slugify(parsed.title);
  if (!slugBase) {
    throw new Error('Impossible de générer un slug valide depuis le titre.');
  }

  const slug = `${parsed.publishedAt}-${slugBase}`;
  const langDir = join(targetBaseDir, parsed.lang);
  mkdirSync(langDir, { recursive: true });

  const duplicateBySource = findDuplicateSourceUrl(langDir, parsed.sourceUrl);
  if (duplicateBySource) {
    throw new Error(
      `Doublon détecté : une chronique (${parsed.lang}/${duplicateBySource}) référence déjà sourceUrl "${parsed.sourceUrl}".`
    );
  }

  const filePath = join(langDir, `${slug}.md`);
  if (existsSync(filePath)) {
    throw new Error(`Doublon détecté : le fichier "${filePath}" already exists.`);
  }

  const markdown = formatActualiteMarkdown(parsed, slug);
  writeFileSync(filePath, markdown, 'utf-8');

  return { filePath, slug, lang: parsed.lang };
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

  for (const item of items) {
    const result = ingestArticleToDir(item, defaultTargetDir);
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
