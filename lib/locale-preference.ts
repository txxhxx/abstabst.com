import { htmlLang, locales, type Locale } from "@/lib/i18n";

/**
 * Language suggestion ("View this page in Korean?"). Never redirects: `proxy.ts` detects the
 * visitor's preferred language and the banner (`components/language-suggestion.tsx`) offers
 * the matching version of the page. Safe to import from Client Components.
 */

/**
 * The visitor's own choice of locale, saved when they follow or dismiss the suggestion or use
 * the language switch. Once set, it outranks detection and the suggestion is never shown again.
 */
export const LOCALE_CHOICE_COOKIE = "abx-locale";
/** One year, in seconds. */
export const LOCALE_CHOICE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * The locale `proxy.ts` matched from `Accept-Language`, or `none` when the visitor prefers no
 * supported language. Not set for crawlers, so its absence also turns the suggestion off.
 */
export const LOCALE_HINT_COOKIE = "abx-locale-hint";
export const NO_MATCH = "none";

/**
 * Language tags from an `Accept-Language` header, most preferred first, ordered by q-value
 * (ties keep header order). Tags with `q=0` and the `*` wildcard are dropped.
 */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      return { tag: tag.trim(), q: Number.isFinite(q) ? q : 0, index };
    })
    .filter(({ tag, q }) => tag && tag !== "*" && q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map(({ tag }) => tag);
}

/**
 * The first supported locale among language tags, matched on the base language:
 * `["fr-FR", "ko-KR", "en"]` → `kr`. `null` when none is supported.
 */
export function matchLocale(tags: readonly string[]): Locale | null {
  for (const tag of tags) {
    const base = tag.toLowerCase().split("-")[0];
    const match = locales.find((l) => htmlLang[l].split("-")[0] === base);
    if (match) return match;
  }
  return null;
}
