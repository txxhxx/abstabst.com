import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getI18n } from "@/dictionaries";
import { JsonLd } from "@/components/json-ld";
import { htmlLang, locales } from "@/lib/i18n";
import { SITE_URL, pageMetadata, siteJsonLd } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Hangul fallback behind Inter. Not preloaded: browsers fetch its unicode-range slices only
// when a page actually shows Korean.
const notoKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  weight: ["300", "400", "500", "600"],
  preload: false,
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
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();
  return (
    <html
      lang={htmlLang[locale]}
      className={`${inter.variable} ${notoKr.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd(locale, t)} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
