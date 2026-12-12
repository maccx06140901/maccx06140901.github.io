/**
 * Prefix an internal path with the configured `base`.
 * Every internal link and asset path must go through this helper.
 *
 * withBase('/projects/') -> '/projects/' (no base) or '/repo/projects/' (with base)
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Remove the configured `base` from a pathname (e.g. Astro.url.pathname). */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname;
}
