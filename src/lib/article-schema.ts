import { z } from 'zod';
export { normalizeText, normalizeSearchText, tokenizeSearch, slugify } from './text';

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

export const speciesGroupValues = ['requins', 'pelagiques'] as const;

export type SpeciesGroup = (typeof speciesGroupValues)[number];

export const httpUrlSchema = z
  .string()
  .url()
  .refine((u) => /^https?:\/\//i.test(u), {
    message: 'URL must use http:// or https:// protocol',
  });

export const actualiteInputSchema = z
  .object({
    title: z.string().min(5),
    lang: z.enum(['fr', 'en']).default('fr'),
    translationKey: z.string().min(2).optional(),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date'),
    summary: z.string().min(10),
    sourceName: z.string().min(2),
    sourceUrl: httpUrlSchema,
    originalStudyTitle: z.string().min(4),
    studyYear: z.number().int().min(1900).max(2100),
    topic: z.enum(actualiteTopicValues),
    topicLabel: z.string().min(2),
    speciesSlugs: z.array(z.string().min(1)).default([]),
    readingTimeMinutes: z.number().int().min(1).max(60).default(4),
    author: z.string().min(2).optional(),
    heroImageUrl: httpUrlSchema.optional(),
    heroAlt: z.string().optional(),
    heroCredit: z.string().optional(),
    pipelineSource: z.enum(['editorial', 'automated']).default('automated'),
    body: z.string().min(20),
  })
  .transform((data) => ({
    ...data,
    author:
      data.author ?? (data.lang === 'en' ? 'PELAGOS Editorial' : 'Rédaction PELAGOS'),
  }));

export type ActualiteInput = z.output<typeof actualiteInputSchema>;
