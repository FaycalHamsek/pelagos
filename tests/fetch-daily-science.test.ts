import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { actualiteInputSchema } from '../src/lib/article-schema';
import { ingestArticleBatch } from '../scripts/ingest-article';
import {
  buildDeterministicDispatches,
  mapOpenAlexWorkToCandidate,
  parseLimitArg,
  reconstructAbstract,
  sanitizeMarkdownBody,
} from '../scripts/fetch-daily-science';

const tempDirs: string[] = [];
const makeTmp = () => {
  const dir = mkdtempSync(join(tmpdir(), 'pelagos-scraper-'));
  tempDirs.push(dir);
  return dir;
};

afterEach(() => {
  while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
});

describe('OpenAlex daily science scraper helpers', () => {
  it('reconstructs OpenAlex abstract_inverted_index in exact word order', () => {
    const text = reconstructAbstract({
      Satellite: [0],
      tracking: [1],
      of: [2],
      shortfin: [3],
      mako: [4],
      sharks: [5],
      reveals: [6],
      conservation: [7],
      'corridors.': [8],
    });
    expect(text).toBe('Satellite tracking of shortfin mako sharks reveals conservation corridors.');
  });

  it('maps an OpenAlex work to a candidate with detected species and topic', () => {
    const candidate = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W123456789',
      doi: 'https://doi.org/10.1038/s41598-026-00001-x',
      title: 'Satellite tracking of shortfin mako (Isurus oxyrinchus) reveals pelagic conservation corridors',
      publication_year: 2026,
      primary_location: {
        source: { display_name: 'Scientific Reports' },
      },
      abstract_inverted_index: {
        Telemetry: [0],
        from: [1],
        forty: [2],
        shortfin: [3],
        mako: [4],
        sharks: [5],
        highlights: [6],
        marine: [7],
        sanctuary: [8],
        'benefits.': [9],
      },
    });

    expect(candidate).not.toBeNull();
    expect(candidate!.sourceUrl).toBe('https://doi.org/10.1038/s41598-026-00001-x');
    expect(candidate!.sourceName).toBe('Scientific Reports');
    expect(candidate!.topic).toBe('conservation');
    expect(candidate!.speciesFr).toContain('requin-mako');
    expect(candidate!.speciesEn).toContain('shortfin-mako');
  });

  it('rejects non-marine or unrelated false-positive papers (e.g. chemistry or CV acronyms)', () => {
    const chemWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W111',
      doi: 'https://doi.org/10.1039/example',
      title: 'Stannylene ambiphilicity enables formation of a trimetallic complex',
      publication_year: 2026,
      abstract_inverted_index: {
        A: [0],
        new: [1],
        organometallic: [2],
        ligand: [3],
        complex: [4],
        was: [5],
        synthesized: [6],
        in: [7],
        'toluene.': [8],
      },
    });
    expect(chemWork).toBeNull();

    const cvWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W222',
      doi: 'https://doi.org/10.1109/example',
      title: 'SHARK-Net: Real-Time Road Scene Segmentation for Autonomous Cars',
      publication_year: 2026,
      abstract_inverted_index: {
        Our: [0],
        neural: [1],
        network: [2],
        improves: [3],
        autonomous: [4],
        driving: [5],
        road: [6],
        segmentation: [7],
        'benchmarks.': [8],
      },
    });
    expect(cvWork).toBeNull();
  });

  it('builds valid paired FR and EN dispatches that ingest cleanly via ingestArticleBatch', () => {
    const candidate = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W987654321',
      doi: 'https://doi.org/10.1126/science.example2026',
      title: 'Genomic adaptation in Greenland shark (Somniosus microcephalus) deep-sea populations',
      publication_year: 2026,
      primary_location: {
        source: { display_name: 'Science Advances' },
      },
      abstract_inverted_index: {
        Researchers: [0],
        sequenced: [1],
        DNA: [2],
        repair: [3],
        genes: [4],
        across: [5],
        Arctic: [6],
        Greenland: [7],
        'sharks.': [8],
      },
    })!;

    const [frDispatch, enDispatch] = buildDeterministicDispatches(candidate, '2026-12-15');
    const parsedFr = actualiteInputSchema.parse(frDispatch);
    const parsedEn = actualiteInputSchema.parse(enDispatch);

    expect(parsedFr.lang).toBe('fr');
    expect(parsedEn.lang).toBe('en');
    expect(parsedFr.translationKey).toBe(parsedEn.translationKey);
    expect(parsedFr.speciesSlugs).toContain('requin-du-groenland');
    expect(parsedEn.speciesSlugs).toContain('greenland-shark');

    const tmp = makeTmp();
    const results = ingestArticleBatch([frDispatch, enDispatch], tmp);
    expect(results).toHaveLength(2);
    expect(readFileSync(results[0].filePath, 'utf-8')).toContain('sourceName: "Science Advances"');
    expect(readFileSync(results[1].filePath, 'utf-8')).toContain('lang: "en"');
  });

  it('strictly validates --limit values and rejects NaN, zero, or negative inputs', () => {
    expect(parseLimitArg([])).toBe(1);
    expect(parseLimitArg(['--limit=3'])).toBe(3);
    expect(parseLimitArg(['--limit', '4'])).toBe(4);
    expect(() => parseLimitArg(['--limit=abc'])).toThrow();
    expect(() => parseLimitArg(['--limit=0'])).toThrow();
    expect(() => parseLimitArg(['--limit=-2'])).toThrow();
  });

  it('sanitizes raw HTML tags and javascript: links from external abstracts and LLM bodies', () => {
    const cleaned = sanitizeMarkdownBody(
      'Intro <script>alert(1)</script> **bold** [click](javascript:alert(2)) <img src=x onerror=alert(3)>'
    );
    expect(cleaned).not.toContain('<script>');
    expect(cleaned).not.toContain('<img');
    expect(cleaned).not.toContain('javascript:');
    expect(cleaned).toContain('**bold**');

    const rawAbstract = reconstructAbstract({
      '<b>Shark</b>': [0],
      '<script>bad()</script>': [1],
      habitat: [2],
    });
    expect(rawAbstract).not.toContain('<b>');
    expect(rawAbstract).not.toContain('<script>');
  });
});
