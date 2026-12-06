import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Starfield } from "@/components/brand";
import {
  ArrowRight,
  ArrowRightLong,
  ArrowUpRight,
  ChevronRightLarge,
} from "@/components/icons";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { localizeProducts, productHref } from "@/components/products";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import heroTree from "@/public/images/hero-tree.png";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, t, path: "/" });
}

export default async function Home() {
  const { t, href } = await getI18n();
  const h = t.home;
  const products = localizeProducts(t);
  const actions = [
    { label: h.actions.getPhotoStar, href: href("/photostar") },
    { label: h.actions.allProducts, href: href("/products") },
    { label: h.actions.workWithUs, href: href("/collaborate") },
  ];

  return (
    <div className="w-full bg-paper text-ink">
      <AnnouncementBar
        message={h.announcement}
        linkLabel={h.announcementLink}
        href={href("/photostar")}
      />
      <SiteHeader />

      {/* Hero */}
      <section
        id="top"
        className="flex min-h-[800px] flex-col bg-stone text-ink max-tab:min-h-[620px]"
      >
        <div className="page-x flex flex-col items-start gap-6 pt-[clamp(56px,7vw,96px)]">
          <div className="flex flex-col gap-5">
            <h1 className="max-w-[920px] text-[clamp(40px,5.6vw,80px)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">
              {h.title}
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.55] text-muted text-pretty">{h.lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-3 max-tab:flex-col max-tab:items-start">
            <Link className="btn-outline" href="#products">
              {h.ourProducts} <ArrowRight />
            </Link>
            <Link className="btn-outline" href="#why">
              {h.ourPrinciple} <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="flex min-h-[380px] flex-1 items-end justify-center overflow-hidden max-tab:min-h-[220px]">
          <Image
            src={heroTree}
            alt={h.heroAlt}
            preload
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="block h-auto w-[min(1400px,100%)]"
          />
        </div>
      </section>

      {/* Product split grid */}
      <section id="products" className="border-b border-line">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-px bg-line">
          {products.map((p) => (
            <div
              key={p.name}
              className="flex aspect-square flex-col gap-5 bg-paper px-[clamp(20px,2.4vw,36px)] py-[clamp(32px,3vw,48px)]"
            >
              <div className="flex flex-col items-start gap-1.5">
                <h2 className="text-[clamp(24px,2vw,28px)] font-bold tracking-[-0.02em]">
                  {p.name}{" "}
                  <span className="text-[13px] tracking-normal text-muted">{p.tag}</span>
                </h2>
                <p className="text-sm leading-normal">{p.blurb}</p>
                <Link className="text-link" href={href(productHref(p))}>
                  {t.common.learnMore} <ArrowRight size={12} strokeWidth={1.5} />
                </Link>
              </div>
              <div className="relative min-h-[120px] flex-1">
                <Image
                  src={p.art}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1120px) 25vw, (min-width: 560px) 50vw, 100vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Big action list */}
      <section className="page-x flex flex-col py-[clamp(72px,9vw,128px)]">
        {actions.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="flex items-center justify-between gap-6 py-1 text-ink transition-colors hover:text-muted"
          >
            <span className="text-[clamp(48px,7vw,104px)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              {a.label}
            </span>
            <ChevronRightLarge className="flex-none max-tab:size-7" />
          </Link>
        ))}
      </section>

      {/* Why simple is hard */}
      <section id="why" className="flex min-h-[680px] items-center bg-stone-deep max-tab:min-h-0">
        <div className="page-x flex flex-wrap items-center gap-x-16 gap-y-12 py-[clamp(64px,8vw,112px)]">
          <div className="flex max-w-[460px] min-w-0 flex-[1_1_360px] flex-col items-start gap-4">
            <h2 className="text-[clamp(26px,2.4vw,32px)] leading-[1.15] font-bold tracking-[-0.02em]">
              <span className="block">{h.whyTitle}</span>
              <span className="block text-muted-strong">{h.whySubtitle}</span>
            </h2>
            <p className="text-[15px] leading-[1.55]">{h.whyBody}</p>
            <div className="pt-4">
              <Link className="btn-outline" href={href("/company")}>
                {t.common.readMore} <ArrowRight />
              </Link>
            </div>
          </div>
          <div className="flex min-w-0 flex-[2_1_520px] items-center justify-center">
            <WhyDiagram />
          </div>
        </div>
      </section>

      {/* Space: the brand's starfield, with the one word it stands for */}
      <section id="about" className="relative overflow-hidden bg-space text-star">
        <Starfield />
        <div className="page-x relative flex flex-wrap items-center gap-x-12 gap-y-8 py-[clamp(80px,10vw,144px)]">
          <div className="flex items-center gap-[clamp(12px,2vw,28px)]">
            <ArrowUpRight className="h-auto w-[clamp(36px,4vw,56px)] flex-none max-tab:hidden" />
            <span className="text-[clamp(88px,13vw,196px)] leading-[0.9] font-extrabold tracking-[-0.04em] max-tab:text-[clamp(72px,22vw,120px)]">
              {h.giantWord}
            </span>
          </div>
          <div className="flex max-w-[560px] min-w-0 flex-[1_1_360px] flex-col items-start gap-2.5">
            <p className="text-[15px] font-bold">{h.aboutTitle}</p>
            <p className="text-[15px] leading-[1.55] text-star/75">{h.aboutBody}</p>
            <Link className="text-link text-star hover:text-star/70" href={href("/company")}>
              {h.aboutLink} <ArrowRight size={12} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Underlined link row */}
      <section className="page-x pt-[clamp(56px,7vw,96px)] pb-[clamp(56px,7vw,96px)]">
        <div className="pb-6 tab:hidden">
          <ArrowUpRight width={40} height={40} className="block" />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-4">
          {h.pillars.map((label) => (
            <Link
              key={label}
              href="#products"
              className="flex items-center justify-between gap-4 border-b border-ink py-4 text-ink transition-colors hover:border-muted hover:text-muted"
            >
              <span className="text-[clamp(22px,1.8vw,26px)] tracking-[-0.01em]">{label}</span>
              <ArrowRightLong />
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function WhyDiagram() {
  return (
    <svg viewBox="0 0 640 300" className="block h-auto w-full" aria-hidden="true">
      <g fill="none" stroke="#1A1A1A" strokeWidth="0.7" strokeOpacity="0.7" transform="translate(110 150)">
        {[0, 20, 40, 60, 80, 100, 120, 140, 160].map((deg) => (
          <ellipse key={deg} rx="90" ry="26" transform={`rotate(${deg})`} />
        ))}
      </g>
      <defs>
        <pattern id="why-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect x="10" y="10" width="4" height="4" fill="#1A1A1A" />
        </pattern>
      </defs>
      <rect x="250" y="78" width="144" height="144" fill="url(#why-dots)" />
      <line x1="210" y1="150" x2="238" y2="150" stroke="#1A1A1A" strokeWidth="0.75" />
      <line x1="406" y1="150" x2="474" y2="150" stroke="#1A1A1A" strokeWidth="0.75" />
      <rect x="490" y="104" width="92" height="92" className="fill-accent" />
      <line x1="0" y1="270" x2="640" y2="270" stroke="#1A1A1A" strokeOpacity="0.3" strokeWidth="0.75" />
    </svg>
  );
}
