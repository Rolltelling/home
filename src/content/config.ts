// @ts-ignore
import { defineCollection, z } from 'astro:content';

const home = defineCollection({
  schema: z.object({
    content: z.string().optional(),
  }),
});

const faq = defineCollection({
  schema: z.object({
    content: z.string().optional(),
  }),
});

const tworczosc = defineCollection({
  schema: z.object({
    content: z.string().optional(),
  }),
});

export const collections = { home, faq, tworczosc };
