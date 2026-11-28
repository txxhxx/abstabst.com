import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsOfUse } from "@/content/legal";
import { getI18n } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const doc = termsOfUse[locale];
  return pageMetadata({
    locale,
    t,
    path: "/terms",
    title: doc.title,
    description: doc.metaDescription,
  });
}

export default async function TermsPage() {
  const { locale, t } = await getI18n();
  return (
    <LegalPage
      doc={termsOfUse[locale]}
      path="/terms"
      related={{ label: t.legal.privacy, path: "/privacy" }}
    />
  );
}
