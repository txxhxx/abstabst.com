import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Starfield } from "@/components/brand";
import { getOffer } from "@/components/business";
import { h2, sectionY, startsAt } from "@/components/business-ui";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { buildCrew, workCrew } from "@/components/platform";
import { ProjectCarousel } from "@/components/project-carousel";
import { localizeProducts, productHref } from "@/components/products";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import heroTree from "@/public/images/hero-tree.png";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, t, path: "/" });
}

/** Small bordered label above a section heading. */
function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`self-start border px-2 text-[13px] leading-6 ${dark ? "border-star/60" : "border-ink/60"}`}>
      {children}
    </span>
  );
}

export default async function Home() {
  const { locale, t, href } = await getI18n();
  const h = t.home;
  const b = t.business;
  const agentsOffer = getOffer("ai-agents");
  const actions = [
    { label: h.actions.contact, href: href("/business/contact") },
    { label: h.actions.pricing, href: href("/business/pricing") },
    { label: h.actions.whyAbx, href: href("/business/why-abx") },
  ];

  return (
    <div className="w-full bg-paper text-ink">
      <AnnouncementBar
        message={h.announcement}
        linkLabel={h.announcementLink}
        href={href("/business/app-rescue")}
      />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section id="top" className="flex flex-col bg-stone text-ink">
          <div className="page-x flex flex-col items-start gap-10 pt-[clamp(56px,7vw,96px)] max-tab:gap-8">
            <div className="flex flex-col gap-5">
              <h1 className="max-w-[920px] text-[clamp(40px,5.6vw,80px)] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance">
                {h.title}
              </h1>
              <p className="max-w-[40rem] text-lg leading-[1.6] text-muted text-pretty max-tab:text-[1.0625rem]">
                {h.lead}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 max-tab:flex-col max-tab:items-start">
              {/* One filled action leads; the second stays outlined. */}
              <Link className="btn-outline btn-outline-solid" href="#build-crew">
                {h.meetAgents} <ArrowRight />
              </Link>
              <Link className="btn-outline" href="#philosophy">
                {h.howItWorks} <ArrowRight />
              </Link>
            </div>
          </div>
          {/* The artwork's top ~40% is transparent sky; a width-relative negative margin trims most
            of it so the trees sit a steady distance below the buttons at every width. */}
          <div className="flex justify-center overflow-hidden pt-[clamp(24px,3vw,48px)]">
            <div className="w-[min(1400px,100%)]">
              <Image
                src={heroTree}
                alt={h.heroAlt}
                preload
                sizes="(min-width: 1400px) 1400px, 100vw"
                className="-mt-[12%] block h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* Projects: chips pick a project; the carousel below shows one at a time and advances on its own. */}
        <section id="projects" aria-labelledby="projects-title" className="bg-stone-deep/0 border-b border-line">
          {/* The chips name the section, so its heading is for screen readers only. */}
          <h2 id="projects-title" className="sr-only">
            {h.projects.title}
          </h2>
          <div className="pt-[clamp(48px,6vw,96px)] pb-[clamp(64px,8vw,120px)]">
            <ProjectCarousel
              labels={h.projects}
              seeAllHref={href("/products")}
              projects={localizeProducts(t).map((p) => ({
                slug: p.slug,
                name: p.name,
                tag: p.tag,
                blurb: p.blurb,
                alt: p.alt,
                href: href(productHref(p)),
                art: p.art,
              }))}
            />
          </div>
        </section>

        {/* Philosophy: a single large, centered statement. The second part is muted so the
          first sentence carries the idea at a glance. */}
        <section id="philosophy" aria-label={h.philosophy.label} className="border-b border-line">
          <div className="page-x py-[clamp(72px,10vw,160px)]">
            <p className="mx-auto max-w-[24em] text-center text-[clamp(28px,4vw,56px)] leading-[1.15] font-normal tracking-[-0.025em] text-balance max-tab:text-start max-tab:leading-[1.25]">
              {h.philosophy.statement} <span className="text-muted">{h.philosophy.statementMuted}</span>
            </p>
          </div>
        </section>

        {/* Build Crew: the agents that make the client's product */}
        <section id="build-crew" aria-labelledby="build-crew-title">
          {/* A plain label, then straight into the list, as a software index would open. */}
          <div className="page-x pt-[clamp(64px,8vw,120px)] pb-[clamp(28px,3vw,44px)]">
            <h2 id="build-crew-title" className="text-[clamp(22px,2vw,28px)] leading-[1.2] font-normal tracking-[-0.01em]">
              {h.buildCrew.title}
            </h2>
          </div>
          {/* One row per agent: a large name, its index and one line on what it does. The whole
            row links to the related Business page. The longest name is ~5.8em, so the name,
            line and index sit side by side only from 1100px, and each type size keeps it on one line. */}
          <ol className="page-x flex flex-col">
            {buildCrew.map((a, i) => (
              <li key={a.slug} className="border-t border-line last:border-b">
                <Link
                  href={href(a.path)}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink items-start gap-x-6 gap-y-4 py-[clamp(28px,3.6vw,52px)] min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,26rem)_auto] min-[1100px]:items-end"
                >
                  <h3 className="text-[clamp(34px,9.5vw,88px)] leading-[0.95] min-[1100px]:text-[clamp(64px,6.4vw,104px)] font-medium tracking-[-0.04em] text-ink transition-colors group-hover:text-muted-strong">
                    {a.name}
                  </h3>
                  <span aria-hidden="true" className="col-start-2 row-start-1 pt-[0.2em] text-[15px] text-muted tabular-nums min-[1100px]:col-start-3 min-[1100px]:self-start">
                    /0.{i + 1}
                  </span>
                  <p className="col-span-2 max-w-[30rem] text-[clamp(17px,1.4vw,20px)] leading-[1.45] text-pretty text-ink-soft min-[1100px]:col-span-1 min-[1100px]:col-start-2 min-[1100px]:row-start-1 min-[1100px]:pb-[0.35em]">
                    {h.buildCrew.agents[a.slug].body}
                  </p>
                </Link>
              </li>
            ))}
          </ol>

          {/* Where people stay in charge */}
          <div className={`page-x grid items-start gap-x-16 gap-y-8 nav:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${sectionY}`}>
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-[clamp(22px,2vw,28px)] leading-[1.25] font-bold tracking-[-0.02em] text-balance">
                {h.buildCrew.gatesTitle}
              </h3>
              <Link className="text-link" href={href("/portal")}>
                {h.buildCrew.portalLink} <ArrowRight size={12} strokeWidth={1.5} />
              </Link>
            </div>
            <dl className="flex flex-col">
              {h.buildCrew.gates.map((g) => (
                <div
                  key={g.label}
                  className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 border-t border-ink py-4 last:border-b"
                >
                  <dt className="text-[16px] font-bold">{g.label}</dt>
                  <dd className="text-[16px] leading-[1.55] text-pretty text-muted">{g.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Work Crew: agents ABX sets up inside the client's company */}
        <section id="work-crew" aria-labelledby="work-crew-title" className="relative overflow-hidden bg-space text-star">
          <Starfield />
          <div className={`page-x relative flex flex-col gap-[clamp(40px,5vw,64px)] ${sectionY}`}>
            <div className="flex flex-col gap-5">
              <Eyebrow dark>{h.workCrew.eyebrow}</Eyebrow>
              <h2 id="work-crew-title" className={h2}>
                {h.workCrew.title}
              </h2>
              <p className="max-w-[40rem] text-[17px] leading-[1.6] text-pretty text-star/75">{h.workCrew.lead}</p>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-8 gap-y-10">
              {workCrew.map((a) => {
                const c = h.workCrew.agents[a.slug];
                return (
                  <li key={a.slug} className="flex flex-col gap-3 border-t border-star/60 pt-5">
                    <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] font-bold tracking-[-0.02em]">
                      {a.name}{" "}
                      <span className="text-[0.8125rem] font-medium tracking-normal whitespace-nowrap text-star/60">
                        {c.role}
                      </span>
                    </h3>
                    <p className="max-w-[400px] text-[15px] leading-[1.6] text-pretty text-star/75">{c.body}</p>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-t border-star/25 pt-8">
              <div className="flex flex-col gap-1">
                <p className="text-[15px] text-star/60">
                  {b.offers["ai-agents"].name} · {h.workCrew.startsAt}
                </p>
                <p className="text-[clamp(22px,2vw,28px)] leading-[1.25] font-bold tracking-[-0.02em] tabular-nums">
                  {startsAt(agentsOffer, locale, b)}
                </p>
                <p className="text-[13px] text-star/60">{b.price.vat}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="text-[15px] text-star/75">
                  {h.workCrew.firstStep}{" "}
                  <Link
                    className="underline underline-offset-[3px] transition-colors hover:text-star/70"
                    href={href("/business/ai-setup")}
                  >
                    {b.offers["ai-setup"].name}
                  </Link>
                </p>
                <Link
                  className="inline-flex min-h-[52px] items-center gap-3 border border-star px-6 text-[15px] transition-colors hover:bg-star/10"
                  href={href("/business/ai-agents")}
                >
                  {b.offers["ai-agents"].name} <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Big action list */}
        <section className="page-x flex flex-col py-[clamp(72px,9vw,128px)]">
          {actions.map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className="flex items-center justify-between gap-6 py-1 text-ink max-tab:py-2.5 transition-colors hover:text-muted"
            >
              <span className="text-[clamp(48px,7vw,104px)] leading-[1.08] font-extrabold tracking-[-0.035em]">
                {a.label}
              </span>
              <ChevronRightLarge className="flex-none max-tab:size-7" />
            </Link>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
