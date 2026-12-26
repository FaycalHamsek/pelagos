import type { ActualiteTopic } from './article-schema';

export const ALL_DISPATCH_MEDIA_KEYS = [
  'great-white',
  'hammerhead',
  'whale-shark',
  'tiger-shark',
  'nurse-shark',
  'greenland-shark',
  'shortfin-mako',
  'blacktip-reef',
  'zebra-shark',
  'goblin-shark',
  'thresher-shark',
  'blue-shark',
  'bull-shark',
  'basking-shark',
  'swordfish',
  'sailfish',
  'bluefin-tuna',
  'manta-ray',
  'whale-shark-detail',
  'hammerhead-detail',
  'conservation',
  'biology',
  'biology-gills',
  'reef',
  'myths',
  'oceanic-whitetip',
  'grey-reef-shark',
  'lemon-shark',
  'silvertip-shark',
  'sand-tiger-shark',
  'leopard-shark',
  'elephant-shark',
  'caribbean-reef-shark',
  'catshark',
  'spotted-eagle-ray',
  'silky-shark',
  'aquarium-sandbar',
  'dusky-shark',
  'bamboo-shark',
  'smooth-hound',
  'wobbegong-shark',
  'yellowfin-tuna',
  'blue-marlin',
] as const;

export type DispatchMediaKey = (typeof ALL_DISPATCH_MEDIA_KEYS)[number];

export interface ResolveDispatchMediaOptions {
  seed?: string;
  contextText?: string;
}

export interface DispatchMediaFeedItem {
  id: string;
  speciesSlugs: readonly string[];
  topic: ActualiteTopic;
  seed?: string;
  contextText?: string;
}

export interface SortableDispatchItem {
  publishedAt: string;
  translationKey?: string;
  slug?: string;
  id?: string;
}

const SPECIES_SLUG_TO_MEDIA: Record<string, DispatchMediaKey> = {
  'grand-requin-blanc': 'great-white',
  'great-white-shark': 'great-white',
  'requin-marteau-halicorne': 'hammerhead',
  'scalloped-hammerhead': 'hammerhead',
  'requin-baleine': 'whale-shark',
  'whale-shark': 'whale-shark',
  'requin-tigre': 'tiger-shark',
  'tiger-shark': 'tiger-shark',
  'requin-nourrice': 'nurse-shark',
  'nurse-shark': 'nurse-shark',
  'requin-du-groenland': 'greenland-shark',
  'greenland-shark': 'greenland-shark',
  'requin-mako': 'shortfin-mako',
  'shortfin-mako': 'shortfin-mako',
  'requin-pointes-noires': 'blacktip-reef',
  'blacktip-reef-shark': 'blacktip-reef',
  'requin-zebre': 'zebra-shark',
  'zebra-shark': 'zebra-shark',
  'requin-lutin': 'goblin-shark',
  'goblin-shark': 'goblin-shark',
  'requin-renard-pelagique': 'thresher-shark',
  'pelagic-thresher-shark': 'thresher-shark',
  'requin-peau-bleue': 'blue-shark',
  'blue-shark': 'blue-shark',
  'requin-bouledogue': 'bull-shark',
  'bull-shark': 'bull-shark',
  'requin-pelerin': 'basking-shark',
  'basking-shark': 'basking-shark',
  espadon: 'swordfish',
  swordfish: 'swordfish',
  'voilier-indo-pacifique': 'sailfish',
  'indo-pacific-sailfish': 'sailfish',
  'thon-rouge-atlantique': 'bluefin-tuna',
  'atlantic-bluefin-tuna': 'bluefin-tuna',
  'raie-manta-oceanique': 'manta-ray',
  'giant-oceanic-manta-ray': 'manta-ray',
  'requin-longimane': 'oceanic-whitetip',
  'oceanic-whitetip-shark': 'oceanic-whitetip',
  'requin-citron': 'lemon-shark',
  'lemon-shark': 'lemon-shark',
  'requin-leopard': 'leopard-shark',
  'leopard-shark': 'leopard-shark',
  'makaire-bleu': 'blue-marlin',
  'atlantic-blue-marlin': 'blue-marlin',
  'thon-albacore': 'yellowfin-tuna',
  'yellowfin-tuna': 'yellowfin-tuna',
  'raie-leopard': 'spotted-eagle-ray',
  'spotted-eagle-ray': 'spotted-eagle-ray',
};

/**
 * Alternate visuals for encyclopedia species that frequently appear in multiple
 * studies back-to-back, preserving strong taxonomic or ecological proximity.
 */
const SPECIES_COMPANION_MEDIA: Partial<Record<DispatchMediaKey, readonly DispatchMediaKey[]>> = {
  'whale-shark': ['whale-shark-detail', 'basking-shark'],
  hammerhead: ['hammerhead-detail', 'silky-shark'],
  'tiger-shark': ['lemon-shark', 'dusky-shark', 'bull-shark'],
  'greenland-shark': ['goblin-shark', 'catshark'],
  'great-white': ['shortfin-mako', 'dusky-shark'],
  'bluefin-tuna': ['yellowfin-tuna', 'blue-marlin'],
  'blacktip-reef': ['grey-reef-shark', 'caribbean-reef-shark'],
  'nurse-shark': ['bamboo-shark', 'wobbegong-shark'],
};

const CONTEXT_KEYWORD_RULES: ReadonlyArray<{
  pattern: RegExp;
  keys: readonly DispatchMediaKey[];
}> = [
  {
    pattern: /\b(elephant\s+shark|callorhinchus|ghostshark|chimaera|chimere|requin[\s-]elephant)\b/i,
    keys: ['elephant-shark', 'catshark'],
  },
  {
    pattern: /\b(epaulette|hemiscyllium|bamboo\s+shark|chiloscyllium|requin[\s-]chabot|requin[\s-]bambou)\b/i,
    keys: ['bamboo-shark', 'wobbegong-shark', 'nurse-shark'],
  },
  {
    pattern: /\b(aquarium|aquariums|captive|managed\s+care|mixed[\s-]species\s+habitat|exhibit)\b/i,
    keys: ['aquarium-sandbar', 'sand-tiger-shark', 'catshark'],
  },
  {
    pattern: /\b(smooth[\s-]?hound|mustelus|emissole|triakis|leopard\s+shark|houndshark)\b/i,
    keys: ['smooth-hound', 'leopard-shark', 'catshark'],
  },
  {
    pattern: /\b(billfish|marlin|makaira|istiophorus|xiphias|swordfish|espadon|voilier)\b/i,
    keys: ['blue-marlin', 'swordfish', 'sailfish'],
  },
  {
    pattern: /\b(yellowfin|thunnus|bluefin|tuna|thon)\b/i,
    keys: ['yellowfin-tuna', 'bluefin-tuna'],
  },
  {
    pattern: /\b(coral\s+reefs?|mesopredators?|reefs?|recifs?|lagoons?|lagons?)\b/i,
    keys: ['grey-reef-shark', 'caribbean-reef-shark', 'silvertip-shark', 'reef', 'blacktip-reef'],
  },
  {
    pattern: /\b(eagle\s+ray|aetobatus|stingray|batoid|sharks\s+and\s+rays|requins\s+et\s+(?:aux\s+)?raies)\b/i,
    keys: ['spotted-eagle-ray', 'manta-ray', 'smooth-hound'],
  },
  {
    pattern: /\b(denticles?|epidermis|mucosal?|dermal|gills?|branchies?)\b/i,
    keys: ['biology-gills', 'catshark', 'biology', 'sand-tiger-shark'],
  },
  {
    pattern: /\b(catshark|scyliorhinus|dogfish|squalus|roussette|aiguillat)\b/i,
    keys: ['catshark', 'smooth-hound'],
  },
  {
    pattern: /\b(wobbegong|orectolobus|carpet\s+shark|kelp|benthic)\b/i,
    keys: ['wobbegong-shark', 'leopard-shark', 'bamboo-shark'],
  },
  {
    pattern: /\b(oceanic|pelagic|pelagique|high\s+seas|open\s+ocean|silky\s+shark|whitetip)\b/i,
    keys: ['oceanic-whitetip', 'silky-shark', 'dusky-shark', 'blue-shark', 'shortfin-mako'],
  },
  {
    pattern: /\b(fisheries|fishery|landing\s+records?|market|marche|bycatch|prohibition|traceability|tunisia|mexico|pecherie|peche)\b/i,
    keys: ['oceanic-whitetip', 'spotted-eagle-ray', 'silky-shark', 'dusky-shark', 'conservation', 'lemon-shark'],
  },
  {
    pattern: /\b(barcoding|edna|dna|genome|genomic|metabarcoding|isotopes?|promoter|cloacal|sequenc\w*)\b/i,
    keys: ['catshark', 'smooth-hound', 'biology-gills', 'elephant-shark', 'leopard-shark', 'dusky-shark'],
  },
  {
    pattern: /\b(biopsy|tagging|telemetry|tourism|feeding\s+site|behavioural|behavioral)\b/i,
    keys: ['lemon-shark', 'sand-tiger-shark', 'silvertip-shark', 'myths', 'aquarium-sandbar'],
  },
];

const TOPIC_MEDIA_POOLS: Record<ActualiteTopic, readonly DispatchMediaKey[]> = {
  conservation: [
    'conservation',
    'oceanic-whitetip',
    'silky-shark',
    'spotted-eagle-ray',
    'caribbean-reef-shark',
    'lemon-shark',
    'sand-tiger-shark',
    'dusky-shark',
  ],
  genetique: [
    'biology-gills',
    'catshark',
    'elephant-shark',
    'smooth-hound',
    'leopard-shark',
    'bamboo-shark',
    'biology',
    'wobbegong-shark',
  ],
  ecologie: [
    'reef',
    'grey-reef-shark',
    'silvertip-shark',
    'leopard-shark',
    'spotted-eagle-ray',
    'caribbean-reef-shark',
    'yellowfin-tuna',
    'blue-marlin',
  ],
  comportement: [
    'myths',
    'lemon-shark',
    'aquarium-sandbar',
    'sand-tiger-shark',
    'silvertip-shark',
    'hammerhead-detail',
    'grey-reef-shark',
    'dusky-shark',
  ],
  biologie: [
    'biology',
    'bamboo-shark',
    'wobbegong-shark',
    'catshark',
    'biology-gills',
    'whale-shark-detail',
    'smooth-hound',
    'elephant-shark',
  ],
};

function normalizeContext(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function rotatePool<T>(pool: readonly T[], offset: number): T[] {
  if (pool.length <= 1) return [...pool];
  const start = ((offset % pool.length) + pool.length) % pool.length;
  return [...pool.slice(start), ...pool.slice(0, start)];
}

function appendUnique(target: DispatchMediaKey[], keys: readonly DispatchMediaKey[]): void {
  for (const key of keys) {
    if (!target.includes(key)) {
      target.push(key);
    }
  }
}

export function buildDispatchMediaCandidates(
  speciesSlugs: readonly string[],
  topic: ActualiteTopic,
  options?: ResolveDispatchMediaOptions
): DispatchMediaKey[] {
  const candidates: DispatchMediaKey[] = [];
  const primarySpecies: DispatchMediaKey[] = [];

  for (const slug of speciesSlugs) {
    const matched = SPECIES_SLUG_TO_MEDIA[slug];
    if (matched && !primarySpecies.includes(matched)) {
      primarySpecies.push(matched);
    }
  }

  // 1. Direct tagged encyclopedia species
  appendUnique(candidates, primarySpecies);

  // 2. Context-aware biological / habitat cues from study title & text
  if (options?.contextText) {
    const normalized = normalizeContext(options.contextText);
    for (const rule of CONTEXT_KEYWORD_RULES) {
      if (rule.pattern.test(normalized)) {
        appendUnique(candidates, rule.keys);
      }
    }
  }

  // 3. Taxonomic companions for tagged species (for feed anti-repetition)
  for (const sp of primarySpecies) {
    const companions = SPECIES_COMPANION_MEDIA[sp];
    if (companions) {
      appendUnique(candidates, companions);
    }
  }

  // 4. Multi-photo topic pool (deterministically rotated when a seed is provided)
  const topicPool = TOPIC_MEDIA_POOLS[topic] ?? TOPIC_MEDIA_POOLS.biologie;
  const seedHash = options?.seed ? hashSeed(options.seed) : 0;
  const rotatedTopicPool = options?.seed ? rotatePool(topicPool, seedHash) : [...topicPool];
  appendUnique(candidates, rotatedTopicPool);

  // 5. Full library fallback (deterministically rotated) so large feeds never stall
  const rotatedAll = options?.seed
    ? rotatePool(ALL_DISPATCH_MEDIA_KEYS, seedHash)
    : [...ALL_DISPATCH_MEDIA_KEYS];
  appendUnique(candidates, rotatedAll);

  return candidates;
}

export function resolveDispatchMediaKey(
  speciesSlugs: readonly string[],
  topic: ActualiteTopic,
  options?: ResolveDispatchMediaOptions
): DispatchMediaKey {
  const candidates = buildDispatchMediaCandidates(speciesSlugs, topic, options);
  return candidates[0] ?? 'biology';
}

export function sortDispatchesDeterministically<T extends SortableDispatchItem>(
  items: readonly T[]
): T[] {
  return [...items].sort((a, b) => {
    const byDate = b.publishedAt.localeCompare(a.publishedAt);
    if (byDate !== 0) return byDate;
    const keyA = a.translationKey || a.slug || a.id || '';
    const keyB = b.translationKey || b.slug || b.id || '';
    return keyA.localeCompare(keyB);
  });
}

/**
 * Assigns a cover visual to every dispatch in a sorted feed so that:
 * - Each article gets its highest-priority biologically relevant candidate not yet used.
 * - If the feed exceeds the total library size, reuse prefers the least-recently-used
 *   relevant candidate and never repeats the immediately preceding article's image.
 */
export function assignDispatchMediaKeys(
  items: readonly DispatchMediaFeedItem[]
): Map<string, DispatchMediaKey> {
  const assigned = new Map<string, DispatchMediaKey>();
  const lastUsedAt = new Map<DispatchMediaKey, number>();
  let previousKey: DispatchMediaKey | null = null;

  items.forEach((item, index) => {
    const candidates = buildDispatchMediaCandidates(item.speciesSlugs, item.topic, {
      seed: item.seed,
      contextText: item.contextText,
    });

    // First preference: highest-priority candidate never used yet in this feed
    let chosen = candidates.find((key) => !lastUsedAt.has(key));

    // Second preference (for feeds > 43 items): least-recently-used candidate, never repeating previous
    if (!chosen) {
      let bestKey: DispatchMediaKey = candidates[0];
      let oldestIndex = Number.POSITIVE_INFINITY;
      for (const key of candidates) {
        if (key === previousKey) continue;
        const usedIdx = lastUsedAt.get(key) ?? -1;
        if (usedIdx < oldestIndex) {
          oldestIndex = usedIdx;
          bestKey = key;
        }
      }
      chosen = bestKey;
    }

    assigned.set(item.id, chosen);
    lastUsedAt.set(chosen, index);
    previousKey = chosen;
  });

  return assigned;
}
