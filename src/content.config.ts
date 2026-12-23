import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/articles";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  // Alexipedia front matter: title, slug, author, date, publish, tags
  // (plus optional description). AstroPaper's own field names (pubDatetime,
  // draft, ...) still work too.
  schema: ({ image }) =>
    z
      .object({
        author: z.string().default(config.site.author),
        // Alexipedia's names
        date: z.coerce.date().optional(),
        publish: z.boolean().optional(),
        slug: z.string().optional(),
        // AstroPaper's names
        pubDatetime: z.coerce.date().optional(),
        modDatetime: z.coerce.date().optional().nullable(),
        title: z.string(),
        featured: z.boolean().optional(),
        draft: z.boolean().optional(),
        tags: z.array(z.string()).default(["others"]),
        ogImage: image().or(z.string()).optional(),
        description: z.string().optional(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        hideToc: z.boolean().optional(),
        // This article's "call to support" line (see src/custom/support.config.ts).
        support: z.string().optional(),
        // Lets one article turn its comment box off.
        comments: z.boolean().default(true),
        // An empty value means "not set", so the site timezone applies.
        timezone: z
          .string()
          .optional()
          .transform(tz => tz || undefined),
      })
      .refine(d => d.pubDatetime ?? d.date, {
        message: "Add a `date:` to the front matter",
      })
      .transform(d => ({
        ...d,
        pubDatetime: (d.pubDatetime ?? d.date) as Date,
        // Only articles with `publish: true` go on the site.
        draft: d.draft ?? d.publish !== true,
      })),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
