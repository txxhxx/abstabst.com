import Link from "next/link";
import { getI18n } from "@/dictionaries";
import { languageOptions } from "@/dictionaries/languages";
import { SpaceSymbol, Wordmark } from "./brand";
import { ArrowRight, PlusMinusIcon } from "./icons";
import { LanguageSwitch } from "./language-switch";
import { offerPath, offers } from "./business";
import { productHref, products } from "./products";
import { SOCIAL_PROFILES } from "@/lib/seo";

const footLink = "py-[5px] text-sm text-ink transition-colors hover:text-muted";

function FooterLink({ label, href, external }: { label: string; href: string; external?: boolean }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={footLink}>
      {label}
    </a>
  ) : (
    <Link href={href} className={footLink}>
      {label}
    </Link>
  );
}

export async function SiteFooter() {
  const { locale, t, href } = await getI18n();
  const f = t.footer;
  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: f.products,
      links: products.map((p) => ({ label: p.name, href: href(productHref(p)) })),
    },
    {
      title: f.company,
      links: [
        { label: f.identity, href: href("/company") },
        { label: f.leadership, href: href("/company/leadership") },
        { label: f.principles, href: href("/company#principles") },
      ],
    },
    {
      title: f.business,
      links: [
        { label: t.nav.businessOverview, href: href("/business") },
        { label: t.nav.whyAbx, href: href("/business/why-abx") },
        ...offers.map((o) => ({ label: t.business.offers[o.slug].name, href: href(offerPath(o.slug)) })),
        { label: t.nav.businessPricing, href: href("/business/pricing") },
      ],
    },
    { title: f.support, links: [{ label: f.contact, href: href("/business/contact") }] },
    { title: f.follow, links: [{ label: "X", href: SOCIAL_PROFILES.x, external: true }] },
  ];

  return (
    <footer className="bg-mist text-ink">
      <div className="page-x flex flex-col gap-14 pt-[clamp(56px,6vw,80px)] pb-10">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col items-start gap-6">
            <Link href={href("/")} aria-label={t.nav.home} className="transition-opacity hover:opacity-80">
              <Wordmark className="w-[120px]" />
            </Link>
            <p className="max-w-[320px] text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">
              {f.subscribeTitle}
            </p>
            <a className="btn-outline" href={SOCIAL_PROFILES.x} target="_blank" rel="noopener noreferrer">
              {f.subscribe} <ArrowRight />
            </a>
          </div>

          {/* Mobile: accordion */}
          <div className="w-full border-t border-line-strong tab:hidden">
            {columns.map((col) => (
              <details key={col.title} className="acc border-b border-line-strong">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between text-base">
                  {col.title}
                  <PlusMinusIcon />
                </summary>
                <div className="flex flex-col pb-4">
                  {col.links.map((l) => (
                    <FooterLink key={l.label} {...l} />
                  ))}
                </div>
              </details>
            ))}
          </div>

          {/* Desktop: columns */}
          <div className="hidden min-w-0 flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-8 tab:grid">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col">
                <span className="pb-2 text-[13px] text-muted">{col.title}</span>
                {col.links.map((l) => (
                  <FooterLink key={l.label} {...l} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-5">
          <div className="flex flex-wrap items-center gap-x-5">
            <SpaceSymbol size={48} className="mr-1 max-tab:hidden" />
            <span className="py-1.5 text-xs text-muted">{f.rights}</span>
            <Link className="py-1.5 text-xs text-ink hover:text-muted" href={href("/privacy")}>
              {f.privacy}
            </Link>
            <Link className="py-1.5 text-xs text-ink hover:text-muted" href={href("/terms")}>
              {f.terms}
            </Link>
          </div>
          <LanguageSwitch
            current={locale}
            options={languageOptions}
            label={t.language.switchLabel}
            className="py-1.5 text-[13px]"
            linkClassName="text-ink transition-colors hover:text-muted"
          />
        </div>
      </div>
    </footer>
  );
}
