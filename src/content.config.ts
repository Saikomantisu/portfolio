import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { parse } from "yaml";

const inFileOrder = (text: string) =>
  (parse(text) as Record<string, unknown>[]).map((entry, position) => ({
    ...entry,
    position,
  }));

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const profile = defineCollection({
  loader: file("src/content/profile.yaml"),
  schema: z.object({
    name: z.string(),
    alternateName: z.string(),
    handle: z.string(),
    role: z.string(),
    company: z.object({
      name: z.string(),
      url: z.url(),
      summary: z.string(),
      stats: z
        .array(z.object({ value: z.coerce.string(), label: z.string() }))
        .default([]),
    }),
    timeZone: z.string(),
    github: z.string(),
    kofi: z.url(),
    intro: z.string(),
    usually: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: file("src/content/projects.yaml", { parser: inFileOrder }),
  schema: ({ image }) =>
    z.object({
      position: z.number(),
      description: z.string(),
      url: z.url(),
      source: z.url().optional(),
      year: z.number(),
      featured: z.boolean().default(false),
      image: image().optional(),
      alt: z.string().optional(),
    }),
});

const links = defineCollection({
  loader: file("src/content/links.yaml", { parser: inFileOrder }),
  schema: z.object({
    position: z.number(),
    url: z.string(),
  }),
});

export const collections = { blog, profile, projects, links };
