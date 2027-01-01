import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";

import { experienceSchema, projectSchema, siteSchema } from "./lib/schemas";

const site = defineCollection({
  loader: glob({
    pattern: "site.json",
    base: "./src/content",
    generateId: () => "site",
  }),
  schema: siteSchema,
});

const experiences = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/experiences",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: experienceSchema,
});

const projects = defineCollection({
  loader: glob({
    pattern: "*.mdx",
    base: "./src/content/projects",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: projectSchema,
});

export const collections = { site, experiences, projects };
