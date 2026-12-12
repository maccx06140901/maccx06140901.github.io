import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Entries live in src/content/<collection>/<locale>/<slug>.md, so each entry id
 * is "<locale>/<slug>". Both locales of the same piece share the slug.
 * See src/lib/content.ts for helpers that split the id.
 */

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '{zh-tw,en}/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()),
      role: z.string(),
      team: z.boolean(),
      featured: z.boolean(),
      status: z.enum(['completed', 'in-progress']),
      cover: image(),
      /** Meaningful alt text for the cover, written in the entry's language. */
      coverAlt: z.string(),
      repo: z.url().optional(),
      demo: z.url().optional(),
    }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '{zh-tw,en}/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
