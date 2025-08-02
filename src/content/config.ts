import { defineCollection, z } from "astro:content";

const books = defineCollection({
  schema: z.object({
    title: z.string(),
    series: z.string().optional(),
    date: z.date(),
    summary: z.string(),
    tags: z.array(z.string()),
    warnings: z.array(z.string()).optional(),
    cover: z.string(), 
    link: z.string().optional(),
    buyLinks: z.array(z.object({
      name: z.string(),
      url: z.string().url(),
    })).optional(),
  }),
});

export const collections = {
  books,
};