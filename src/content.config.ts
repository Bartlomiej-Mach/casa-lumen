import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** One JSON file per apartment. The file name becomes the URL: a1.json -> /apartments/a1 */
const apartments = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/apartments' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.enum(['garden', 'terrace', 'penthouse']),
      status: z.enum(['available', 'reserved', 'sold']),
      floor: z.number().int().min(0),
      bedrooms: z.number().int().positive(),
      bathrooms: z.number().int().positive(),
      /** Interior, m² */
      area: z.number().positive(),
      /** Terrace or private garden, m² */
      outdoorArea: z.number().positive(),
      /** EUR */
      price: z.number().int().positive(),
      summary: z.string(),
      /** Optional until photos exist; pages show a labelled placeholder instead. */
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { apartments };
