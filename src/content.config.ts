import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const modificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  category: z.enum([
    'engine',
    'drivetrain',
    'wheels-tyres',
    'suspension-brakes',
    'exterior',
    'interior',
  ]),
  brand: z.string(),
  model: z.string(),
  installationDate: z.string(),
  installationMileage: z.number(),
  status: z.string(),
  description: z.string(),
  whyInstalled: z.string(),
  installationNotes: z.string().optional(),
  experience: z.string(),
  longTermObservations: z.string().optional(),
  verdict: z.string(),
  specifications: z.array(z.object({ label: z.string(), value: z.string() })),
  images: z.array(z.string()),
  productUrl: z.string().url().optional(),
});

const journalSchema = z.object({
  title: z.string(),
  slug: z.string(),
  pubDate: z.coerce.date(),
  description: z.string(),
  featuredImage: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  relatedMods: z.array(z.string()).default([]),
});

export const collections = {
  modifications: defineCollection({
    loader: file('src/content/modifications.json'),
    schema: modificationSchema,
  }),
  journal: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
    schema: journalSchema,
  }),
};
