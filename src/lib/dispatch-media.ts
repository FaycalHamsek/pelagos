import type { ActualiteTopic } from './article-schema';

export type DispatchMediaKey =
  | 'great-white'
  | 'hammerhead'
  | 'whale-shark'
  | 'tiger-shark'
  | 'nurse-shark'
  | 'greenland-shark'
  | 'shortfin-mako'
  | 'blacktip-reef'
  | 'zebra-shark'
  | 'goblin-shark'
  | 'thresher-shark'
  | 'blue-shark'
  | 'bull-shark'
  | 'basking-shark'
  | 'swordfish'
  | 'sailfish'
  | 'bluefin-tuna'
  | 'manta-ray'
  | 'conservation'
  | 'biology'
  | 'biology-gills'
  | 'reef'
  | 'myths';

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
};

const TOPIC_TO_MEDIA: Record<ActualiteTopic, DispatchMediaKey> = {
  conservation: 'conservation',
  genetique: 'biology-gills',
  ecologie: 'reef',
  comportement: 'myths',
  biologie: 'biology',
};

export function resolveDispatchMediaKey(
  speciesSlugs: readonly string[],
  topic: ActualiteTopic
): DispatchMediaKey {
  for (const slug of speciesSlugs) {
    const matched = SPECIES_SLUG_TO_MEDIA[slug];
    if (matched) return matched;
  }
  return TOPIC_TO_MEDIA[topic] ?? 'biology';
}
