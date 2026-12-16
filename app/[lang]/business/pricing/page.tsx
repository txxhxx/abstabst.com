import type { Metadata } from "next";
import Link from "next/link";
import { offerPath, offers } from "@/components/business";
import { BusinessCta, CommonTerms, PlanList, h2, sectionY } from "@/components/business-ui";
import { ArrowRight, PlusMinusIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/business/pricing",
    title: t.business.pricing.metaTitle,
    description: t.business.pricing.metaDescription,
  });
}

export default async function PricingPage() {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const c = b.pricing;

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd
        data={breadcrumbJsonLd(locale, t, [
          [b.metaTitle, "/business"],
          [c.metaTitle, "/business/pricing"],
        ])}
      />
      <SiteHeader current="/business/pricing" />

      <main>
        {/* Hero */}
        <section className="bg-stone">
          <div className="page-x flex flex-col items-start gap-6 py-[clamp(56px,8vw,120px)]">
            <Link
              href={href("/business")}
              className="-my-3 py-3 text-sm text-muted-strong transition-colors hover:text-ink"
            >
              {b.metaTitle}
            </Link>
            <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance">
              {c.title}
              <span className="block text-muted">{c.titleMuted}</span>
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{c.lead}</p>
            <nav aria-label={c.jumpLabel} className="pt-2">
              <ul className="flex flex-wrap gap-2">
                {offers.map((o) => (
                  <li key={o.slug}>
                    <a
                      href={`#${o.slug}`}
                      className="inline-flex min-h-11 items-center border border-ink/30 px-4 text-sm transition-colors hover:border-ink"
                    >
                      {b.offers[o.slug].name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* One block per offer */}
        <div className={`page-x flex flex-col gap-[clamp(56px,7vw,96px)] ${sectionY}`}>
          {offers.map((o) => {
            const copy = b.offers[o.slug];
            return (
              <section key={o.slug} id={o.slug} aria-labelledby={`${o.slug}-title`} className="flex flex-col gap-6">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
                  <h2 id={`${o.slug}-title`} className={h2}>
                    {copy.name}
                    <span className="block text-[clamp(17px,1.4vw,20px)] font-normal tracking-normal text-muted-strong">
                      {copy.tagline}
                    </span>
                  </h2>
                  <Link className="text-link" href={href(offerPath(o.slug))}>
                    {t.common.learnMore}
                    <span className="sr-only">: {copy.name}</span>
                    <ArrowRight size={12} strokeWidth={1.5} />
                  </Link>
                </div>
                <p className="flex max-w-[720px] flex-wrap gap-x-3 gap-y-1 text-[15px] leading-[1.6] text-pretty">
                  <span className="text-muted-strong">{b.forWhom}</span>
                  <span className="font-medium">{copy.forWhom}</span>
                </p>
                <PlanList offer={o} locale={locale} b={b} />
                {copy.note && (
                  <p className="max-w-[720px] text-sm leading-[1.6] text-pretty text-muted-strong">{copy.note}</p>
                )}
              </section>
            );
          })}
          <p className="text-sm text-muted-strong">{b.price.vat}</p>
        </div>

        <CommonTerms b={b} className="bg-stone-deep" />

        {/* FAQ */}
        <section aria-labelledby="faq" className={`page-x flex flex-wrap gap-x-16 gap-y-8 ${sectionY}`}>
          <h2 id="faq" className={`${h2} min-w-0 flex-[1_1_300px]`}>
            {c.faqTitle}
          </h2>
          <div className="min-w-0 flex-[2_1_520px] border-t border-ink">
            {c.faqs.map((f) => (
              <details key={f.q} className="acc border-b border-line">
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-[clamp(17px,1.4vw,19px)]">
                  {f.q}
                  <PlusMinusIcon className="flex-none" />
                </summary>
                <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-pretty text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <BusinessCta b={b} href={href} showPricing={false} />
      </main>

      <SiteFooter />
    </div>
  );
}
