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
