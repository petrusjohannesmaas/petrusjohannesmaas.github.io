import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const documentation = defineCollection({
  // The `slug` field in each file's frontmatter becomes the entry id.
  loader: glob({ pattern: '*.md', base: './src/content/documentation' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    author: z.string().optional(),
  }),
});

export const collections = { documentation };
