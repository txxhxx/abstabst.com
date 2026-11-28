import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRightLarge } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import heroTree from "@/public/images/hero-tree.png";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import { getI18n } from "@/dictionaries";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/company",
    title: t.company.metaTitle,
    description: t.company.metaDescription,
  });
}

export default async function AboutPage() {
  const { locale, t, href } = await getI18n();
  const c = t.company;
  return (
    <div className="w-full bg-white text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[t.company.metaTitle, "/company"]])} />
      <SiteHeader current="/company" />

      {/* Hero */}
      <section className="flex min-h-[760px] flex-col bg-stone max-tab:min-h-[600px]">
        <div className="page-x flex flex-col items-start gap-5 pt-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">{c.eyebrow}</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            {c.title}
            <span className="block text-muted">{c.titleMuted}</span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-pretty">{c.lead}</p>
        </div>
        <div className="flex min-h-[320px] flex-1 items-end justify-center overflow-hidden max-tab:min-h-[200px]">
          <Image
            src={heroTree}
            alt={t.common.treeAlt}
            preload
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="block h-auto w-[min(1400px,100%)]"
          />
        </div>
      </section>

      {/* The method, read off the tree */}
      <section className="border-b border-line">
        <div className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-8 gap-y-6 py-[clamp(40px,5vw,64px)]">
          {c.stages.map((s, i) => (
            <div key={s.label} className="flex flex-col gap-1.5 border-t border-ink pt-4">
              <span className="text-[13px] text-muted">0{i + 1}</span>
              <span className="text-[clamp(20px,1.6vw,24px)] tracking-[-0.02em]">{s.label}</span>
              <span className="text-sm leading-normal text-muted">{s.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Name */}
      <section className="page-x flex flex-wrap items-end gap-x-16 gap-y-8 py-[clamp(72px,9vw,128px)]">
        <span className="text-[clamp(88px,13vw,196px)] leading-[0.9] font-normal tracking-[-0.06em] max-tab:text-[clamp(72px,22vw,120px)]">
          Abstract
        </span>
        <div className="flex max-w-[520px] min-w-0 flex-[1_1_320px] flex-col gap-3 pb-3">
          <p className="text-[15px] font-medium">{c.nameDefinition}</p>
          <p className="text-[15px] leading-[1.6] text-pretty">{c.nameBody}</p>
        </div>
      </section>

      {/* Principles */}
      <section id="principles" className="bg-stone-deep">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <h2 className="max-w-[640px] text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]">
            {c.principlesTitle}
            <span className="block text-muted-strong">{c.principlesSubtitle}</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-px bg-ink/15">
            {c.principles.map((p, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 bg-stone-deep py-8 pr-[clamp(0px,3vw,40px)] tab:px-[clamp(20px,2.4vw,36px)]"
              >
                <span className="text-[13px] text-muted">0{i + 1}</span>
                <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-ink-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two materials */}
      <section className="border-b border-line">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-px bg-line">
          {[
            { ...c.materials.software, art: photostarArt, alt: t.products.photostar.alt },
            { ...c.materials.objects, art: instanceArt, alt: t.products.instance.alt },
          ].map((m) => (
            <div
              key={m.eyebrow}
              className="flex flex-col gap-6 bg-white px-[clamp(20px,4vw,56px)] py-[clamp(40px,5vw,72px)]"
            >
              <div className="flex max-w-[480px] flex-col gap-2.5">
                <p className="text-[13px] tracking-[0.04em] text-muted">{m.eyebrow}</p>
                <h3 className="text-[clamp(26px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]">
                  {m.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-muted">{m.body}</p>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={m.art}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 860px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio model */}
      <section className="page-x flex flex-wrap gap-x-16 gap-y-10 py-[clamp(72px,9vw,128px)]">
        <h2 className="min-w-0 flex-[1_1_320px] text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]">
          {c.studioTitle}
          <span className="block text-muted">{c.studioTitleMuted}</span>
        </h2>
        <div className="flex max-w-[640px] min-w-0 flex-[2_1_420px] flex-col gap-5 text-[17px] leading-[1.6] text-pretty">
          {c.studioBody.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <div className="pt-2">
            <Link className="btn-outline" href={href("/collaborate")}>
              {t.common.workWithUs} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="page-x flex flex-col border-t border-line py-[clamp(56px,7vw,96px)]">
        {[
          { label: t.common.ourProducts, href: href("/products") },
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
