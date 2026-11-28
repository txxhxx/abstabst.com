import type { MetadataRoute } from "next";
import { htmlLang, localePath, locales } from "@/lib/i18n";
import { absoluteUrl, sitePages } from "@/lib/seo";

/**
 * One entry per page per locale, each listing every language version (hreflang) so Google
 * links `/products` and `/kr/products` as translations of one page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(
      locales.map((l) => [htmlLang[l], absoluteUrl(localePath(l, path))]),
    );
    return locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
