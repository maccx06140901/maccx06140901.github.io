import { getCollection, type CollectionEntry } from 'astro:content';
import { isLocale } from '../i18n/utils';
import type { Locale } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

/** Split an entry id "<locale>/<slug>" into its parts. */
export function splitId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  if (!isLocale(locale) || rest.length === 0) {
    throw new Error(`Content entry "${id}" must live in a locale folder (zh-tw/ or en/).`);
  }
  return { locale, slug: rest.join('/') };
}

export function getSlug(entry: { id: string }): string {
  return splitId(entry.id).slug;
}

/** Projects in one locale, newest first. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  const all = await getCollection('projects', (entry) => splitId(entry.id).locale === locale);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published posts (drafts only in `astro dev`), newest first. */
async function getAllPosts(): Promise<Post[]> {
  const all = await getCollection('blog', (entry) => import.meta.env.DEV || !entry.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** The blog list for one locale: its own posts, plus posts that exist only in the other locale. */
export async function getPostList(locale: Locale): Promise<Post[]> {
  const all = await getAllPosts();
  const own = new Set(all.filter((p) => splitId(p.id).locale === locale).map(getSlug));
  return all.filter((p) => splitId(p.id).locale === locale || !own.has(getSlug(p)));
}

/** Static paths for one locale's post pages, with whether the other locale has the same post. */
export async function getPostPaths(locale: Locale) {
  const all = await getAllPosts();
  const others = new Set(all.filter((p) => splitId(p.id).locale !== locale).map(getSlug));
  return all
    .filter((p) => splitId(p.id).locale === locale)
    .map((post) => ({ params: { slug: getSlug(post) }, props: { post, translated: others.has(getSlug(post)) } }));
}

/** Format a date as YYYY.MM.DD, the same in both locales. */
export function formatDay(date: Date): string {
  return `${formatMonth(date)}.${String(date.getUTCDate()).padStart(2, '0')}`;
}

/** Format a date as YYYY.MM, the same in both locales. */
export function formatMonth(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${date.getUTCFullYear()}.${month}`;
}
