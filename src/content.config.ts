import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Services collection.
 * Every Markdown file in src/content/services/ becomes:
 *   - a card on the /services/ page (no pagination: all services are shown)
 *   - an entry in the header's Services dropdown
 *   - its own detail page at /services/<file-name>/
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      /** Service name, used as the page heading and card title. */
      title: z.string(),
      /** One or two sentences shown on the service card and used as the meta description. */
      excerpt: z.string(),
      /** Card and header image. Path is relative to the Markdown file. */
      image: image(),
      /** Describe the image for screen readers. */
      imageAlt: z.string(),
      /** Lower numbers appear first. Services without an order are listed alphabetically at the end. */
      order: z.number().optional(),
      /** Optional custom <title> for SEO. Defaults to the title. */
      seoTitle: z.string().optional(),
      /** Optional custom meta description. Defaults to the excerpt. */
      seoDescription: z.string().optional(),
      /** Optional "Who it's for" bullet list shown in the sidebar. */
      helpsWith: z.array(z.string()).optional(),
      /** Session format, e.g. "50-minute sessions · In person & online". */
      format: z.string().optional(),
      /** Set to true to hide a service without deleting the file. */
      draft: z.boolean().default(false),
    }),
});

/**
 * Blog collection.
 * Every Markdown file in src/content/blog/ becomes a post at /blog/<file-name>/
 * and appears in the paginated blog archive (/blog/, /blog/2/, ...).
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Meta description for search engines and social sharing. */
      description: z.string(),
      /** Publish date, e.g. 2026-11-12. Newest posts are listed first. */
      pubDate: z.coerce.date(),
      /** Optional "last updated" date. */
      updatedDate: z.coerce.date().optional(),
      /** Featured image, shown on the archive card and at the top of the post. */
      image: image(),
      imageAlt: z.string(),
      /** Optional author name. Defaults to the therapist name in site.config.ts. */
      author: z.string().optional(),
      tags: z.array(z.string()).default([]),
      /** Set to true to hide a post without deleting it. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { services, blog };
