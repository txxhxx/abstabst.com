import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { getI18n } from "@/dictionaries";
import { JsonLd } from "@/components/json-ld";
import { LanguageSuggestion } from "@/components/language-suggestion";
import { suggestionCopy } from "@/dictionaries/languages";
import { htmlLang, locales } from "@/lib/i18n";
import { SITE_URL, pageMetadata, siteJsonLd } from "@/lib/seo";
import "../globals.css";

// ABX BI typefaces (SIL OFL). Archivo is variable on weight and width; the wordmark itself is
// an outlined SVG, so the type only carries copy.
const archivo = localFont({
  variable: "--font-archivo",
  src: "../fonts/Archivo-Variable-Latin.woff2",
  weight: "100 900",
  display: "swap",
});

// Hangul behind Archivo. Limited to Hangul code points and not preloaded, so English pages
// never download it. Every weight the copy uses (400, 500, 700, 800) is loaded, so Hangul
// matches the Archivo weight beside it instead of falling back to the nearest face; the
// browser fetches a face only when a page renders Hangul at that weight.
const pretendard = localFont({
  variable: "--font-pretendard",
  src: [
    { path: "../fonts/Pretendard-Regular.woff2", weight: "400" },
    { path: "../fonts/Pretendard-Medium.woff2", weight: "500" },
    { path: "../fonts/Pretendard-Bold.woff2", weight: "700" },
    { path: "../fonts/Pretendard-ExtraBold.woff2", weight: "800" },
  ],
  preload: false,
  display: "swap",
  declarations: [
    { prop: "unicode-range", value: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF" },
  ],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const siteName = t.meta.siteName;
  // Site defaults; each page sets its own title, description, canonical and OpenGraph via
  // `pageMetadata` (lib/seo.ts). No canonical or og:url here, so a page that forgets them
  // (or a 404) never claims to be the home page.
  const { description, openGraph, twitter } = pageMetadata({ locale, t, path: "/" });
  return {
    description,
    openGraph: { ...openGraph, url: undefined },
    twitter,
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.homeTitle,
      template: `%s · ${siteName}`,
    },
    applicationName: siteName,
    authors: [{ name: siteName, url: SITE_URL }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
    formatDetection: { email: false, address: false, telephone: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    // Search Console / Naver Search Advisor ownership tokens, set per deployment.
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      other: process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION
        ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION }
        : undefined,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f9fafb",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();
  return (
    <html
      lang={htmlLang[locale]}
      className={`${archivo.variable} ${pretendard.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd(locale, t)} />
        {/* Reads the pathname; Suspense keeps dynamic routes prerenderable. Renders nothing on the server. */}
        <Suspense fallback={null}>
          <LanguageSuggestion current={locale} copy={suggestionCopy} />
        </Suspense>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
