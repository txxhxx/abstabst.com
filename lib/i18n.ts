/**
 * Locales live in the first URL segment (`app/[lang]`). English is the default and has no
 * prefix in the browser — `proxy.ts` rewrites `/products` to `/en/products` — while Korean
 * is served under `/kr`.
 *
 * Safe to import from Client Components (no server-only APIs here).
 */
export const locales = ["en", "kr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** BCP 47 tag for `<html lang>`, hreflang and OpenGraph. The URL segment `kr` is Korean (`ko`). */
export const htmlLang: Record<Locale, string> = { en: "en", kr: "ko" };
export const ogLocale: Record<Locale, string> = { en: "en_US", kr: "ko_KR" };

/**
 * Public URL for a site path in a locale: `localePath("kr", "/products")` → `/kr/products`.
 * Hash-only and external links pass through unchanged.
 */
export function localePath(lang: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * Strip a locale prefix from a pathname: `/kr/products` → `/products`.
 * Also strips the default locale: during server rendering `usePathname()` returns the path
 * `proxy.ts` rewrote to (`/en/products`), while the browser shows `/products`. Both must
 * yield the same site path, or links built from it would read `/kr/en/products`.
 */
export function stripLocale(pathname: string): string {
  for (const l of locales) {
    if (pathname === `/${l}`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

/** `alternates` metadata for a site path: canonical URL in `locale`, plus hreflang links. */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [htmlLang[l], localePath(l, path)])),
      "x-default": localePath(defaultLocale, path),
    },
  };
}
