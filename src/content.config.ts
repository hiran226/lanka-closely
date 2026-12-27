import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entrySchema = z.object({
  number: z.number(),
  title: z.string(),
  native: z.string(),
  nativeLang: z.enum(['si', 'ta']),
  romanised: z.string(),
  kicker: z.string(),
  layer: z.enum(['Buddhist', 'Hindu', 'Muslim', 'Royal', 'Water', 'Colonial', 'Plantation']),
  period: z.string(),
  summary: z.string(),
  lookFor: z.array(z.string()),
  misreadings: z.array(z.object({ myth: z.string(), truth: z.string() })).default([]),
  places: z.array(
    z.object({
      placeSlug: z.string(),
      where: z.string(),
      note: z.string(),
      best: z.boolean().default(false),
    })
  ),
  respect: z.array(z.string()).default([]),
  sources: z.array(z.object({ label: z.string(), url: z.string().optional() })).default([]),
});
const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: entrySchema,
});
// Sinhala translations: same schema and file names; any detail without one falls back to English.
const entriesSi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/si/entries' }),
  schema: entrySchema,
});

const src = z.object({ label: z.string(), url: z.string().optional() });

const placeSchema = z.object({
  name: z.string(),
  nativeName: z.string(),
  region: z.enum(['Northern', 'North Central', 'North Western', 'Eastern', 'Central', 'Uva', 'Sabaragamuwa', 'Southern', 'Western']),
  lat: z.number(),
  lon: z.number(),
  kind: z.string(),
  layers: z.array(z.enum(['Buddhist', 'Hindu', 'Muslim', 'Christian', 'Royal', 'Water', 'Colonial', 'Plantation'])).default([]),
  period: z.string(),
  unesco: z.boolean().default(false),
  blurb: z.string(),
  photo: z.string().optional(),
  highlights: z.array(z.string()).default([]),
  tips: z.array(z.string()).default([]),
  sources: z.array(src).default([]),
});
const places = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/places' }),
  schema: placeSchema,
});
const placesSi = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/si/places' }),
  schema: placeSchema,
});

export const collections = { entries, places, entriesSi, placesSi };
