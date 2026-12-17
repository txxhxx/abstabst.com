import type { Metadata } from "next";
import type { Dictionary } from "@/dictionaries/en";
import { alternatesFor, htmlLang, localePath, locales, ogLocale, type Locale } from "@/lib/i18n";

/** Production origin. Every canonical, hreflang, OpenGraph and sitemap URL resolves against it. */
export const SITE_URL = "https://abstabst.com";

/** Absolute URL for a public path: `absoluteUrl("/kr/products")` → `https://abstabst.com/kr/products`. */
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Social share image (1200×630) for OpenGraph and Twitter, in every locale. */
const OG_IMAGE_PATH = "/brand/og-image.png";
/** Square logo (512×512) for the Organization's structured data. */
const LOGO_PATH = "/brand/abx-icon.png";

/**
 * Every indexable page, as an unprefixed site path. Feeds `sitemap.xml`; add new pages here.
 * `priority` is a hint only — Google ignores it, Bing and others may not.
 */
export const sitePages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/photostar", priority: 0.9 },
  { path: "/company", priority: 0.7 },
  { path: "/business", priority: 0.8 },
  { path: "/business/why-abx", priority: 0.8 },
  { path: "/business/ai-setup", priority: 0.7 },
  { path: "/business/ai-agents", priority: 0.7 },
  { path: "/business/apps", priority: 0.7 },
  { path: "/business/app-rescue", priority: 0.7 },
  { path: "/business/websites", priority: 0.7 },
  { path: "/business/web-services", priority: 0.7 },
  { path: "/business/pricing", priority: 0.7 },
  { path: "/business/contact", priority: 0.5 },
  { path: "/company/leadership", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

type PageSeo = {
  locale: Locale;
  t: Dictionary;
  /** Unprefixed site path, e.g. `/products`. */
  path: string;
  /** Page title; the root layout's template appends `· ABX Studio`. Omit for the site default. */
  title?: string;
  /** Use `title` verbatim, without the template (home page). */
  absoluteTitle?: boolean;
  description?: string;
};

/**
 * Per-page metadata: title, description, canonical + hreflang, and matching OpenGraph and
 * Twitter tags. Metadata merges shallowly, so a page that sets `openGraph` replaces the
 * layout's whole object — this rebuilds it in full, images included.
 */
export function pageMetadata({
  locale,
  t,
  path,
  title,
  absoluteTitle,
  description = t.meta.description,
}: PageSeo): Metadata {
  const siteName = t.meta.siteName;
  const fullTitle = !title ? t.meta.homeTitle : absoluteTitle ? title : `${title} · ${siteName}`;
  const url = localePath(locale, path);
  // A fixed file in `public/`: metadata image files under `app/[lang]` are served at an
  // internal path (`/-/…`), not at `/en/…` or `/kr/…`, so they cannot be linked reliably.
  const image = () => ({
    url: OG_IMAGE_PATH,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: t.meta.ogImageAlt,
  });

  return {
    title: !title ? { absolute: t.meta.homeTitle } : absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      url,
      siteName,
      title: fullTitle,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [image()],
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title: fullTitle,
      description,
      images: [image()],
    },
  };
}

/** Serialize JSON-LD for a `<script type="application/ld+json">`, escaping `<` against XSS. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * Other names people search for the studio by. "ABX" is the target brand query; the Korean
 * reading covers clients who type what they heard. The former name (Abstract / ABSTR) and the
 * domain word stay so existing links, cards and searches still resolve to the same entity.
 */
export const BRAND_ALIASES = ["ABX", "에이비엑스", "ABX 스튜디오", "Abstract", "ABSTR", "abstabst"];

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Official profiles of the company. Feeds the Organization's `sameAs` so search engines tie
 * these accounts to one entity. Add GitHub and LinkedIn here once they are live.
 */
export const SOCIAL_PROFILES = {
  x: "https://x.com/abstr01",
  googlePlay: "https://play.google.com/store/apps/developer?id=Abstract+Corp.",
} as const;

/** X handle for `twitter:site` / `twitter:creator`, derived from the profile URL. */
const X_HANDLE = `@${new URL(SOCIAL_PROFILES.x).pathname.slice(1)}`;

/** Site-wide structured data: the studio (Organization) and the site (WebSite). */
export function siteJsonLd(locale: Locale, t: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: t.meta.siteName,
        alternateName: BRAND_ALIASES,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(LOGO_PATH),
          width: 512,
          height: 512,
        },
        description: t.meta.description,
        slogan: t.meta.tagline,
        sameAs: Object.values(SOCIAL_PROFILES),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: t.meta.siteName,
        alternateName: BRAND_ALIASES,
        url: SITE_URL,
        description: t.meta.description,
        inLanguage: locales.map((l) => htmlLang[l]),
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** BreadcrumbList for a page, from the home page down. `trail` is `[label, unprefixed path][]`. */
export function breadcrumbJsonLd(locale: Locale, t: Dictionary, trail: [string, string][]) {
  const items: [string, string][] = [[t.meta.siteName, "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(localePath(locale, path)),
    })),
  };
}

/** Publisher reference for page-level entities (products, etc.). */
export const organizationRef = { "@id": ORG_ID };
