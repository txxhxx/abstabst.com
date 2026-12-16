import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Wordmark } from "@/components/brand";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import type { Dictionary } from "@/dictionaries/en";
import { JsonLd } from "@/components/json-ld";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  organizationRef,
  pageMetadata,
  SOCIAL_PROFILES,
} from "@/lib/seo";
import { htmlLang, localePath } from "@/lib/i18n";
import photostarArt from "@/public/images/photostar.png";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/photostar",
    title: "PhotoStar",
    description: t.photostar.metaDescription,
  });
}

const bodyMuted = "text-[17px] leading-[1.6] text-muted text-pretty";

export default async function PhotoStarPage() {
  const { locale, t, href } = await getI18n();
  const c = t.photostar;
  const facts = [
    { label: c.facts.platform, value: c.values.platform },
    { label: c.facts.price, value: c.values.price },
    { label: c.facts.version, value: c.values.version },
    { label: c.facts.size, value: c.values.size },
  ];
  const subLinks = [
    { label: c.subLinks.overview, href: "#overview" },
    { label: c.subLinks.details, href: "#details" },
    { label: c.subLinks.features, href: "#features" },
  ];

  return (
    <div className="w-full bg-paper text-ink">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, t, [
            [t.productsPage.metaTitle, "/products"],
            ["PhotoStar", "/photostar"],
          ]),
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: "PhotoStar",
            description: c.metaDescription,
            url: absoluteUrl(localePath(locale, "/photostar")),
            image: absoluteUrl(photostarArt.src),
            operatingSystem: "Android",
            applicationCategory: "PhotographyApplication",
            inLanguage: htmlLang[locale],
            publisher: organizationRef,
            // TODO: add `offers` (price) and `downloadUrl` (Play Store) at launch — Google
            // shows app rich results only once both price and ratings exist.
          },
        ]}
      />
      <AnnouncementBar
        message={c.announcement}
        linkLabel={c.announcementLink}
        href="#"
      />
      <SiteHeader current="/photostar" />

      {/* Product sub-nav */}
      <div className="sticky top-[65px] z-10 border-b border-line bg-paper/95">
        <div className="mx-auto flex min-h-[60px] max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-[clamp(16px,3vw,40px)] py-1.5">
          <div className="flex flex-wrap items-center gap-x-7">
            <span className="text-[15px] font-medium">PhotoStar</span>
            <div className="flex flex-wrap gap-x-7 max-tab:hidden">
              {subLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="py-3 text-[15px] text-ink transition-colors hover:text-muted"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <a className="btn btn-dark btn-sm" href="#">
            {c.getApp}
          </a>
        </div>
      </div>

      {/* Hero */}
      <section
        id="overview"
        className="flex min-h-[800px] flex-col bg-stone text-ink max-tab:min-h-[620px]"
      >
        <div className="flex min-h-[380px] flex-1 items-center justify-center overflow-hidden pt-12 max-tab:min-h-[220px]">
          <Image
            src={photostarArt}
            alt={t.products.photostar.alt}
            preload
            sizes="(min-width: 600px) 420px, 70vw"
            className="block h-auto w-[min(420px,70%)]"
          />
        </div>
        <div className="page-x pt-10 pb-[clamp(40px,4vw,52px)]">
          <div className="inline-flex max-w-full flex-wrap items-start gap-x-12 gap-y-4 border-t border-ink/40 pt-4">
            <h1 className="text-[clamp(28px,2.4vw,34px)] leading-[1.1] font-bold tracking-[-0.03em]">
              PhotoStar
            </h1>
            <dl className="grid grid-cols-[auto_auto] gap-x-6 text-sm leading-[1.45]">
              <dt className="pb-2.5 text-muted">{c.facts.price}</dt>
              <dd className="pb-2.5">{c.values.price}</dd>
              <dt className="text-muted">{c.facts.platform}</dt>
              <dd>{c.values.platform}</dd>
              <dt className="text-muted">{c.facts.version}</dt>
              <dd>{c.values.version}</dd>
              <dt className="text-muted">{c.facts.size}</dt>
              <dd>{c.values.size}</dd>
            </dl>
          </div>
        </div>
      </section>

      {/* Details */}
      <section id="details" className="page-x-tight py-[clamp(48px,6vw,80px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-y-8">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-2 border-l border-line px-6 py-1">
              <span className="text-[clamp(28px,2.6vw,36px)] font-bold tracking-[-0.02em]">
                {f.value}
              </span>
              <span className="text-[13px] text-muted">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-line">
        <div className="page-x-tight flex flex-col gap-[clamp(56px,7vw,96px)] py-[clamp(72px,9vw,128px)]">
          {/* 01: full width */}
          <div className="flex flex-col gap-8">
            <div className="flex aspect-[21/9] items-center justify-center bg-fog">
              <BrowseArt />
            </div>
            <div className="flex flex-wrap gap-x-16 gap-y-4">
              <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
                <h2 className="text-[clamp(32px,3.6vw,52px)] leading-[1.05] font-bold tracking-[-0.02em]">
                  {c.browse.title}
                </h2>
              </div>
              <p className="max-w-[520px] min-w-0 flex-[1_1_360px] self-end text-lg leading-[1.6] text-pretty text-muted">
                {c.browse.body}
              </p>
            </div>
          </div>

          {/* 02 + 03: two columns */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-4 gap-y-14">
            <div className="flex flex-col gap-7">
              <div className="flex aspect-[4/3] items-center justify-center bg-ink">
                <OrganizeArt />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[clamp(28px,2.6vw,38px)] leading-[1.1] font-bold tracking-[-0.02em]">
                  {c.organize.title}
                </h3>
                <p className={`max-w-[480px] ${bodyMuted}`}>
                  {c.organize.body}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-7">
              <div className="flex aspect-[4/3] items-center justify-center bg-fog">
                <svg viewBox="0 0 200 150" className="block h-auto w-[40%]" aria-hidden="true">
                  <polygon
                    points="100,20 112,58 152,59 120,83 131,121 100,98 69,121 80,83 48,59 88,58"
                    className="fill-accent"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[clamp(28px,2.6vw,38px)] leading-[1.1] font-bold tracking-[-0.02em]">
                  {c.keep.title}
                </h3>
                <p className={`max-w-[480px] ${bodyMuted}`}>
                  {c.keep.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-fog">
        <div className="page-x-tight flex flex-wrap items-end justify-between gap-8 py-[clamp(64px,8vw,112px)]">
          <div className="flex flex-col gap-3">
            <h2 className="text-[clamp(36px,4.4vw,64px)] leading-none font-bold tracking-[-0.03em]">
              {c.ctaTitle}
            </h2>
            <p className="text-[17px] leading-normal text-muted">{c.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-dark" href="#">
              {c.getApp}
            </a>
            <Link className="btn btn-ghost-dark" href={href("/products")}>
              {c.allProducts}
            </Link>
          </div>
        </div>
      </section>

      <PhotoStarFooter t={t} href={href} />
    </div>
  );
}

function BrowseArt() {
  const top = [20, 90, 160, 230, 300];
  const bottom = [20, 90, 230, 300];
  return (
    <svg viewBox="0 0 420 180" className="block h-auto w-[72%]" aria-hidden="true">
      <g fill="none" stroke="#1A1A1A" strokeWidth="0.75">
        {top.map((x) => (
          <rect key={`t${x}`} x={x} y="30" width="60" height="60" />
        ))}
        {bottom.map((x) => (
          <rect key={`b${x}`} x={x} y="100" width="60" height="60" />
        ))}
      </g>
      <rect x="160" y="100" width="60" height="60" className="fill-accent" />
      <line x1="380" y1="30" x2="380" y2="160" stroke="#1A1A1A" strokeWidth="0.75" />
      <rect x="377" y="44" width="6" height="28" fill="#1A1A1A" />
    </svg>
  );
}

function OrganizeArt() {
  return (
    <svg viewBox="0 0 200 150" className="block h-auto w-[66%]" aria-hidden="true">
      <g fill="none" stroke="#F6F3EA" strokeWidth="0.75">
        <rect x="20" y="25" width="70" height="45" />
        <rect x="110" y="25" width="70" height="45" />
        <rect x="20" y="85" width="70" height="45" />
      </g>
      <rect x="110" y="85" width="70" height="45" className="fill-accent" />
    </svg>
  );
}

const darkFootLink = "py-1.5 text-sm text-subtle transition-colors hover:text-paper";

function PhotoStarFooter({
  t,
  href,
}: {
  t: Dictionary;
  href: (path: string) => string;
}) {
  const f = t.footer;
  const cols: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: f.products,
      links: [
        { label: "PhotoStar", href: "#overview" },
        { label: "Instance", href: href("/products#instance") },
        { label: "Folio", href: href("/products#folio") },
        { label: "Ledger", href: href("/products#ledger") },
      ],
    },
    {
      title: f.company,
      links: [
        { label: f.identity, href: href("/company") },
        { label: f.leadership, href: href("/company/leadership") },
        { label: f.principles, href: href("/company#principles") },
        { label: t.common.workWithUs, href: href("/business") },
      ],
    },
    { title: f.follow, links: [{ label: "X", href: SOCIAL_PROFILES.x, external: true }] },
  ];
  return (
    <footer className="bg-space text-subtle">
      <div className="page-x-tight flex flex-col gap-14 pt-14 pb-8">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-8">
          <div className="flex flex-col gap-2">
            <Link href={href("/")} aria-label={t.nav.home} className="self-start transition-opacity hover:opacity-80">
              <Wordmark className="w-[96px]" />
            </Link>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-1">
              <span className="pb-2 text-[13px] text-paper">{c.title}</span>
              {c.links.map((l) =>
                l.external ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={darkFootLink}
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.label} href={l.href} className={darkFootLink}>
                    {l.label}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-paper/12 pt-6 text-[13px]">
          <span>{f.rights}</span>
        </div>
      </div>
    </footer>
  );
}
