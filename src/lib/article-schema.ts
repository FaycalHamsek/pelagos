import { z } from 'zod';

export const actualiteTopicValues = [
  'biologie',
  'comportement',
  'conservation',
  'genetique',
  'ecologie',
] as const;

export type ActualiteTopic = (typeof actualiteTopicValues)[number];

export const habitatCategoryValues = [
  'pelagique',
  'benthique',
  'recifal',
  'profondes',
] as const;

export type HabitatCategory = (typeof habitatCategoryValues)[number];

export const iucnCodeValues = ['CR', 'EN', 'VU', 'NT', 'LC'] as const;

export type IucnCode = (typeof iucnCodeValues)[number];

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function slugify(text: string): string {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const actualiteInputSchema = z.object({
  title: z.string().min(5),
  lang: z.enum(['fr', 'en']).default('fr'),
  translationKey: z.string().min(2).optional(),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date'),
  summary: z.string().min(10),
  sourceName: z.string().min(2),
  sourceUrl: z.string().url(),
  originalStudyTitle: z.string().min(4),
  studyYear: z.number().int().min(1900).max(2100),
  topic: z.enum(actualiteTopicValues),
  topicLabel: z.string().min(2),
  speciesSlugs: z.array(z.string().min(1)).default([]),
  readingTimeMinutes: z.number().int().min(1).max(60).default(4),
  author: z.string().min(2).default('Rédaction PELAGOS'),
  heroImageUrl: z.string().url().optional(),
  heroAlt: z.string().optional(),
  heroCredit: z.string().optional(),
  pipelineSource: z.enum(['editorial', 'automated']).default('automated'),
  body: z.string().min(20),
});

export type ActualiteInput = z.infer<typeof actualiteInputSchema>;
