import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // film = قراءة سينمائية، book = مراجعة كتاب، idea = أفكار، cross = تقاطعات
    type: z.enum(['film', 'book', 'idea', 'cross']),
    date: z.coerce.date(),
    excerpt: z.string(),
    tags: z.array(z.string()).default([]),
    by: z.string().optional(),
    orig: z.string().optional(),
    year: z.number().optional(),
    length: z.string().optional(),
    country: z.string().optional(),
    stars: z.number().int().min(1).max(5).optional(),
    verdict: z.string().optional(),
    spoiler: z.string().optional(),
    // صورة حقيقية في public/covers، وإلا يُرسم غلاف من art
    cover: z.string().optional(),
    art: z
      .object({
        bg: z.string().default('#7d0f22'),
        fg: z.string().default('#e8c547'),
        motif: z.enum(['zone', 'lines', 'nile', 'dogs', 'split', 'sun']).default('sun'),
      })
      .optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
