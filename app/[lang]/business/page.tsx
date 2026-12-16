import type { Metadata } from "next";
import Link from "next/link";
import { offerPath, offers } from "@/components/business";
import {
  BusinessArt,
  BusinessCta,
  CommonTerms,
  OfferCard,
  h2,
  sectionY,
} from "@/components/business-ui";
import { ArrowRight } from "@/components/icons";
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
    path: "/business",
    title: t.business.metaTitle,
    description: t.business.metaDescription,
  });
}

export default async function BusinessPage() {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const groups = (["ai", "build"] as const).map((g) => ({
    id: g,
    ...b.groups[g],
    offers: offers.filter((o) => o.group === g),
  }));

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[b.metaTitle, "/business"]])} />
      <SiteHeader current="/business" />

      <main>
        {/* Hero */}
        <section className="bg-stone">
          <div className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-16 gap-y-10 py-[clamp(64px,9vw,136px)]">
            <div className="flex flex-col items-start gap-6">
              <h1 className="max-w-[760px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance">
                {b.hero.title}
                <span className="block text-muted">{b.hero.titleMuted}</span>
              </h1>
              <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{b.hero.lead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link className="btn btn-dark" href={href("/business/contact")}>
                  {b.hero.contact} <ArrowRight />
                </Link>
                <Link className="btn btn-ghost-dark" href={href("/business/pricing")}>
                  {b.hero.pricing} <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="relative mx-auto aspect-[720/560] w-full max-w-[560px] max-tab:hidden">
              <BusinessArt path="/business" className="absolute inset-0 size-full" />
            </div>
          </div>
        </section>

        {/* Lineup, grouped as in the product lineup doc */}
        <section aria-labelledby="lineup" className={`page-x flex flex-col gap-[clamp(40px,5vw,64px)] ${sectionY}`}>
          <h2 id="lineup" className={h2}>
            {b.lineupTitle}
            <span className="block text-muted-strong">{b.lineupSubtitle}</span>
          </h2>
          {groups.map((g) => (
            <div key={g.id} className="flex flex-col gap-6 border-t border-ink pt-6">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] font-bold tracking-[-0.02em]">
                  {g.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-muted">{g.body}</p>
              </div>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-3">
                {g.offers.map((o) => (
                  <li key={o.slug}>
                    <OfferCard offer={o} locale={locale} b={b} href={href} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Agent roles: the work an agent teammate takes on */}
        <section aria-labelledby="agents" className="bg-stone-deep">
          <div className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
            <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
              <h2 id="agents" className={h2}>
                {b.agentsTitle}
                <span className="block text-muted-strong">{b.agentsSubtitle}</span>
              </h2>
              <Link className="text-link" href={href(offerPath("ai-agents"))}>
                {b.agentsLink} <ArrowRight size={12} strokeWidth={1.5} />
              </Link>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-10">
              {b.agentRoles.map((r) => (
                <li key={r.title} className="flex flex-col gap-3 border-t border-ink pt-4">
                  <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">{r.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-pretty text-muted-strong">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CommonTerms b={b} />
        <BusinessCta b={b} href={href} />
      </main>

      <SiteFooter />
    </div>
  );
}
