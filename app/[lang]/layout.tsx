import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import { getI18n } from "@/dictionaries";
import { htmlLang, locales, ogLocale } from "@/lib/i18n";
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
  return {
    metadataBase: new URL("https://abstabst.com"),
    title: {
      default: t.meta.siteName,
      template: `%s · ${t.meta.siteName}`,
    },
    description: t.meta.description,
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      locale: ogLocale[locale],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale } = await getI18n();
  return (
    <html
      lang={htmlLang[locale]}
      className={`${inter.variable} ${notoKr.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
