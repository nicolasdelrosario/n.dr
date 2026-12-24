import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    language: z.enum(['es', 'en']),
    alternate: z.string(),
    // Set to `false` in the frontmatter to hide an article.
    published: z.boolean().default(true),
  }),
});

export const collections = { blog };
