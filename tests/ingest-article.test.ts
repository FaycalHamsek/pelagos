import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { ingestArticleBatch, ingestArticleToDir } from '../scripts/ingest-article';

const tempDirs: string[] = [];
const makeTmp = () => {
  const dir = mkdtempSync(join(tmpdir(), 'pelagos-ingest-'));
  tempDirs.push(dir);
  return dir;
};

afterEach(() => {
  while (tempDirs.length) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe('ingestArticleToDir', () => {
  const validPayload = {
    title: 'Requins : l\'étude "majeure" sur l\'ADN abyssal',
    lang: 'fr' as const,
    translationKey: 'deep-dna-2026',
    publishedAt: '2026-12-15',
    summary: 'Une équipe internationale dévoile les gènes clés de la réparation cellulaire.',
    sourceName: 'Nature Communications',
    sourceUrl: 'https://www.nature.com/articles/example-shark-dna',
    originalStudyTitle: 'Genomic signatures of longevity in deep-sea elasmobranchs',
    studyYear: 2026,
    topic: 'genetique' as const,
    topicLabel: 'Génétique',
    speciesSlugs: ['requin-du-groenland'],
    readingTimeMinutes: 4,
    pipelineSource: 'automated' as const,
    body: 'Paragraphe vulgarisé expliquant la découverte.\n\n## Ce que cela change\n\nSuite de l\'analyse.',
  };

  it('writes a safely YAML-escaped Markdown file into the language subfolder', () => {
    const dir = makeTmp();
    const { filePath, slug, lang } = ingestArticleToDir(validPayload, dir);
    expect(lang).toBe('fr');
    expect(slug).toBe('2026-12-15-requins-l-etude-majeure-sur-l-adn-abyssal');
    expect(filePath).toContain(join('fr', `${slug}.md`));

    const content = readFileSync(filePath, 'utf-8');
    expect(content).toContain('title: "Requins : l\'étude \\"majeure\\" sur l\'ADN abyssal"');
    expect(content).toContain('pipelineSource: "automated"');
    expect(content).toContain('speciesSlugs: ["requin-du-groenland"]');
    expect(content).toContain('## Ce que cela change');
  });

  it('allows the same sourceUrl in EN and FR while rejecting duplicates within the same language', () => {
    const dir = makeTmp();
    ingestArticleToDir(validPayload, dir);

    const enResult = ingestArticleToDir(
      {
        ...validPayload,
        lang: 'en',
        title: 'Sharks: Major Study on Deep-Sea DNA Repair',
        topicLabel: 'Genetics',
        speciesSlugs: ['greenland-shark'],
      },
      dir
    );
    expect(enResult.lang).toBe('en');

    expect(() =>
      ingestArticleToDir({ ...validPayload, title: 'Autre titre pour même étude' }, dir)
    ).toThrow(/doublon|already exists/i);
  });

  it('rejects invalid payloads, non-http(s) URLs, unquoted duplicate sources, and partial batch writes', () => {
    const dir = makeTmp();
    expect(() => ingestArticleToDir({ ...validPayload, sourceUrl: 'not-a-url' }, dir)).toThrow();
    expect(() =>
      ingestArticleToDir({ ...validPayload, sourceUrl: 'javascript:alert(1)' }, dir)
    ).toThrow();
    expect(() =>
      ingestArticleToDir({ ...validPayload, heroImageUrl: 'data:text/html;base64,PHNjcmlwdD4=' }, dir)
    ).toThrow();
    expect(() => ingestArticleToDir({ ...validPayload, body: 'trop court' }, dir)).toThrow();

    // Unquoted YAML + trailing slash duplicate detection
    mkdirSync(join(dir, 'fr'), { recursive: true });
    writeFileSync(
      join(dir, 'fr', '2026-12-01-manual.md'),
      '---\nsourceUrl: https://www.nature.com/articles/example-shark-dna/\n---\nContenu.\n'
    );
    expect(() => ingestArticleToDir(validPayload, dir)).toThrow(/doublon|already exists/i);

    // Atomic batch: second item invalid -> first item must NOT be written
    const batchDir = makeTmp();
    expect(() =>
      ingestArticleBatch(
        [
          validPayload,
          { ...validPayload, lang: 'en', sourceUrl: 'javascript:void(0)' },
        ],
        batchDir
      )
    ).toThrow();
    expect(existsSync(join(batchDir, 'fr'))).toBe(false);

    // Language-aware default author
    const enDir = makeTmp();
    const enRes = ingestArticleToDir(
      {
        ...validPayload,
        lang: 'en',
        title: 'Deep-Sea Shark DNA Study',
        topicLabel: 'Genetics',
      },
      enDir
    );
    expect(readFileSync(enRes.filePath, 'utf-8')).toContain('author: "PELAGOS Editorial"');
  });

  it('caps generated slug length cleanly so ultra-long titles never trigger ENAMETOOLONG', () => {
    const dir = makeTmp();
    const hugeTitle =
      'Une etude extremement longue sur la migration transoceanique des grands requins pelagiques et des espadons dans les courants profonds de l ocean Atlantique Nord avec analyse isotopique et telemetrie satellitaire sur quinze annees consecutives en haute mer internationale';
    const result = ingestArticleToDir(
      {
        ...validPayload,
        title: hugeTitle,
        sourceUrl: 'https://doi.org/10.1000/ultra-long-slug-test',
      },
      dir
    );
    expect(result.slug.length).toBeLessThanOrEqual(110);
    expect(result.slug.endsWith('-')).toBe(false);
    expect(existsSync(result.filePath)).toBe(true);
  });
});
