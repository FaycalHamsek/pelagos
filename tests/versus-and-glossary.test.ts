import { describe, expect, it } from 'vitest';
import { FEATURED_DUELS, SPECIES_VERSUS_META } from '../src/data/versus';
import { filterGlossaryTerms, GLOSSARY_TERMS } from '../src/data/glossary';

describe('1v1 Species Versus dataset', () => {
  it('provides verified performance metrics and bilingual superpowers for all 18 species', () => {
    const keys = Object.keys(SPECIES_VERSUS_META);
    expect(keys).toHaveLength(18);
    for (const key of keys) {
      const m = SPECIES_VERSUS_META[key];
      expect(m.maxSpeedKmh).toBeGreaterThan(0);
      expect(m.maxDepthMeters).toBeGreaterThan(0);
      expect(m.maxLifespanYears).toBeGreaterThan(0);
      expect(m.superpower.fr.length).toBeGreaterThan(15);
      expect(m.superpower.en.length).toBeGreaterThan(15);
    }
  });

  it('includes 4 featured duels referencing valid species keys', () => {
    expect(FEATURED_DUELS).toHaveLength(4);
    for (const duel of FEATURED_DUELS) {
      expect(SPECIES_VERSUS_META[duel.leftKey]).toBeDefined();
      expect(SPECIES_VERSUS_META[duel.rightKey]).toBeDefined();
      expect(duel.label.fr.length).toBeGreaterThan(4);
      expect(duel.label.en.length).toBeGreaterThan(4);
    }
  });
});

describe('Bilingual Marine Science Glossary', () => {
  it('contains 20 complete bilingual terms with definitions across categories', () => {
    expect(GLOSSARY_TERMS).toHaveLength(20);
    for (const item of GLOSSARY_TERMS) {
      expect(item.id.length).toBeGreaterThan(1);
      expect(item.term.fr.length).toBeGreaterThan(2);
      expect(item.term.en.length).toBeGreaterThan(2);
      expect(item.definition.fr.length).toBeGreaterThan(30);
      expect(item.definition.en.length).toBeGreaterThan(30);
    }
  });

  it('filters glossary terms by category and accent-insensitive query', () => {
    const endo = filterGlossaryTerms(GLOSSARY_TERMS, 'tous', 'rete mirabile', 'fr');
    expect(endo.length).toBeGreaterThanOrEqual(1);
    expect(endo.some((t) => t.id === 'rete-mirabile')).toBe(true);

    const cons = filterGlossaryTerms(GLOSSARY_TERMS, 'conservation', '', 'en');
    expect(cons.length).toBeGreaterThanOrEqual(4);
    expect(cons.every((t) => t.category === 'conservation')).toBe(true);
  });
});
