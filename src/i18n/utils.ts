import { stripBase, withBase } from '../lib/paths';
import { defaultLocale, languages, ui, type Locale, type UiKey } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && value in languages;
}

/** Detect the locale from a URL (base-aware). `/en/...` is English, everything else zh-tw. */
export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = stripBase(url.pathname).split('/');
  return isLocale(first) ? first : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return function t(key: UiKey): string {
    return ui[locale][key] ?? ui[defaultLocale][key];
  };
}

/** Remove the locale prefix from a base-less pathname: `/en/projects/` -> `/projects/`. */
function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return `/${rest.join('/')}`;
  }
  return pathname;
}

/** The route without base and locale prefix, e.g. `/en/projects/foo/` -> `/projects/foo/`. */
export function getRoutePath(url: URL): string {
  return stripLocale(stripBase(url.pathname));
}

/** Build a localized, base-prefixed href: localizePath('/projects/', 'en') -> '/en/projects/'. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const localized = locale === defaultLocale ? clean : `/${locale}${clean}`;
  return withBase(localized);
}

/** The same page in another locale, for the language switcher and hreflang links. */
export function getAlternatePath(url: URL, target: Locale): string {
  return localizePath(getRoutePath(url), target);
}
