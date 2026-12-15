import { describe, expect, it } from 'vitest';
import { evaluateQuizScore, MYTH_QUIZ_QUESTIONS } from '../src/data/quiz';
import {
  DEPTH_ZONES,
  filterSpeciesByDepthZone,
  filterSpeciesByOceanRegion,
  OCEAN_REGIONS,
  SHARK_SANCTUARIES,
  SPECIES_ATLAS_META,
} from '../src/data/atlas';

describe('Myths vs Science quiz data and scoring', () => {
  it('has 7 bilingual sourced True/False questions', () => {
    expect(MYTH_QUIZ_QUESTIONS).toHaveLength(7);
    for (const q of MYTH_QUIZ_QUESTIONS) {
      expect(typeof q.answer).toBe('boolean');
      expect(q.statement.fr.length).toBeGreaterThan(15);
      expect(q.statement.en.length).toBeGreaterThan(15);
      expect(q.explanation.fr.length).toBeGreaterThan(20);
      expect(q.explanation.en.length).toBeGreaterThan(20);
      expect(q.source.length).toBeGreaterThan(3);
    }
  });

  it('computes accurate quiz scores and tiered bilingual verdicts', () => {
    const perfect = evaluateQuizScore(7, 7, 'fr');
    expect(perfect.percentage).toBe(100);
    expect(perfect.tier).toBe('expert');

    const mid = evaluateQuizScore(5, 7, 'en');
    expect(mid.percentage).toBe(71);
    expect(mid.tier).toBe('explorer');

    const low = evaluateQuizScore(2, 7, 'fr');
    expect(low.tier).toBe('initiate');
  });
});

describe('Ocean Atlas depth zones, regions, and sanctuaries', () => {
  it('covers all 10 species across 3 depth zones, 5 ocean regions, and 4 sanctuaries', () => {
    expect(DEPTH_ZONES).toHaveLength(3);
    expect(OCEAN_REGIONS).toHaveLength(5);
    expect(SHARK_SANCTUARIES).toHaveLength(4);
    expect(Object.keys(SPECIES_ATLAS_META)).toHaveLength(10);
  });

  it('filters species accurately by depth zone and ocean region', () => {
    const deepSpecies = filterSpeciesByDepthZone('bathypelagic');
    expect(deepSpecies).toContain('greenland-shark');
    expect(deepSpecies).toContain('goblin-shark');
    expect(deepSpecies).not.toContain('blacktip-reef');

    const arcticSpecies = filterSpeciesByOceanRegion('arctic-north-atlantic');
    expect(arcticSpecies).toContain('greenland-shark');
    expect(arcticSpecies).not.toContain('blacktip-reef');

    const allDepth = filterSpeciesByDepthZone('all');
    expect(allDepth).toHaveLength(10);
  });
});
