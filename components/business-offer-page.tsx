import type { Metadata } from "next";
import Link from "next/link";
import { getI18n } from "@/dictionaries";
import { absoluteUrl, breadcrumbJsonLd, organizationRef, pageMetadata } from "@/lib/seo";
import { localePath } from "@/lib/i18n";
import { getOffer, offerPath, offers, type OfferSlug } from "./business";
import {
  BusinessArt,
  BusinessCta,
  CommonTerms,
  PlanList,
  h2,
  sectionY,
  startsAt,
} from "./business-ui";
import { ArrowRight, ChevronRightLarge } from "./icons";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export async function offerMetadata(slug: OfferSlug): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const copy = t.business.offers[slug];
  return pageMetadata({
    locale,
    t,
    path: offerPath(slug),
    title: copy.name,
    description: copy.metaDescription,
  });
}

/** One business offer: what it is, what it covers, its plans and the shared terms. */
export async function BusinessOfferPage({ slug }: { slug: OfferSlug }) {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const offer = getOffer(slug);
  const copy = b.offers[slug];
  const path = offerPath(slug);
  const contactHref = `${href("/business/contact")}?service=${slug}`;
  const others = offers.filter((o) => o.slug !== slug);

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, t, [
            [b.metaTitle, "/business"],
            [copy.name, path],
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: copy.name,
            description: copy.metaDescription,
            url: absoluteUrl(localePath(locale, path)),
            provider: organizationRef,
            offers: offer.startsAt === "quote" ? undefined : {
              "@type": "Offer",
              priceCurrency: "KRW",
              price: offer.startsAt.amount,
            },
          },
        ]}
      />
      <SiteHeader current={path} />

      <main>
        {/* Hero */}
        <section className="bg-stone">
          <div className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-16 gap-y-10 py-[clamp(56px,8vw,120px)]">
            <div className="flex flex-col items-start gap-6">
              <Link
                href={href("/business")}
                className="-my-3 py-3 text-sm text-muted-strong transition-colors hover:text-ink"
              >
                {b.metaTitle}
              </Link>
              <h1 className="max-w-[760px] text-[clamp(34px,5vw,72px)] leading-[1.04] font-extrabold tracking-[-0.035em] text-balance">
                {copy.name}
                <span className="block text-muted">{copy.tagline}</span>
              </h1>
              <p className="flex max-w-[560px] flex-col gap-1.5 border-s-2 border-accent ps-4">
                <span className="text-[13px] text-muted-strong">{b.forWhom}</span>
                <span className="text-[17px] leading-[1.5] font-medium text-pretty">{copy.forWhom}</span>
              </p>
              <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{copy.body}</p>
              <p className="flex flex-col gap-0.5 text-[15px] leading-[1.4]">
                <span className="text-[13px] text-muted-strong">{b.price.startsAt}</span>
                <span className="text-[clamp(22px,2vw,28px)] font-bold tracking-[-0.02em] tabular-nums">
                  {startsAt(offer, locale, b)}
                </span>
                <span className="text-[13px] text-muted-strong">{b.price.vat}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link className="btn btn-dark" href={contactHref}>
                  {b.offerPage.contact} <ArrowRight />
                </Link>
                <Link className="btn btn-ghost-dark" href={`${href("/business/pricing")}#${slug}`}>
                  {b.offerPage.allPricing} <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="relative mx-auto aspect-[720/560] w-full max-w-[560px] max-tab:hidden">
              <BusinessArt path={path} className="absolute inset-0 size-full" />
            </div>
          </div>
        </section>

        {/* What's included */}
        <section aria-labelledby="includes" className={`page-x flex flex-wrap gap-x-16 gap-y-10 ${sectionY}`}>
          <h2 id="includes" className={`${h2} min-w-0 flex-[1_1_300px]`}>
            {copy.includesTitle}
          </h2>
          <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-10">
            {slug === "ai-agents" ? (
              <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-8">
                {b.agentRoles.map((r) => (
                  <li key={r.title} className="flex flex-col gap-2 border-t border-ink pt-4">
                    <h3 className="text-[21px] leading-[1.25] font-medium">{r.title}</h3>
                    <p className="text-[15px] leading-[1.6] text-pretty text-muted">{r.body}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="flex flex-col border-t border-ink">
                {copy.includes.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.5] text-pretty">
                    <span aria-hidden="true" className="mt-[9px] size-2 flex-none bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {slug === "ai-setup" && <BriefingExample b={b} />}
          </div>
        </section>

        {/* Plans */}
        <section aria-labelledby="plans" className="bg-stone-deep">
          <div className={`page-x flex flex-col gap-[clamp(32px,4vw,48px)] ${sectionY}`}>
            <h2 id="plans" className={h2}>
              {b.offerPage.plansTitle}
            </h2>
            <div className="bg-paper px-[clamp(20px,3vw,40px)] pt-[clamp(20px,3vw,32px)] pb-2">
              <PlanList offer={offer} locale={locale} b={b} />
            </div>
            <div className="flex flex-col gap-1 text-sm leading-[1.6] text-muted-strong">
              {copy.note && <p className="max-w-[720px] text-pretty">{copy.note}</p>}
              <p>{b.price.vat}</p>
            </div>
          </div>
        </section>

        <CommonTerms b={b} />

        {/* Other offers */}
        <section aria-labelledby="others" className="border-t border-line">
          <div className={`page-x flex flex-col gap-6 ${sectionY}`}>
            <h2 id="others" className="text-[13px] text-muted">
              {b.offerPage.otherOffers}
            </h2>
            <ul className="flex flex-col">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={href(offerPath(o.slug))}
                    className="flex items-center justify-between gap-6 border-b border-line py-4 transition-colors hover:text-muted"
                  >
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[clamp(24px,2.6vw,36px)] leading-[1.15] font-bold tracking-[-0.025em]">
                        {b.offers[o.slug].name}
                      </span>
                      <span className="text-[15px] text-muted">{b.offers[o.slug].tagline}</span>
                    </span>
                    <ChevronRightLarge className="flex-none max-tab:size-6" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <BusinessCta b={b} href={href} contactHref={contactHref} />
      </main>

      <SiteFooter />
    </div>
  );
}

/** A sample morning briefing, so the AI setup reads as something real. Labeled as an example. */
function BriefingExample({ b }: { b: (Awaited<ReturnType<typeof getI18n>>)["t"]["business"] }) {
  const e = b.briefing;
  return (
    <figure className="flex flex-col gap-3">
      <div className="max-w-[440px] border border-line-strong bg-mist p-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <span className="text-[15px] font-medium">{e.title}</span>
          <span className="text-[13px] text-muted tabular-nums">{e.time}</span>
        </div>
        <ul className="flex flex-col gap-2 pt-3 text-[15px] leading-[1.5]">
          {e.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[9px] size-1.5 flex-none bg-ink" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="max-w-[440px] text-[13px] leading-[1.6] text-pretty text-muted">
        <span className="mr-2 inline-block border border-ink px-1.5 py-px align-[1px] text-[12px] leading-[16px] text-ink">{e.label}</span>
        {e.caption}
      </figcaption>
    </figure>
  );
}
