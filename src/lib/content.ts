import { getCollection, type CollectionEntry } from 'astro:content';
import { isLocale } from '../i18n/utils';
import type { Locale } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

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

/** Format a date as YYYY.MM, the same in both locales. */
export function formatMonth(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${date.getUTCFullYear()}.${month}`;
}
