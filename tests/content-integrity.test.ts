import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(import.meta.dirname, '..');
const CONTENT_DIR = join(ROOT, 'src', 'content');

function listMdFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => join(dir, f));
}

function extractFrontmatterField(raw: string, field: string): string | null {
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) return null;
  const lineMatch = fmMatch[1].match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  if (!lineMatch) return null;
  return lineMatch[1].trim().replace(/^["']|["']$/g, '');
}

function extractFrontmatterList(raw: string, field: string): string[] {
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) return [];
  const inlineMatch = fmMatch[1].match(new RegExp(`^${field}:\\s*\\[(.*)\\]$`, 'm'));
  if (!inlineMatch) return [];
  return inlineMatch[1]
    .split(',')
    .map((s) => s.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

describe('bilingual content collections integrity', () => {
  it('has 24 FR and 24 EN species (17 sharks + 7 great pelagics) covering all 4 habitats with paired translationKeys', () => {
    const frFiles = listMdFiles(join(CONTENT_DIR, 'especes', 'fr'));
    const enFiles = listMdFiles(join(CONTENT_DIR, 'especes', 'en'));

    expect(frFiles).toHaveLength(24);
    expect(enFiles).toHaveLength(24);

    const frKeys = frFiles.map((f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'translationKey')).sort();
    const enKeys = enFiles.map((f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'translationKey')).sort();
    expect(frKeys).toEqual(enKeys);
    expect(frKeys.every(Boolean)).toBe(true);

    const habitats = new Set(
      frFiles.map((f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'habitatCategory'))
    );
    expect(habitats).toEqual(new Set(['pelagique', 'recifal', 'benthique', 'profondes']));

    const pelagics = frFiles.filter(
      (f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'speciesGroup') === 'pelagiques'
    );
    expect(pelagics).toHaveLength(7);
  });

  it('has 4 FR and 4 EN dossiers with paired translationKeys', () => {
    const frFiles = listMdFiles(join(CONTENT_DIR, 'dossiers', 'fr'));
    const enFiles = listMdFiles(join(CONTENT_DIR, 'dossiers', 'en'));

    expect(frFiles).toHaveLength(4);
    expect(enFiles).toHaveLength(4);

    const frKeys = frFiles.map((f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'translationKey')).sort();
    const enKeys = enFiles.map((f) => extractFrontmatterField(readFileSync(f, 'utf-8'), 'translationKey')).sort();
    expect(frKeys).toEqual(enKeys);
  });

  it('has at least 3 FR and 3 EN science dispatches with valid species references and https sources', () => {
    const frFiles = listMdFiles(join(CONTENT_DIR, 'actualites', 'fr'));
    const enFiles = listMdFiles(join(CONTENT_DIR, 'actualites', 'en'));

    expect(frFiles.length).toBeGreaterThanOrEqual(3);
    expect(enFiles.length).toBeGreaterThanOrEqual(3);

    const frSpeciesSlugs = new Set(
      listMdFiles(join(CONTENT_DIR, 'especes', 'fr')).map((f) =>
        extractFrontmatterField(readFileSync(f, 'utf-8'), 'slug')
      )
    );
    const enSpeciesSlugs = new Set(
      listMdFiles(join(CONTENT_DIR, 'especes', 'en')).map((f) =>
        extractFrontmatterField(readFileSync(f, 'utf-8'), 'slug')
      )
    );

    for (const file of frFiles) {
      const raw = readFileSync(file, 'utf-8');
      expect(extractFrontmatterField(raw, 'sourceUrl')).toMatch(/^https:\/\//);
      for (const slug of extractFrontmatterList(raw, 'speciesSlugs')) {
        expect(frSpeciesSlugs.has(slug), `Missing FR species slug "${slug}" in ${file}`).toBe(true);
      }
    }

    for (const file of enFiles) {
      const raw = readFileSync(file, 'utf-8');
      expect(extractFrontmatterField(raw, 'sourceUrl')).toMatch(/^https:\/\//);
      for (const slug of extractFrontmatterList(raw, 'speciesSlugs')) {
        expect(enSpeciesSlugs.has(slug), `Missing EN species slug "${slug}" in ${file}`).toBe(true);
      }
    }
  });

  it('has zero v1 typos, zero SQUALUS95 references, and all local referenced images exist (>10KB)', () => {
    const allFiles = [
      ...listMdFiles(join(CONTENT_DIR, 'especes', 'fr')),
      ...listMdFiles(join(CONTENT_DIR, 'especes', 'en')),
      ...listMdFiles(join(CONTENT_DIR, 'dossiers', 'fr')),
      ...listMdFiles(join(CONTENT_DIR, 'dossiers', 'en')),
      ...listMdFiles(join(CONTENT_DIR, 'actualites', 'fr')),
      ...listMdFiles(join(CONTENT_DIR, 'actualites', 'en')),
    ];

    expect(allFiles.length).toBeGreaterThanOrEqual(32);

    for (const file of allFiles) {
      const raw = readFileSync(file, 'utf-8');
      expect(raw, `Legacy brand found in ${file}`).not.toMatch(/squalus95/i);
      expect(raw, `Typo "c're" found in ${file}`).not.toContain("c're ");
      expect(raw, `Typo " cest " found in ${file}`).not.toContain(' cest ');
      expect(raw, `Em-dash (—) found in ${file}`).not.toContain('\u2014');

      for (const imgField of ['heroImage', 'cardImage', 'inlineImage']) {
        const relPath = extractFrontmatterField(raw, imgField);
        if (relPath && relPath.startsWith('.')) {
          const absPath = resolve(dirname(file), relPath);
          expect(existsSync(absPath), `Missing local image ${relPath} referenced in ${file}`).toBe(true);
          expect(statSync(absPath).size, `Image ${absPath} too small`).toBeGreaterThan(10_000);
        }
      }
    }
  });
});
