import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { products } from "@/components/products";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Software from Abstract for the things people own, keep and know: PhotoStar, Instance, Folio and Ledger.",
};

export default function ProductsPage() {
  return (
    <div className="w-full bg-white text-ink">
      <SiteHeader current="Products" />

      {/* Hero */}
      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-5 py-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">Products</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            Four kinds of assets.
            <span className="block text-muted">One way of keeping them.</span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">
            Each product takes one part of life that tends to sprawl — files, things, knowledge,
            money — and reduces it to a structure you can live with.
          </p>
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
                  <Link className="btn-outline" href={p.href}>
                    Learn more <ArrowRight />
                  </Link>
                ) : (
                  <span className="text-sm text-muted">In development</span>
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
          { label: "Our identity", href: "/company" },
          { label: "Work with us", href: "/collaborate" },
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
