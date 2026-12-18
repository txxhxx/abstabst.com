import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { offerPath, type OfferSlug } from "@/components/business";
import { BusinessArt, BusinessCta, h2, sectionY } from "@/components/business-ui";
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
    path: "/business/why-abx",
    title: t.business.whyAbx.metaTitle,
    description: t.business.whyAbx.metaDescription,
  });
}

/** Which offers each audience usually starts with. */
const audienceOffers: Record<"enterprise" | "startup" | "small", OfferSlug[]> = {
  enterprise: ["ai-agents", "web-services"],
  startup: ["apps", "app-rescue"],
  small: ["ai-setup", "websites"],
};

/**
 * Why ABX. The case for working with us, in the order a buyer weighs it: what we do
 * differently, what the analysis covers, how the agent system builds it (and where people
 * stay in charge), then where each size of company starts.
 */
export default async function WhyAbxPage() {
  const { locale, t, href } = await getI18n();
  const b = t.business;
  const c = b.whyAbx;
  const s = c.system;

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd
        data={breadcrumbJsonLd(locale, t, [
          [b.metaTitle, "/business"],
          [c.metaTitle, "/business/why-abx"],
        ])}
      />
      <SiteHeader current="/business/why-abx" />

      <main>
        {/* Hero */}
        <section className="bg-stone">
          <div className="page-x grid items-center gap-x-16 gap-y-10 py-[clamp(56px,7vw,112px)] nav:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="flex flex-col items-start gap-6">
              <Link
                href={href("/business")}
                className="-my-3 py-3 text-sm text-muted-strong transition-colors hover:text-ink"
              >
                {b.metaTitle}
              </Link>
              <h1 className="max-w-[820px] text-[clamp(36px,4.4vw,64px)] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance">
                {c.title} <span className="block text-muted">{c.titleMuted}</span>
              </h1>
              <p className="max-w-[580px] text-[17px] leading-[1.6] text-pretty">{c.lead}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link className="btn btn-dark" href={href("/business/contact")}>
                  {c.contact} <ArrowRight />
                </Link>
                <a className="btn btn-ghost-dark" href="#system">
                  {c.seeSystem} <ArrowRight className="rotate-90" />
                </a>
              </div>
            </div>
            <div className="relative mx-auto aspect-[720/560] w-full max-w-[520px] max-nav:hidden">
              <BusinessArt path="/business/why-abx" className="absolute inset-0 size-full" />
            </div>
          </div>
        </section>

        {/* What we do differently */}
        <section aria-labelledby="pillars" className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
          <h2 id="pillars" className={h2}>
            {c.pillarsTitle} <span className="block text-muted-strong">{c.pillarsSubtitle}</span>
          </h2>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-8 gap-y-10">
            {c.pillars.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-ink pt-5">
                <span aria-hidden="true" className="text-[13px] text-muted tabular-nums">0{i + 1}</span>
                <h3 className="text-[clamp(20px,1.7vw,24px)] leading-[1.3] font-bold tracking-[-0.02em] text-balance">
                  {p.title}
                </h3>
                <p className="max-w-[440px] text-[17px] leading-[1.6] text-pretty text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* The analysis: four questions, what we look at, what you get */}
        <section aria-labelledby="analysis" className="bg-stone-deep">
          <div className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
            <h2 id="analysis" className={h2}>
              {c.analysisTitle} <span className="block text-muted-strong">{c.analysisSubtitle}</span>
            </h2>
            <ol className="flex flex-col border-t border-ink">
              {c.analysis.map((a, i) => (
                <li
                  key={a.area}
                  className="grid gap-x-10 gap-y-5 border-b border-line-strong py-[clamp(24px,2.6vw,36px)] tab:grid-cols-2 nav:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <div className="flex flex-col gap-2 tab:col-span-2 nav:col-span-1">
                    <p className="flex gap-3 text-[13px] text-muted-strong">
                      <span aria-hidden="true" className="tabular-nums">0{i + 1}</span>
                      {a.area}
                    </p>
                    <h3 className="text-[clamp(22px,2vw,28px)] leading-[1.25] font-bold tracking-[-0.02em] text-balance">
                      {a.question}
                    </h3>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[13px] text-muted-strong">{c.lookLabel}</h4>
                    <ul className="flex flex-col gap-1.5">
                      {a.looks.map((l) => (
                        <li key={l} className="flex gap-3 text-[15px] leading-[1.55] text-pretty">
                          <span aria-hidden="true" className="mt-[0.6em] size-1.5 flex-none bg-ink" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[13px] text-muted-strong">{c.outputLabel}</h4>
                    <p className="border-s-2 border-accent ps-4 text-[17px] leading-[1.5] font-medium text-pretty">
                      {a.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The development system, and where people stay in charge */}
        <section id="system" aria-labelledby="system-title" className="bg-space text-star">
          <div
            className={`page-x grid items-start gap-x-16 gap-y-12 nav:grid-cols-2 ${sectionY}`}
          >
            <div className="flex flex-col items-start gap-6 nav:sticky nav:top-24">
              <span className="border border-star/60 px-2 text-[13px] leading-6">{s.eyebrow}</span>
              <h2
                id="system-title"
                className="max-w-[600px] text-[clamp(30px,3.4vw,50px)] leading-[1.1] font-bold tracking-[-0.03em] text-balance"
              >
                {s.title}
              </h2>
              <p className="max-w-[520px] text-[17px] leading-[1.6] text-pretty text-star/75">{s.body}</p>

              <div className="mt-4 flex w-full max-w-[520px] flex-col gap-4 border-t border-star/25 pt-6">
                <h3 className="text-[19px] leading-[1.4] font-medium text-balance">{s.humanTitle}</h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-star/75">{s.humanBody}</p>
                <dl className="flex flex-col">
                  {s.gates.map((g) => (
                    <div
                      key={g.label}
                      className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 border-b border-star/15 py-3 last:border-b-0"
                    >
                      <dt className="text-[15px] font-medium">{g.label}</dt>
                      <dd className="text-[15px] leading-[1.55] text-pretty text-star/75">{g.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <SystemDiagram s={s} />
          </div>
        </section>

        {/* Where each size of company starts */}
        <section aria-labelledby="audiences" className="bg-stone">
          <div className={`page-x flex flex-col gap-[clamp(32px,4vw,56px)] ${sectionY}`}>
            <h2 id="audiences" className={h2}>
              {c.audiencesTitle} <span className="block text-muted-strong">{c.audiencesSubtitle}</span>
            </h2>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
              {(Object.keys(audienceOffers) as (keyof typeof audienceOffers)[]).map((key) => {
                const a = c.audiences[key];
                return (
                  <li key={key} className="flex flex-col gap-4 border border-line-strong bg-paper p-[clamp(24px,2.4vw,32px)]">
                    <p className="text-[13px] text-muted-strong">{a.label}</p>
                    <h3 className="text-[clamp(20px,1.7vw,24px)] leading-[1.3] font-bold tracking-[-0.02em] text-balance">
                      {a.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-pretty text-muted">{a.body}</p>
                    <div className="mt-auto flex flex-col gap-1 border-t border-line pt-4">
                      <h4 className="pb-1 text-[13px] text-muted-strong">{c.startHere}</h4>
                      {audienceOffers[key].map((slug) => (
                        <Link
                          key={slug}
                          href={href(offerPath(slug))}
                          className="group flex min-h-11 items-center justify-between gap-4 text-[15px] font-medium"
                        >
                          {b.offers[slug].name}
                          <ArrowRight className="flex-none transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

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

        <BusinessCta b={b} href={href} title={c.ctaTitle} body={c.ctaBody} contactLabel={c.contact} />
      </main>

      <SiteFooter />
    </div>
  );
}

type System = Awaited<ReturnType<typeof getI18n>>["t"]["business"]["whyAbx"]["system"];

/**
 * The agent pipeline: understanding → product agent → four role agents → delivery, looping
 * back. An ordered list, so it reads in sequence without the arrows.
 */
function SystemDiagram({ s }: { s: System }) {
  const agentIcons = [<PaletteIcon key="d" />, <CodeIcon key="c" />, <FlaskIcon key="q" />, <LaunchIcon key="l" />];
  return (
    <figure aria-label={s.diagramLabel} className="mx-auto w-full max-w-[600px] border border-star/20 p-[clamp(12px,2vw,24px)]">
      <ol className="flex flex-col">
        <li>
          <Stage n="01" name={s.understanding.name} desc={s.understanding.desc} tone="bg-star/[0.08]" />
          <Down />
        </li>
        <li>
          <Stage n="02" name={s.product.name} desc={s.product.desc} tone="bg-star/[0.08]" />
          <Down />
        </li>
        <li>
          <h3 className="sr-only">{s.agentsLabel}</h3>
          <ul className="grid grid-cols-2 gap-2">
            {s.agents.map((a, i) => (
              <li
                key={a.name}
                className="flex flex-col items-center gap-2 border border-star/20 px-3 py-5 text-center"
              >
                <span aria-hidden="true" className="text-star/85">{agentIcons[i]}</span>
                <span className="text-[clamp(15px,1.4vw,18px)] leading-[1.25] font-semibold text-balance">{a.name}</span>
                <span className="text-[13px] leading-[1.45] text-pretty text-star/70">{a.desc}</span>
              </li>
            ))}
          </ul>
          <Down />
        </li>
        <li>
          <Stage n="03" name={s.delivery.name} desc={s.delivery.desc} tone="border border-accent bg-star/[0.04]" />
          <p className="flex items-center justify-center gap-2 pt-4 text-[15px] font-medium">
            <LoopIcon className="flex-none text-accent" />
            {s.loop}
          </p>
        </li>
      </ol>
    </figure>
  );
}

function Stage({ n, name, desc, tone }: { n: string; name: string; desc: string; tone: string }) {
  return (
    <div className={`flex flex-col items-center gap-1.5 px-4 py-5 text-center ${tone}`}>
      <span className="text-[clamp(17px,1.6vw,21px)] leading-[1.25] font-semibold text-balance">
        <span className="me-2 tabular-nums text-star/60">{n}.</span>
        {name}
      </span>
      <span className="text-[14px] leading-[1.45] text-pretty text-star/70">{desc}</span>
    </div>
  );
}

function Down() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 24" className="mx-auto my-2 h-6 w-4 text-star/50" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 2v19M3 16l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Icon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

function PaletteIcon() {
  return (
    <Icon>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.6-1.3-.6-2.1 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10.5" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </Icon>
  );
}

function CodeIcon() {
  return (
    <Icon>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
    </Icon>
  );
}

function FlaskIcon() {
  return (
    <Icon>
      <path d="M9 3h6M10 3v15a2 2 0 0 0 4 0V3M10 11h4" />
    </Icon>
  );
}

function LaunchIcon() {
  return (
    <Icon>
      <path d="M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </Icon>
  );
}

function LoopIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" />
    </Icon>
  );
}
