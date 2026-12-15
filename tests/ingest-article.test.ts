import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { ingestArticleToDir } from '../scripts/ingest-article';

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

  it('rejects invalid payloads (invalid URL or short body)', () => {
    const dir = makeTmp();
    expect(() => ingestArticleToDir({ ...validPayload, sourceUrl: 'not-a-url' }, dir)).toThrow();
    expect(() => ingestArticleToDir({ ...validPayload, body: 'trop court' }, dir)).toThrow();
  });
});
