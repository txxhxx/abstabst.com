import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Starfield } from "@/components/brand";
import { getOffer } from "@/components/business";
import { h2, sectionY, startsAt } from "@/components/business-ui";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { AgentsSketch, BlueprintSketch, ForgeSketch } from "@/components/nav-sketches";
import { buildCrew, layers, workCrew, type LayerSlug } from "@/components/platform";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import heroTree from "@/public/images/hero-tree.png";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, t, path: "/" });
}

const layerArt: Record<LayerSlug, typeof BlueprintSketch> = {
  blueprint: BlueprintSketch,
  forge: ForgeSketch,
  agents: AgentsSketch,
};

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
              <Link className="btn-outline" href="#build-crew">
                {h.meetAgents} <ArrowRight />
              </Link>
              <Link className="btn-outline" href="#platform">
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

        {/* Why simple is hard: the missing structure that the Blueprint supplies */}
        <section id="why" className="bg-stone-deep">
          <div className="page-x flex flex-wrap items-center gap-x-16 gap-y-12 py-[clamp(72px,9vw,128px)]">
            <div className="flex max-w-[30rem] min-w-0 flex-[1_1_360px] flex-col items-start gap-5">
              <h2 className="text-[clamp(26px,2.4vw,32px)] leading-[1.25] font-bold tracking-[-0.02em] text-balance">
                <span className="block">{h.whyTitle}</span>
                <span className="block text-muted-strong">{h.whySubtitle}</span>
              </h2>
              <p className="text-base leading-[1.65] text-pretty">{h.whyBody}</p>
              <div className="pt-3">
                <Link className="btn-outline" href={href("/business/why-abx")}>
                  {h.whyLink} <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="flex min-w-0 flex-[2_1_520px] items-center justify-center">
              <WhyDiagram />
            </div>
          </div>
        </section>

        {/* The platform: Blueprint, Forge, Agents */}
        <section id="platform" aria-labelledby="platform-title" className="border-b border-line">
          <div className={`page-x flex flex-col gap-5 ${sectionY} pb-[clamp(40px,5vw,64px)]`}>
            <Eyebrow>{h.platform.eyebrow}</Eyebrow>
            <h2 id="platform-title" className={h2}>
              {h.platform.title} <span className="block text-muted-strong">{h.platform.titleMuted}</span>
            </h2>
            <p className="max-w-[40rem] text-[17px] leading-[1.6] text-pretty text-muted">{h.platform.lead}</p>
          </div>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-px border-t border-line bg-line">
            {layers.map((l, i) => {
              const Art = layerArt[l.slug];
              const c = h.platform.layers[l.slug];
              return (
                <li
                  key={l.slug}
                  className="flex flex-col gap-4 bg-paper px-[clamp(20px,2.4vw,36px)] py-[clamp(32px,3vw,48px)]"
                >
                  <Art className="mb-2 block h-auto w-full max-w-[320px] self-center" />
                  <span aria-hidden="true" className="text-[13px] text-muted tabular-nums">0{i + 1}</span>
                  <h3 className="text-[clamp(26px,2.2vw,32px)] leading-[1.15] font-bold tracking-[-0.02em]">
                    {l.name}{" "}
                    <span className="text-[0.875rem] font-medium tracking-normal whitespace-nowrap text-muted">
                      {c.tag}
                    </span>
                  </h3>
                  <p className="max-w-[440px] text-[15px] leading-[1.6] text-pretty">{c.body}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Build Crew: the agents that make the client's product */}
        <section id="build-crew" aria-labelledby="build-crew-title">
          <div className={`page-x flex flex-col gap-5 ${sectionY} pb-[clamp(40px,5vw,64px)]`}>
            <Eyebrow>{h.buildCrew.eyebrow}</Eyebrow>
            <h2 id="build-crew-title" className={h2}>
              {h.buildCrew.title} <span className="block text-muted-strong">{h.buildCrew.titleMuted}</span>
            </h2>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-px border-y border-line bg-line">
            {buildCrew.map((a) => {
              const c = h.buildCrew.agents[a.slug];
              return (
                <li
                  key={a.slug}
                  className="flex flex-col gap-5 bg-paper px-[clamp(20px,2.4vw,36px)] py-[clamp(28px,2.6vw,40px)]"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] font-bold tracking-[-0.02em]">
                      {a.name}{" "}
                      <span className="text-[0.8125rem] font-medium tracking-normal whitespace-nowrap text-muted">
                        {c.role}
                      </span>
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-pretty">{c.body}</p>
                  </div>
                  <dl className="flex flex-col gap-3 border-t border-line pt-4 text-[14px] leading-[1.5]">
                    <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-3">
                      <dt className="text-muted">{h.buildCrew.stagesLabel}</dt>
                      <dd>{a.stages.map((s) => t.portal.stages[s]).join(" · ")}</dd>
                    </div>
                    <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-3">
                      <dt className="text-muted">{h.buildCrew.outputsLabel}</dt>
                      <dd>{c.outputs.join(" · ")}</dd>
                    </div>
                  </dl>
                  <Link className="text-link mt-auto self-start" href={href(a.path)}>
                    {c.link}
                    <span className="sr-only">: {a.name}</span>
                    <ArrowRight size={12} strokeWidth={1.5} />
                  </Link>
                </li>
              );
            })}
          </ul>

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
                <p className="text-[clamp(22px,2vw,28px)] leading-[1.25] font-bold tracking-[-0.02em]">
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

function WhyDiagram() {
  return (
    <svg
      viewBox="0 0 640 300"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#1A1A1A"
        strokeWidth="0.7"
        strokeOpacity="0.7"
        transform="translate(110 150)"
      >
        {[0, 20, 40, 60, 80, 100, 120, 140, 160].map((deg) => (
          <ellipse key={deg} rx="90" ry="26" transform={`rotate(${deg})`} />
        ))}
      </g>
      <defs>
        <pattern
          id="why-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <rect x="10" y="10" width="4" height="4" fill="#1A1A1A" />
        </pattern>
      </defs>
      <rect x="250" y="78" width="144" height="144" fill="url(#why-dots)" />
      <line
        x1="210"
        y1="150"
        x2="238"
        y2="150"
        stroke="#1A1A1A"
        strokeWidth="0.75"
      />
      <line
        x1="406"
        y1="150"
        x2="474"
        y2="150"
        stroke="#1A1A1A"
        strokeWidth="0.75"
      />
      <rect x="490" y="104" width="92" height="92" className="fill-accent" />
      <line
        x1="0"
        y1="270"
        x2="640"
        y2="270"
        stroke="#1A1A1A"
        strokeOpacity="0.3"
        strokeWidth="0.75"
      />
    </svg>
  );
}
