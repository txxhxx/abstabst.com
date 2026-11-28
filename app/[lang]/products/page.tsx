import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { localizeProducts } from "@/components/products";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/dictionaries";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/products",
    title: t.productsPage.metaTitle,
    description: t.productsPage.metaDescription,
  });
}

export default async function ProductsPage() {
  const { locale, t, href } = await getI18n();
  const c = t.productsPage;
  const products = localizeProducts(t);
  return (
    <div className="w-full bg-white text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[t.productsPage.metaTitle, "/products"]])} />
      <SiteHeader current="/products" />

      {/* Hero */}
      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-5 py-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">{c.eyebrow}</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            {c.title}
            <span className="block text-muted">{c.titleMuted}</span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{c.lead}</p>
        </div>
      </section>

      {/* Product rows */}
      <section className="border-b border-line">
        {products.map((p, i) => (
          <article
            key={p.slug}
            id={p.slug}
            className="grid scroll-mt-20 grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] border-t border-line first:border-t-0"
          >
            <div
              className={`flex flex-col justify-center gap-4 px-[clamp(20px,4vw,56px)] py-[clamp(40px,5vw,72px)] ${
                i % 2 ? "tab:order-2" : ""
              }`}
            >
              <p className="text-[13px] tracking-[0.04em] text-muted">
                0{i + 1} · {p.tag}
              </p>
              <h2 className="text-[clamp(32px,3.4vw,48px)] leading-[1.05] font-normal tracking-[-0.04em]">
                {p.name}
              </h2>
              <p className="max-w-[440px] text-[17px] leading-[1.6] text-pretty text-muted">
                {p.blurb}
              </p>
              <div className="pt-2">
                {p.href ? (
                  <Link className="btn-outline" href={href(p.href)}>
                    {t.common.learnMore} <ArrowRight />
                  </Link>
                ) : (
                  <span className="text-sm text-muted">{t.common.inDevelopment}</span>
                )}
              </div>
            </div>
            <div className="relative aspect-[16/10] bg-stone/40">
              <Image
                src={p.art}
                alt={p.alt}
                fill
                sizes="(min-width: 860px) 50vw, 100vw"
                className="object-contain p-[clamp(24px,4vw,56px)]"
              />
            </div>
          </article>
        ))}
      </section>

      {/* Next */}
      <section className="page-x flex flex-col py-[clamp(56px,7vw,96px)]">
        {[
          { label: t.common.ourIdentity, href: href("/company") },
          { label: t.common.workWithUs, href: href("/collaborate") },
        ].map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="flex items-center justify-between gap-6 py-1 text-ink transition-colors hover:text-muted"
          >
            <span className="text-[clamp(44px,6vw,88px)] leading-[1.08] font-normal tracking-[-0.045em]">
              {a.label}
            </span>
            <ChevronRightLarge className="flex-none max-tab:size-7" />
          </Link>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
}
