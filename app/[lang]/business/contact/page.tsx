import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT_EMAIL } from "@/components/site-nav";
import { getI18n } from "@/dictionaries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { BriefForm, BriefFormFromQuery } from "./brief-form";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/business/contact",
    title: t.business.contact.metaTitle,
    description: t.business.contact.metaDescription,
  });
}

export default async function ContactPage() {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const c = b.contact;

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd
        data={breadcrumbJsonLd(locale, t, [
          [b.metaTitle, "/business"],
          [c.metaTitle, "/business/contact"],
        ])}
      />
      <SiteHeader current="/business/contact" />

      <main className="bg-mist">
        <div className="page-x flex flex-wrap gap-x-16 gap-y-12 py-[clamp(56px,8vw,120px)]">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col items-start gap-4">
            <Link
              href={href("/business")}
              className="-my-3 py-3 text-sm text-muted-strong transition-colors hover:text-ink"
            >
              {b.metaTitle}
            </Link>
            <h1 className="text-[clamp(40px,5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.035em]">
              {c.title}
            </h1>
            <p className="max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted-strong">{c.lead}</p>
            <p className="pt-2 text-sm text-muted-strong">
              {c.preferEmail}{" "}
              <a className="text-ink underline underline-offset-[3px]" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_520px]">
            {/* The static shell renders the form unselected; the query preselects a service on the client. */}
            <Suspense fallback={<BriefForm t={t.briefForm} />}>
              <BriefFormFromQuery t={t.briefForm} />
            </Suspense>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
