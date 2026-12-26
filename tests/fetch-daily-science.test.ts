import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { actualiteInputSchema } from '../src/lib/article-schema';
import { ingestArticleBatch } from '../scripts/ingest-article';
import {
  buildDeterministicDispatches,
  buildSummaryFromAbstract,
  buildTranslatedDispatches,
  chunkTextForTranslation,
  detectTopic,
  mapOpenAlexWorkToCandidate,
  parseLimitArg,
  pickBestGeminiModels,
  reconstructAbstract,
  sanitizeMarkdownBody,
  translateTextEnToFr,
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

  it('rejects engineering false positives such as shark-fin antennas and biomimetic airfoils', () => {
    const antennaWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W333',
      doi: 'https://doi.org/10.47495/okufbed.1806804',
      title:
        'Shark Fin Antenna with a Novel Triangular Prism Shaped Perforated Reflector for Railway Communication Systems',
      publication_year: 2026,
      abstract_inverted_index: {
        In: [0],
        this: [1],
        paper: [2],
        a: [3],
        shark: [4],
        fin: [5],
        antenna: [6],
        operates: [7],
        across: [8],
        '5G': [9],
        railway: [10],
        'bands.': [11],
      },
    });
    expect(antennaWork).toBeNull();

    const airfoilWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W444',
      doi: 'https://doi.org/10.1063/5.example',
      title:
        'Aerodynamic and aeroacoustic performance of a biomimetic airfoil with a mako shark-inspired flap',
      publication_year: 2026,
      abstract_inverted_index: {
        Wind: [0],
        tunnel: [1],
        simulations: [2],
        of: [3],
        a: [4],
        mako: [5],
        shark: [6],
        inspired: [7],
        airfoil: [8],
        reduce: [9],
        drag: [10],
        in: [11],
        ocean: [12],
        'turbines.': [13],
      },
    });
    expect(airfoilWork).toBeNull();
  });

  it('extracts rich OpenAlex metadata (authors, institutions, keywords, open access)', () => {
    const candidate = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W4416977723',
      doi: 'https://doi.org/10.1007/s00227-026-04997-1',
      title:
        'Effects of shark removal on spatial partitioning among large mesopredators on coral reefs',
      publication_year: 2026,
      publication_date: '2026-12-10',
      open_access: {
        is_oa: true,
        oa_url: 'https://doi.org/10.1007/s00227-026-04997-1',
      },
      authorships: [
        {
          author: { display_name: 'Laura-Marie Dehne' },
          institutions: [{ display_name: 'The University of Western Australia' }],
        },
        {
          author: { display_name: 'Conrad W. Speed' },
          institutions: [{ display_name: 'Australian Institute of Marine Science' }],
        },
      ],
      keywords: [
        { display_name: 'spatial partitioning' },
        { display_name: 'grey reef shark' },
      ],
      primary_location: {
        source: { display_name: 'Marine Biology' },
      },
      abstract_inverted_index: {
        Coral: [0],
        reefs: [1],
        host: [2],
        large: [3],
        grey: [4],
        reef: [5],
        sharks: [6],
        and: [7],
        mesopredators: [8],
        across: [9],
        marine: [10],
        'habitats.': [11],
      },
    })!;

    expect(candidate.authors).toEqual(['Laura-Marie Dehne', 'Conrad W. Speed']);
    expect(candidate.institutions).toEqual([
      'The University of Western Australia',
      'Australian Institute of Marine Science',
    ]);
    expect(candidate.keywords).toEqual(['spatial partitioning', 'grey reef shark']);
    expect(candidate.publicationDate).toBe('2026-12-10');
    expect(candidate.isOpenAccess).toBe(true);
    expect(candidate.openAccessUrl).toBe('https://doi.org/10.1007/s00227-026-04997-1');
  });

  it('preserves the full abstract without 340-char truncation and generates an informative summary', () => {
    const longAbstract =
      'Coral reefs host high densities of large mesopredators occupying upper trophic levels across tropical marine ecosystems. ' +
      'Understanding how these species partition space is essential for revealing underlying ecological dynamics and informing targeted conservation strategies. ' +
      'Researchers deployed acoustic telemetry receivers around remote atolls to track grey reef sharks (Carcharhinus amblyrhynchos) and red bass (Lutjanus bohar) over three consecutive years. ' +
      'Our findings demonstrate that localized shark removal triggers measurable vertical and horizontal habitat expansion by competing reef fishes. ' +
      'These results highlight the irreplaceable regulatory role of reef sharks in maintaining balanced coral reef food webs.';

    const words = longAbstract.split(' ');
    const invertedIndex: Record<string, number[]> = {};
    words.forEach((w, idx) => {
      invertedIndex[w] = invertedIndex[w] ? [...invertedIndex[w], idx] : [idx];
    });

    const candidate = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W555',
      doi: 'https://doi.org/10.1007/s00227-026-99999-1',
      title:
        'Effects of shark removal on spatial partitioning among large mesopredators on coral reefs',
      publication_year: 2026,
      publication_date: '2026-12-10',
      authorships: [
        {
          author: { display_name: 'Laura-Marie Dehne' },
          institutions: [{ display_name: 'The University of Western Australia' }],
        },
      ],
      keywords: [{ display_name: 'spatial partitioning' }, { display_name: 'coral reefs' }],
      primary_location: { source: { display_name: 'Marine Biology' } },
      abstract_inverted_index: invertedIndex,
    })!;

    const [frDispatch, enDispatch] = buildDeterministicDispatches(candidate, '2026-12-17');

    // Full abstract preserved (well past 340 chars, final sentence intact)
    expect(enDispatch.body).toContain('irreplaceable regulatory role of reef sharks');
    expect(enDispatch.body.length).toBeGreaterThan(longAbstract.length + 200);
    // Informative summary derived from the actual abstract, not generic boilerplate
    expect(enDispatch.summary).toContain('Coral reefs host high densities');
    expect(enDispatch.summary).not.toMatch(/Newly indexed research from/);
    // Clean editorial title without clunky prefix
    expect(enDispatch.title).not.toMatch(/^Science Watch:/);
    expect(frDispatch.title).not.toMatch(/^Veille scientifique\s*:/);
    // Structured metadata & editorial pull-quote present
    expect(enDispatch.body).toContain('Laura-Marie Dehne');
    expect(enDispatch.body).toContain('The University of Western Australia');
    expect(enDispatch.body).toContain('\n> ');
    // Promoted pull-quote sentence should appear once (inside the blockquote), not duplicated verbatim
    const quoteCount = enDispatch.body.split('irreplaceable regulatory role of reef sharks').length - 1;
    expect(quoteCount).toBe(1);
    // Summary never cuts mid-word
    const summary = buildSummaryFromAbstract(longAbstract, 220);
    expect(summary.length).toBeLessThanOrEqual(225);
    expect(summary).not.toMatch(/\w…$/);
  });

  it('chunks long texts into byte-safe sentence-aligned segments for free translation APIs', () => {
    const sentences = Array.from(
      { length: 8 },
      (_, i) =>
        `Sentence number ${i + 1} describes pelagic shark migration corridors across deep ocean basins in detail.`
    ).join(' ');

    const chunks = chunkTextForTranslation(sentences, 420);
    expect(chunks.length).toBeGreaterThanOrEqual(2);
    for (const chunk of chunks) {
      expect(Buffer.byteLength(chunk, 'utf-8')).toBeLessThanOrEqual(420);
    }
    expect(chunks.join(' ')).toBe(sentences);
  });

  it('translates English text to French via fetch, sanitizes HTML entities/tags, and falls back on errors', async () => {
    const mockFetch: typeof fetch = async (input) => {
      const url = new URL(String(input));
      const q = url.searchParams.get('q') || '';
      if (q.includes('FAIL_ME')) {
        return new Response('rate limited', { status: 429 });
      }
      return new Response(
        JSON.stringify({
          responseStatus: 200,
          quotaFinished: false,
          responseData: {
            translatedText: `<b>Traduit</b> &amp; validé : ${q}`,
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    };

    const ok = await translateTextEnToFr('Whale sharks migrate across oceans.', {
      fetchImpl: mockFetch,
    });
    expect(ok.ok).toBe(true);
    expect(ok.translated).toBe('Traduit & validé : Whale sharks migrate across oceans.');
    expect(ok.translated).not.toContain('<b>');

    const fallback = await translateTextEnToFr('FAIL_ME shark study', {
      fetchImpl: mockFetch,
    });
    expect(fallback.ok).toBe(false);
    expect(fallback.translated).toBe('FAIL_ME shark study');
  });

  it('falls back to secondary translation provider when primary provider returns 429 or quotaFinished', async () => {
    const mockFetch: typeof fetch = async (input) => {
      const urlStr = String(input);
      if (urlStr.includes('translate.googleapis.com')) {
        return new Response('rate limited', { status: 429 });
      }
      if (urlStr.includes('api.mymemory.translated.net')) {
        return new Response(
          JSON.stringify({
            responseStatus: 200,
            quotaFinished: false,
            responseData: {
              translatedText: 'Une interdiction impossible à vérifier',
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('not found', { status: 404 });
    };

    const res = await translateTextEnToFr('A Prohibition That Cannot Be Verified', {
      fetchImpl: mockFetch,
    });
    expect(res.ok).toBe(true);
    expect(res.translated).toBe('Une interdiction impossible à vérifier');

    const reverseFetch: typeof fetch = async (input) => {
      const urlStr = String(input);
      if (urlStr.includes('api.mymemory.translated.net')) {
        return new Response(JSON.stringify({ responseStatus: 200, quotaFinished: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      if (urlStr.includes('translate.googleapis.com')) {
        return new Response(
          JSON.stringify([[['Requins des récifs coralliens', 'Coral reef sharks']]]),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('not found', { status: 404 });
    };

    const res2 = await translateTextEnToFr('Coral reef sharks', {
      fetchImpl: reverseFetch,
    });
    expect(res2.ok).toBe(true);
    expect(res2.translated).toBe('Requins des récifs coralliens');
  });

  it('builds genuinely French-translated FR dispatches paired with EN dispatches', async () => {
    const longAbstract =
      'Whale sharks experience diverse injuries across tropical reefs. ' +
      'Researchers documented the first confirmed billfish impalement in the Maldives. ' +
      'These findings shed new light on interspecific marine interactions and conservation monitoring.';

    const words = longAbstract.split(' ');
    const invertedIndex: Record<string, number[]> = {};
    words.forEach((w, idx) => {
      invertedIndex[w] = invertedIndex[w] ? [...invertedIndex[w], idx] : [idx];
    });

    const candidate = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W777',
      doi: 'https://doi.org/10.21411/cbm.a.a1ec3ae5',
      title: 'First documented case of a whale shark impaled by a billfish in the Maldives',
      publication_year: 2026,
      primary_location: { source: { display_name: 'Cahiers de biologie marine' } },
      keywords: [{ display_name: 'whale shark' }, { display_name: 'billfish interaction' }],
      abstract_inverted_index: invertedIndex,
    })!;

    const fakeTranslate = async (text: string) => ({
      ok: true,
      translated: text
        .replace(
          'First documented case of a whale shark impaled by a billfish in the Maldives',
          "Premier cas documenté d'un requin-baleine empalé par un poisson-épée aux Maldives"
        )
        .replace(
          'Whale sharks experience diverse injuries across tropical reefs.',
          'Les requins-baleines subissent diverses blessures dans les récifs tropicaux.'
        )
        .replace(
          'Researchers documented the first confirmed billfish impalement in the Maldives.',
          "Les chercheurs ont documenté le premier cas confirmé d'empalement par un poisson-épée aux Maldives."
        )
        .replace(
          'These findings shed new light on interspecific marine interactions and conservation monitoring.',
          'Ces résultats apportent un éclairage nouveau sur les interactions marines interspécifiques et le suivi de la conservation.'
        )
        .replace('whale shark', 'requin-baleine')
        .replace('billfish interaction', 'interaction avec un poisson-épée'),
    });

    const [frDispatch, enDispatch] = await buildTranslatedDispatches(
      candidate,
      '2026-12-17',
      fakeTranslate
    );

    expect(frDispatch.title).toBe(
      "Premier cas documenté d'un requin-baleine empalé par un poisson-épée aux Maldives"
    );
    expect(frDispatch.summary).toContain('Les requins-baleines subissent diverses blessures');
    expect(frDispatch.body).toContain(
      "Les chercheurs ont documenté le premier cas confirmé d'empalement"
    );
    expect(frDispatch.body).toContain('interactions marines interspécifiques');
    expect(frDispatch.body).toContain('interaction avec un poisson-épée');
    expect(frDispatch.originalStudyTitle).toBe(candidate.originalStudyTitle);
    expect(frDispatch.translationKey).toBe(enDispatch.translationKey);
    expect(enDispatch.title).toBe(candidate.originalStudyTitle);
  });

  it('accepts peer-reviewed studies on Great Pelagics (swordfish, sailfish, bluefin tuna, manta ray)', () => {
    const swordfishWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W888',
      doi: 'https://doi.org/10.1093/icesjms/swordfish2026',
      title: 'Vertical migration and thermal ecology of swordfish (Xiphias gladius) in the Atlantic Ocean',
      publication_year: 2026,
      primary_location: { source: { display_name: 'ICES Journal of Marine Science' } },
      abstract_inverted_index: {
        Satellite: [0],
        telemetry: [1],
        tracks: [2],
        pelagic: [3],
        swordfish: [4],
        diving: [5],
        across: [6],
        oceanic: [7],
        'habitats.': [8],
      },
    });
    expect(swordfishWork).not.toBeNull();
    expect(swordfishWork!.speciesFr).toContain('espadon');
    expect(swordfishWork!.speciesEn).toContain('swordfish');

    const mantaWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W889',
      doi: 'https://doi.org/10.1007/manta2026',
      title: 'Conservation corridors for giant oceanic manta rays (Mobula birostris) across reef sanctuaries',
      publication_year: 2026,
      primary_location: { source: { display_name: 'Marine Ecology Progress Series' } },
      abstract_inverted_index: {
        Acoustic: [0],
        tracking: [1],
        reveals: [2],
        critical: [3],
        marine: [4],
        sanctuary: [5],
        habitats: [6],
        for: [7],
        manta: [8],
        'rays.': [9],
      },
    });
    expect(mantaWork).not.toBeNull();
    expect(mantaWork!.speciesFr).toContain('raie-manta-oceanique');
    expect(mantaWork!.speciesEn).toContain('giant-oceanic-manta-ray');
  });

  it('rejects ML metaheuristic optimization algorithms named after marine species (e.g. MRFO, Sailfish Optimizer)', () => {
    const mrfoWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W990',
      doi: 'https://doi.org/10.3390/biomimetics11010099',
      title:
        'SAINT-DeepFM with Diversity-Feedback-Tuned Gated Feature Fusion and Success-Adaptive Manta Ray Foraging Optimization for Pregnancy Status Classification on Tabular Data',
      publication_year: 2026,
      primary_location: { source: { display_name: 'Biomimetics' } },
      abstract_inverted_index: {
        Accurate: [0],
        classification: [1],
        of: [2],
        tabular: [3],
        data: [4],
        using: [5],
        manta: [6],
        ray: [7],
        foraging: [8],
        optimization: [9],
        improves: [10],
        'species': [11],
        'habitat.': [12],
      },
    });
    expect(mrfoWork).toBeNull();

    const sfoWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W991',
      doi: 'https://doi.org/10.1000/sfo2026',
      title: 'Improved Sailfish Optimizer for Cloud Computing Task Scheduling',
      publication_year: 2026,
      abstract_inverted_index: {
        A: [0],
        metaheuristic: [1],
        sailfish: [2],
        optimizer: [3],
        algorithm: [4],
        improves: [5],
        cloud: [6],
        population: [7],
        'convergence.': [8],
      },
    });
    expect(sfoWork).toBeNull();
  });

  it('rejects coastal hydrodynamics/civil engineering papers about geographic places containing Shark (e.g. Shark River Inlet)', () => {
    const inletWork = mapOpenAlexWorkToCandidate({
      id: 'https://openalex.org/W992',
      doi: 'https://doi.org/10.9753/icce.v39.sediment.125',
      title: 'TWO-DIMENSIONAL SIMULATION OF CHANNEL INFILLING AT SHARK RIVER INLET, NJ, UNDER COMBINED TIDES AND WAVES',
      publication_year: 2026,
      primary_location: { source: { display_name: 'Coastal Engineering Proceedings' } },
      abstract_inverted_index: {
        Tidal: [0],
        inlets: [1],
        in: [2],
        coastal: [3],
        marine: [4],
        waters: [5],
        experience: [6],
        sediment: [7],
        transport: [8],
        and: [9],
        channel: [10],
        'infilling.': [11],
      },
    });
    expect(inletWork).toBeNull();
  });

  it('selects active generateContent-capable Gemini Flash models in priority order', () => {
    const models = pickBestGeminiModels([
      { name: 'models/embedding-001', supportedGenerationMethods: ['embedContent'] },
      { name: 'models/gemini-2.0-flash-lite', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-3.5-flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-flash-latest', supportedGenerationMethods: ['generateContent'] },
    ]);
    expect(models[0]).toBe('gemini-flash-latest');
    expect(models).toContain('gemini-3.5-flash');
    expect(models).not.toContain('embedding-001');
  });

  it('weights title keywords above incidental abstract mentions when classifying study topics', () => {
    expect(
      detectTopic(
        'Functional Characterization of the U6-1 Promoter from Elephant Shark (Callorhinchus milii)',
        'Efficient shRNA expression for vector-mediated RNAi in fishes.'
      ).topic
    ).toBe('genetique');

    expect(
      detectTopic(
        'The age of aquariums: managing elasmobranch behaviour in a mixed-species habitat',
        'Because many species are endangered, optimizing animal welfare and behavior in managed care is essential.'
      ).topic
    ).toBe('comportement');

    expect(
      detectTopic(
        'Diet and stable isotopes reveal ontogenetic trophic patterns in Mediterranean smooth-hound sharks',
        'Dietary shifts inform conservation and ecosystem management.'
      ).topic
    ).toBe('ecologie');
  });
});
