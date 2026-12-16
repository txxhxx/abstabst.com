import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, getOffer, offerPath, offers } from "@/components/business";
import { BusinessArt, CommonTerms, h2, sectionY, startsAt } from "@/components/business-ui";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { products } from "@/components/products";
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

/**
 * Business overview. Built so a visitor finds their own situation first: every service leads
 * with who it is for, the new app-rescue offer gets its own band, and one worked case shows
 * how we work before the page asks for an inquiry.
 */
export default async function BusinessPage() {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const contact = href("/business/contact");
  const rescue = getOffer("app-rescue");
  const rescueCopy = b.offers["app-rescue"];
  const photostar = products.find((p) => p.slug === "photostar")!;

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[b.metaTitle, "/business"]])} />
      <SiteHeader current="/business" />

      <main>
        {/* Hero: name the visitor's problem, not our capabilities */}
        <section className="bg-stone">
          <div className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-16 gap-y-10 py-[clamp(56px,7vw,112px)]">
            <div className="flex flex-col items-start gap-6">
              <h1 className="max-w-[760px] text-[clamp(38px,4.8vw,72px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">
                {b.hero.title}{" "}
                <span className="block text-muted">{b.hero.titleMuted}</span>
              </h1>
              <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{b.hero.lead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link className="btn btn-dark" href={contact}>
                  {b.hero.contact} <ArrowRight />
                </Link>
                <Link className="btn btn-ghost-dark" href={href("/business/pricing")}>
                  {b.hero.pricing} <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="relative mx-auto aspect-[720/560] w-full max-w-[520px] max-tab:hidden">
              <BusinessArt path="/business" className="absolute inset-0 size-full" />
            </div>
          </div>
        </section>

        {/* Services, each led by the situation it answers */}
        <section aria-labelledby="services" className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
          <h2 id="services" className={h2}>
            {b.servicesTitle}{" "}
            <span className="block text-muted-strong">{b.servicesSubtitle}</span>
          </h2>
          {/* One grid for every row (subgrid), so the columns line up across services. */}
          <ul className="flex flex-col border-t border-ink nav:grid nav:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_auto] nav:gap-x-10">
            {offers.map((o) => {
              const copy = b.offers[o.slug];
              return (
                <li key={o.slug} className="nav:col-span-3 nav:grid nav:grid-cols-subgrid">
                  <Link
                    href={href(offerPath(o.slug))}
                    className="group grid gap-y-4 border-b border-line py-[clamp(24px,2.6vw,36px)] transition-colors hover:border-ink tab:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] tab:gap-x-8 nav:col-span-3 nav:grid-cols-subgrid nav:items-center nav:gap-x-10"
                  >
                    <p className="flex flex-col gap-1.5">
                      <span className="text-[13px] text-muted">{b.forWhom}</span>
                      <span className="text-[clamp(20px,1.9vw,26px)] leading-[1.3] font-bold tracking-[-0.02em] text-pretty">
                        {copy.forWhom}
                      </span>
                    </p>
                    <div className="flex flex-col gap-1">
                      <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[17px] leading-[1.4] font-medium">
                        {copy.name}
                        {o.slug === "app-rescue" && " "}
                        {o.slug === "app-rescue" && (
                          <span className="border border-ink px-1.5 text-[12px] leading-[18px] font-normal">
                            {b.rescue.eyebrow}
                          </span>
                        )}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-pretty text-muted">{copy.summary}</p>
                    </div>
                    <div className="flex items-end justify-between gap-6 tab:col-start-2 nav:col-start-auto nav:justify-end">
                      <p className="flex flex-col text-[15px] leading-[1.4] nav:items-end nav:text-end">
                        <span className="text-[13px] text-muted">{b.price.startsAt}</span>
                        <span className="font-medium tabular-nums">{startsAt(o, locale, b)}</span>
                      </p>
                      <ArrowRight className="mb-1 flex-none transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-muted-strong">{b.price.vat}</p>
        </section>

        {/* App rescue: the new offer, for people already halfway there */}
        <section aria-labelledby="rescue" className="bg-space text-star">
          <div className={`page-x grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-16 gap-y-12 ${sectionY}`}>
            <div className="flex flex-col items-start gap-6">
              <span className="border border-star/60 px-2 text-[13px] leading-6">{b.rescue.eyebrow}</span>
              <h2
                id="rescue"
                className="max-w-[640px] text-[clamp(32px,3.8vw,56px)] leading-[1.08] font-bold tracking-[-0.03em] text-balance"
              >
                {b.rescue.title}
              </h2>
              <p className="max-w-[520px] text-[17px] leading-[1.6] text-pretty text-star/75">{b.rescue.body}</p>
              <p className="flex flex-col gap-1.5 border-s-2 border-accent ps-4">
                <span className="text-[13px] text-star/70">{b.forWhom}</span>
                <span className="text-[17px] leading-[1.5] font-medium">{rescueCopy.forWhom}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  className="btn border border-star bg-star text-space hover:border-mist hover:bg-mist"
                  href={`${contact}?service=app-rescue`}
                >
                  {b.rescue.contact} <ArrowRight />
                </Link>
                <Link
                  className="btn border border-star/40 text-star hover:border-star"
                  href={href(offerPath("app-rescue"))}
                >
                  {b.rescue.details} <ArrowRight />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h3 className="text-[15px] font-medium text-star/70">{b.rescue.symptomsTitle}</h3>
                <ul className="flex flex-col border-t border-star/25">
                  {b.rescue.symptoms.map((s) => (
                    <li
                      key={s}
                      className="flex gap-4 border-b border-star/25 py-4 text-[clamp(17px,1.4vw,19px)] leading-[1.5] text-pretty"
                    >
                      <span aria-hidden="true" className="mt-[0.6em] size-2 flex-none bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-[15px] font-medium text-star/70">{b.rescue.stepsTitle}</h3>
                <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
                  {rescue.plans.map((plan, i) => {
                    const p = rescueCopy.plans[i];
                    return (
                      <li key={p.name} className="flex flex-col gap-3 border border-star/25 p-5">
                        <span aria-hidden="true" className="text-[13px] text-star/70 tabular-nums">0{i + 1}</span>
                        <h4 className="text-[19px] leading-[1.3] font-medium">{p.name}</h4>
                        <span className="text-[clamp(22px,2vw,28px)] leading-[1.2] font-bold tracking-[-0.02em] tabular-nums">
                          {formatPrice(plan.price, locale, b.price)}
                        </span>
                        <span className="text-[15px] leading-[1.5] text-pretty text-star/75">
                          {[p.duration, p.note].filter(Boolean).join(" · ")}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* One worked case: problem, solution, result */}
        <section aria-labelledby="case" className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
            <h2 id="case" className={h2}>
              <span className="block text-[13px] font-normal tracking-normal text-muted">{b.case.label}</span>{" "}
              {b.case.title}{" "}
              <span className="block text-muted-strong">{b.case.subtitle}</span>
            </h2>
            <Link className="text-link" href={href(photostar.href!)}>
              {b.case.link} <ArrowRight size={12} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] items-start gap-x-16 gap-y-10">
            <Image
              src={photostar.art}
              alt={t.products.photostar.alt}
              sizes="(width >= 761px) 40vw, 100vw"
              className="mx-auto h-auto w-full max-w-[400px] bg-stone"
            />
            <ol className="flex flex-col border-t border-ink">
              {b.case.steps.map((step, i) => (
                <li
                  key={step.label}
                  className="grid gap-x-8 gap-y-2 border-b border-line py-6 tab:grid-cols-[minmax(0,120px)_minmax(0,1fr)]"
                >
                  <h3 className="flex items-baseline gap-3 text-[19px] leading-[1.3] font-medium">
                    <span aria-hidden="true" className="text-[13px] font-normal text-muted tabular-nums">0{i + 1}</span>
                    {step.label}
                  </h3>
                  <p className="text-[17px] leading-[1.6] text-pretty">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CommonTerms b={b} className="bg-stone-deep" />

        {/* How an inquiry starts, then the ask */}
        <section aria-labelledby="start" className="bg-stone">
          <div className={`page-x flex flex-col gap-[clamp(32px,4vw,48px)] ${sectionY}`}>
            <h2
              id="start"
              className="max-w-[880px] text-[clamp(32px,3.8vw,56px)] leading-[1.08] font-bold tracking-[-0.03em] text-balance"
            >
              {b.start.title}{" "}
              <span className="block text-muted">{b.start.subtitle}</span>
            </h2>
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-6">
              {b.start.steps.map((step, i) => (
                <li key={step} className="flex flex-col gap-3 border-t border-ink pt-4">
                  <span aria-hidden="true" className="text-[13px] text-muted tabular-nums">0{i + 1}</span>
                  <p className="text-[17px] leading-[1.55] text-pretty">{step}</p>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <Link className="btn btn-dark" href={contact}>
                {b.hero.contact} <ArrowRight />
              </Link>
              <Link className="btn btn-ghost-dark" href={href("/business/pricing")}>
                {b.hero.pricing} <ArrowRight />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
