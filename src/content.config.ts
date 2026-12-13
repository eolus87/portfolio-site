// Defines what a "project" entry looks like. Every file in src/content/projects/*.md
// must have these fields at the top (between the --- lines), or the build fails
// with a message saying which field is wrong. That is the safety net.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),            // page title
    summary: z.string(),          // one or two sentences, shown on cards
    status: z.enum(["shipped", "in-progress", "in-design", "planned"]),
    group: z.enum(["Data to agents", "Local infrastructure", "Research and agents", "Software"]),
    featured: z.boolean().default(false), // true = shown big on the home page
    order: z.number().default(100),       // lower number = earlier in lists
    stack: z.string().optional(),         // one line, e.g. "Python · Playwright"
    repo: z.string().url().optional(),    // GitHub link
    demo: z.string().url().optional(),    // live demo link
    page: z.boolean().default(true),      // false = card only, no page of its own
  }),
});

export const collections = { projects };
