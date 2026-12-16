import Link from "next/link";
import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { formatPrice, offerPath, type Offer } from "./business";
import { ArrowRight } from "./icons";
import { navSketches } from "./nav-sketches";

/** Section heading with a muted second line, as on the rest of the site. */
export const h2 = "text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-bold tracking-[-0.02em] text-balance";
export const sectionY = "py-[clamp(64px,8vw,120px)]";

type B = Dictionary["business"];

/** Sketch artwork for a business path; decorative. */
export function BusinessArt({ path, className = "" }: { path: string; className?: string }) {
  const Sketch = navSketches[path];
  return Sketch ? <Sketch className={className} /> : null;
}

/** Headline price of an offer: `300만 원 + 월 50만 원`. */
export function startsAt(offer: Offer, locale: Locale, b: B) {
  const one = formatPrice(offer.startsAt, locale, b.price);
  return offer.startsAtMonthly
    ? `${one} ${b.price.plus} ${formatPrice(offer.startsAtMonthly, locale, b.price)}`
    : one;
}

/**
 * Plans of one offer as rows. On wide screens the rows line up as columns under a visual
 * header; every value also carries its own (visually hidden) label, so each row reads alone.
 */
export function PlanList({
  offer,
  locale,
  b,
  headingLevel = 3,
}: {
  offer: Offer;
  locale: Locale;
  b: B;
  headingLevel?: 3 | 4;
}) {
  const copy = b.offers[offer.slug];
  const heads = copy.heads;
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const cols =
    "tab:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_minmax(0,1.3fr)] tab:gap-x-8";
  return (
    <div>
      <div
        aria-hidden="true"
        className={`hidden border-b border-ink pb-3 text-[13px] text-muted tab:grid ${cols}`}
      >
        <span>{heads.name}</span>
        <span>{heads.scope}</span>
        <span className="text-end">
          {[heads.price, heads.monthly, heads.duration].filter(Boolean).join(" · ")}
        </span>
      </div>
      <ul className="flex flex-col border-t border-ink tab:border-t-0">
        {offer.plans.map((plan, i) => {
          const p = copy.plans[i];
          return (
            <li key={p.name} className={`grid gap-y-2 border-b border-line py-5 ${cols}`}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <Heading className="text-[19px] leading-[1.3] font-medium">{p.name}</Heading>
                {p.note && <span className="text-[13px] text-muted">{p.note}</span>}
              </div>
              <p className="text-[15px] leading-[1.6] text-pretty text-muted">{p.scope}</p>
              <dl className="flex flex-col gap-0.5 text-[15px] leading-[1.5] tab:items-end tab:text-end">
                <div>
                  <dt className="sr-only">{heads.price}</dt>
                  <dd className="font-medium tabular-nums">{formatPrice(plan.price, locale, b.price)}</dd>
                </div>
                {plan.monthly && (
                  <div>
                    <dt className="sr-only">{heads.monthly}</dt>
                    <dd className="tabular-nums">
                      {b.price.plus} {formatPrice(plan.monthly, locale, b.price)}
                    </dd>
                  </div>
                )}
                {p.duration && (
                  <div>
                    <dt className="sr-only">{heads.duration}</dt>
                    <dd className="text-muted">{p.duration}</dd>
                  </div>
                )}
              </dl>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Payment, revisions and aftercare, shared by every offer. */
export function CommonTerms({ b, className = "" }: { b: B; className?: string }) {
  return (
    <section className={className} aria-labelledby="business-terms">
      <div className={`page-x flex flex-wrap gap-x-16 gap-y-8 ${sectionY}`}>
        <h2 id="business-terms" className={`${h2} min-w-0 flex-[1_1_300px]`}>
          {b.termsTitle}
          <span className="block text-muted-strong">{b.termsSubtitle}</span>
        </h2>
        <ul className="grid min-w-0 flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8">
          {b.terms.map((term, i) => (
            <li key={term} className="flex gap-4 border-t border-ink py-4 text-[17px] leading-[1.5] text-pretty">
              <span className="flex-none text-[13px] leading-[26px] text-muted tabular-nums">0{i + 1}</span>
              {term}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing call to action: talk to us, or compare prices first. */
export function BusinessCta({
  b,
  href,
  contactHref,
  showPricing = true,
}: {
  b: B;
  href: (path: string) => string;
  contactHref?: string;
  showPricing?: boolean;
}) {
  return (
    <section className="bg-stone" aria-labelledby="business-cta">
      <div className={`page-x flex flex-col items-start gap-6 ${sectionY}`}>
        <h2
          id="business-cta"
          className="max-w-[820px] text-[clamp(36px,4.4vw,64px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance"
        >
          {b.ctaTitle}
        </h2>
        <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty text-muted-strong">{b.ctaBody}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link className="btn btn-dark" href={contactHref ?? href("/business/contact")}>
            {b.hero.contact} <ArrowRight />
          </Link>
          {showPricing && (
            <Link className="btn btn-ghost-dark" href={href("/business/pricing")}>
              {b.hero.pricing} <ArrowRight />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** A whole-card link to one offer: sketch, name, promise and starting price. */
export function OfferCard({
  offer,
  locale,
  b,
  href,
}: {
  offer: Offer;
  locale: Locale;
  b: B;
  href: (path: string) => string;
}) {
  const copy = b.offers[offer.slug];
  return (
    <Link
      href={href(offerPath(offer.slug))}
      className="group flex h-full flex-col gap-5 border border-line bg-paper p-[clamp(20px,2.2vw,32px)] transition-colors hover:border-ink"
    >
      <div className="relative aspect-[720/560] max-h-[180px] w-full">
        <BusinessArt path={offerPath(offer.slug)} className="absolute inset-0 size-full" />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <h4 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] font-bold tracking-[-0.02em]">
          {copy.name}
        </h4>
        <p className="text-[15px] leading-[1.6] text-pretty text-muted">{copy.summary}</p>
      </div>
      <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
        <p className="flex flex-col text-[15px] leading-[1.4]">
          <span className="text-[13px] text-muted">{b.price.startsAt}</span>
          <span className="font-medium tabular-nums">{startsAt(offer, locale, b)}</span>
        </p>
        <ArrowRight className="mb-1 flex-none transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </div>
    </Link>
  );
}
