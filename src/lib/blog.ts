import { getCollection, type CollectionEntry } from 'astro:content';
import { paths, type Locale } from '../data/content';

export type Post = CollectionEntry<'blog'>;

const WORDS_PER_MINUTE = 220;
const dateLocale: Record<Locale, string> = { es: 'es-PE', en: 'en-US' };

/** Published posts for a locale, newest first. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.language === locale && data.published);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postSlug = (post: Post) => post.id.split('/').pop() ?? post.id;

export const postPath = (post: Post) => `${paths[post.data.language].blog}${postSlug(post)}/`;

export const formatDate = (date: Date, locale: Locale) =>
  date.toLocaleDateString(dateLocale[locale], { dateStyle: 'long', timeZone: 'UTC' });

export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));
