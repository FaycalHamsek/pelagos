import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  actualiteTopicValues,
  habitatCategoryValues,
  iucnCodeValues,
  speciesGroupValues,
} from './lib/article-schema';

const especes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/especes',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(['fr', 'en']),
      slug: z.string().min(2),
      translationKey: z.string().min(2),
      title: z.string().min(2),
      scientificName: z.string().min(2),
      order: z.string().min(2),
      family: z.string().min(2),
      speciesGroup: z.enum(speciesGroupValues).default('requins'),
      habitatCategory: z.enum(habitatCategoryValues),
      habitatLabel: z.string().min(2),
      iucnCode: z.enum(iucnCodeValues),
      iucnLabel: z.string().min(2),
      maxLengthMeters: z.number().positive(),
      maxLengthDisplay: z.string().min(2),
      maxDepthDisplay: z.string().min(2),
      lifespanDisplay: z.string().min(2),
      diet: z.string().min(2),
      distribution: z.string().min(2),
      author: z.string().min(2),
      readingTimeMinutes: z.number().int().positive(),
      excerpt: z.string().min(10),
      heroImage: image(),
      heroAlt: z.string().min(2),
      heroCredit: z.string().min(2),
      cardImage: image(),
      cardAlt: z.string().min(2),
      inlineImage: image().optional(),
      inlineAlt: z.string().optional(),
      inlineCaption: z.string().optional(),
      silhouetteKey: z.string().min(2),
      orderIndex: z.number().int().positive(),
      featured: z.boolean().default(false),
    }),
});

const dossiers = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/dossiers',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(['fr', 'en']),
      slug: z.string().min(2),
      translationKey: z.string().min(2),
      title: z.string().min(2),
      tag: z.string().min(2),
      isUrgent: z.boolean().default(false),
      subtitle: z.string().min(10),
      readingTimeMinutes: z.number().int().positive(),
      heroImage: image(),
      heroAlt: z.string().min(2),
      heroCredit: z.string().min(2),
      inlineImage: image().optional(),
      inlineAlt: z.string().optional(),
      inlineCaption: z.string().optional(),
      cta: z
        .object({
          heading: z.string(),
          body: z.string(),
          buttonLabel: z.string(),
          href: z
            .string()
            .url()
            .refine((u) => /^https?:\/\//i.test(u)),
        })
        .optional(),
      orderIndex: z.number().int().positive(),
    }),
});

const actualites = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/actualites',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(['fr', 'en']),
      slug: z.string().min(2),
      translationKey: z.string().min(2).optional(),
      title: z.string().min(5),
      publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      summary: z.string().min(10),
      sourceName: z.string().min(2),
      sourceUrl: z
        .string()
        .url()
        .refine((u) => /^https?:\/\//i.test(u)),
      originalStudyTitle: z.string().min(4),
      studyYear: z.number().int().min(1900).max(2100),
      topic: z.enum(actualiteTopicValues),
      topicLabel: z.string().min(2),
      speciesSlugs: z.array(z.string()).default([]),
      readingTimeMinutes: z.number().int().positive().default(4),
      author: z.string().default('Rédaction PELAGOS'),
      heroImage: image().optional(),
      heroImageUrl: z
        .string()
        .url()
        .refine((u) => /^https?:\/\//i.test(u))
        .optional(),
      heroAlt: z.string().optional(),
      heroCredit: z.string().optional(),
      pipelineSource: z.enum(['editorial', 'automated']).default('editorial'),
    }),
});

export const collections = { especes, dossiers, actualites };
