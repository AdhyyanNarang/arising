import { z, defineCollection } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string(),
    series: z.string().optional(),       // e.g. "Meditation"
    seriesNumber: z.number().optional(),  // e.g. 6
    description: z.string().optional(),
    hasViz: z.boolean().default(false),
  }),
});

export const collections = { posts };
