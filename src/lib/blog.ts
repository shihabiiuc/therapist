import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../site.config';

export type Post = CollectionEntry<'blog'>;

/** All published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

/** Markdown body as plain text (no images, headings markers, links or emphasis). */
function plainText(markdown = ''): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links
    .replace(/^#{1,6}\s+.*$/gm, ' ') // headings
    .replace(/^\s*[-*+]\s+/gm, '') // list markers
    .replace(/^\s*\d+\.\s+/gm, '') // numbered lists
    .replace(/[*_`>~]/g, '') // emphasis, code, quotes
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first N words of a post (default from site.config.ts), for archive cards. */
export function excerpt(post: Post, words = siteConfig.blog.excerptWords): string {
  const all = plainText(post.body).split(' ');
  return all.length > words ? `${all.slice(0, words).join(' ')}…` : all.join(' ');
}

/** Estimated reading time in minutes (about 220 words per minute). */
export function readingTime(post: Post): number {
  return Math.max(1, Math.round(plainText(post.body).split(' ').length / 220));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString(siteConfig.locale.replace('_', '-'), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
