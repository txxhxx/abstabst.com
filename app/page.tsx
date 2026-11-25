import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import {
  ArrowRight,
  ArrowRightLong,
  ArrowUpRight,
  ChevronRightLarge,
} from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import heroTree from "@/public/images/hero-tree.png";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import folioArt from "@/public/images/folio.png";
import ledgerArt from "@/public/images/ledger.png";

const products = [
  {
    name: "PhotoStar",
    tag: "Digital assets",
    blurb: "Photos and files, gathered into one clear library.",
    href: "/photostar",
    art: photostarArt,
    alt: "Pencil sketch: a square frame holding a blue star",
  },
  {
    name: "Instance",
    tag: "Physical assets",
    blurb: "Name your things now, link the exact product later.",
    href: "#",
    art: instanceArt,
    alt: "Pencil sketch: one bent line ending in a blue square, a lamp in its simplest form",
  },
  {
    name: "Folio",
    tag: "Knowledge assets · Concept",
    blurb: "Notes, highlights and sources, kept as one body of knowledge.",
    href: "#",
    art: folioArt,
    alt: "Pencil sketch: a blue highlight above two lines of text",
  },
  {
    name: "Ledger",
    tag: "Financial assets · Concept",
    blurb: "Accounts and bills, reduced to what you own and owe.",
    href: "#",
    art: ledgerArt,
    alt: "Pencil sketch: one rising line ending in a blue dot",
  },
];

const actions = [
  { label: "Get PhotoStar", href: "/photostar" },
  { label: "All products", href: "#products" },
  { label: "Contact us", href: "#" },
];

const pillars = ["Possessions", "Knowledge", "Decisions"];

export default function Home() {
  return (
    <div className="w-full bg-white text-ink">
      <AnnouncementBar
        message="Meet PhotoStar — photo management for Android, from Abstract.inc."
        linkLabel="Learn more"
        href="/photostar"
      />
      <SiteHeader />

      {/* Hero */}
      <section
        id="top"
        className="flex min-h-[800px] flex-col bg-stone text-ink max-tab:min-h-[620px]"
      >
        <div className="page-x flex flex-col items-start gap-6 pt-[clamp(56px,7vw,96px)]">
          <div className="flex flex-col gap-3.5">
            <h1 className="text-[clamp(30px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em] text-muted">
              Abstraction for human complexity
            </h1>
            <p className="text-base leading-normal">
              Software that turns what you own, keep and know into structures you can live with.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-3 max-tab:flex-col max-tab:items-start">
            <Link className="btn-outline" href="#products">
              Our products <ArrowRight />
            </Link>
            <Link className="btn-outline" href="#why">
              Our principle <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="flex min-h-[380px] flex-1 items-end justify-center overflow-hidden max-tab:min-h-[220px]">
          <Image
            src={heroTree}
            alt="Pencil sketch of one tree in five stages, each removing one thing: the leaves become an outline, the shadow and twigs drop away, the outline becomes a circle, and finally the circle closes into a blue disc on a single line"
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
              className="flex aspect-square flex-col gap-5 bg-white px-[clamp(20px,2.4vw,36px)] py-[clamp(32px,3vw,48px)]"
            >
              <div className="flex flex-col items-start gap-1.5">
                <h2 className="text-[clamp(24px,2vw,28px)] font-normal tracking-[-0.03em]">
                  {p.name}{" "}
                  <span className="text-[13px] tracking-normal text-muted">{p.tag}</span>
                </h2>
                <p className="text-sm leading-normal">{p.blurb}</p>
                <Link className="text-link" href={p.href}>
                  Learn more <ArrowRight size={12} strokeWidth={1.5} />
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
            <span className="text-[clamp(48px,7vw,104px)] leading-[1.08] font-normal tracking-[-0.045em]">
              {a.label}
            </span>
            <ChevronRightLarge className="flex-none max-tab:size-7" />
          </Link>
        ))}
      </section>

      {/* Why abstraction matters */}
      <section id="why" className="flex min-h-[680px] items-center bg-stone-deep max-tab:min-h-0">
        <div className="page-x flex flex-wrap items-center gap-x-16 gap-y-12 py-[clamp(64px,8vw,112px)]">
          <div className="flex max-w-[460px] min-w-0 flex-[1_1_360px] flex-col items-start gap-4">
            <h2 className="text-[clamp(26px,2.4vw,32px)] leading-[1.15] font-normal tracking-[-0.03em]">
              <span className="block">Why abstraction matters</span>
              <span className="block text-muted-strong">
                Complexity is not the problem. The lack of structure is.
              </span>
            </h2>
            <p className="text-[15px] leading-[1.55]">
              Abstraction is how humans make sense of the world — by removing noise and keeping what
              matters. CallaumAcedi exists to bring that principle back into how we live and operate
              today.
            </p>
            <div className="pt-4">
              <Link className="btn-outline" href="#about">
                Read more <ArrowRight />
              </Link>
            </div>
          </div>
          <div className="flex min-w-0 flex-[2_1_520px] items-center justify-center">
            <WhyDiagram />
          </div>
        </div>
      </section>

      {/* Giant word */}
      <section
        id="about"
        className="page-x flex flex-wrap items-center gap-x-12 gap-y-8 pt-[clamp(64px,8vw,104px)]"
      >
        <div className="flex items-center gap-[clamp(12px,2vw,28px)]">
          <ArrowUpRight className="h-auto w-[clamp(36px,4vw,56px)] flex-none max-tab:hidden" />
          <span className="text-[clamp(88px,13vw,196px)] leading-[0.9] font-normal tracking-[-0.06em] max-tab:text-[clamp(72px,22vw,120px)]">
            Clarity
          </span>
        </div>
        <div className="flex max-w-[560px] min-w-0 flex-[1_1_360px] flex-col items-start gap-2.5">
          <p className="text-[15px] font-medium">Abstraction for human complexity</p>
          <p className="text-[15px] leading-[1.55]">
            Human progress has always depended on abstraction — turning complex problems into
            simple, usable structures. CallaumAcedi applies this principle to modern life,
            simplifying possessions, knowledge, and decisions into clarity people can live with.
          </p>
          <Link className="text-link" href="#why">
            About Abstract.inc <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Underlined link row */}
      <section className="page-x pt-[clamp(40px,5vw,64px)] pb-[clamp(56px,7vw,96px)]">
        <div className="pb-6 tab:hidden">
          <ArrowUpRight width={40} height={40} className="block" />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-4">
          {pillars.map((label) => (
            <Link
              key={label}
              href="#products"
              className="flex items-center justify-between gap-4 border-b border-ink py-4 text-ink transition-colors hover:border-muted hover:text-muted"
            >
              <span className="text-[clamp(22px,1.8vw,26px)] tracking-[-0.02em]">{label}</span>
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
      <g fill="none" stroke="#101114" strokeWidth="0.7" strokeOpacity="0.7" transform="translate(110 150)">
        {[0, 20, 40, 60, 80, 100, 120, 140, 160].map((deg) => (
          <ellipse key={deg} rx="90" ry="26" transform={`rotate(${deg})`} />
        ))}
      </g>
      <defs>
        <pattern id="why-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect x="10" y="10" width="4" height="4" fill="#101114" />
        </pattern>
      </defs>
      <rect x="250" y="78" width="144" height="144" fill="url(#why-dots)" />
      <line x1="210" y1="150" x2="238" y2="150" stroke="#101114" strokeWidth="0.75" />
      <line x1="406" y1="150" x2="474" y2="150" stroke="#101114" strokeWidth="0.75" />
      <rect x="490" y="104" width="92" height="92" className="fill-accent" />
      <line x1="0" y1="270" x2="640" y2="270" stroke="#101114" strokeOpacity="0.3" strokeWidth="0.75" />
    </svg>
  );
}
