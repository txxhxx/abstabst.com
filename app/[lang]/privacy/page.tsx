import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacyPolicy } from "@/content/legal";
import { getI18n } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const doc = privacyPolicy[locale];
  return pageMetadata({
    locale,
    t,
    path: "/privacy",
    title: doc.title,
    description: doc.metaDescription,
  });
}

export default async function PrivacyPage() {
  const { locale, t } = await getI18n();
  return (
    <LegalPage
      doc={privacyPolicy[locale]}
      path="/privacy"
      related={{ label: t.legal.terms, path: "/terms" }}
    />
  );
}
