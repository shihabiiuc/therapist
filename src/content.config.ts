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

export const collections = { services };
