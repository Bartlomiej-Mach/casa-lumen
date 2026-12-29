import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { apartmentTypes } from './config/apartments';

/** One JSON file per apartment. The file name is its number and the URL: 101.json -> /apartments/101 */
const apartments = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/apartments' }),
  schema: ({ image }) =>
    z.object({
      type: z.enum(apartmentTypes),
      block: z.enum(['A', 'B', 'C']),
      /** 0 is the ground floor. */
      floor: z.number().int().min(0),
      bedrooms: z.number().int().positive(),
      bathrooms: z.number().int().positive(),
      /** Interior, m² */
      area: z.number().positive(),
      /** Terrace or private garden, m² */
      outdoorArea: z.number().positive(),
      /** EUR */
      price: z.number().int().positive(),
      /** Quarter in which the keys are handed over. */
      ready: z.string(),
      summary: z.string(),
      /** Floor plan seen from above, on a transparent background. */
      plan: image(),
      /** Shown under the plan, in this order. */
      photos: z.array(z.object({ src: image(), alt: z.string() })).min(1),
    }),
});

export const collections = { apartments };
