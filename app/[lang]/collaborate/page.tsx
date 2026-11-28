import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlusMinusIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT_EMAIL } from "@/components/site-nav";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import { getI18n } from "@/dictionaries";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { BriefForm } from "./brief-form";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    t,
    path: "/collaborate",
    title: t.collaborate.metaTitle,
    description: t.collaborate.metaDescription,
  });
}

const eyebrow = "text-[13px] tracking-[0.04em] text-muted";
const h2 = "text-[clamp(28px,2.8vw,40px)] leading-[1.12] font-normal tracking-[-0.03em]";

export default async function CollaboratePage() {
  const { locale, t, href } = await getI18n();
  const c = t.collaborate;
  const disciplines = [
    { ...c.disciplines.software, art: photostarArt, alt: t.products.photostar.alt },
    { ...c.disciplines.objects, art: instanceArt, alt: t.products.instance.alt },
  ];

  return (
    <div className="w-full bg-white text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[t.collaborate.metaTitle, "/collaborate"]])} />
      <SiteHeader current="/collaborate" />

      {/* Hero */}
      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-6 py-[clamp(72px,10vw,152px)]">
          <p className={eyebrow}>{c.eyebrow}</p>
          <h1 className="max-w-[960px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            {c.title}
            <span className="block text-muted">{c.titleMuted}</span>
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.6] text-pretty">{c.lead}</p>
          <div className="flex flex-wrap gap-3 pt-3 max-tab:flex-col max-tab:items-start">
            <a className="btn-outline" href="#brief">
              {c.startProject} <ArrowRight />
            </a>
            <a className="btn-outline" href="#process">
              {c.howWeWork} <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="border-b border-line">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-px bg-line">
          {disciplines.map((d) => (
            <div
              key={d.eyebrow}
              className="flex flex-col gap-8 bg-white px-[clamp(20px,4vw,56px)] py-[clamp(40px,5vw,72px)]"
            >
              <div className="flex flex-col gap-2">
                <p className={eyebrow}>{d.eyebrow}</p>
                <h2 className="text-[clamp(26px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]">
                  {d.title}
                </h2>
              </div>
              <div className="relative aspect-[16/9]">
                <Image
                  src={d.art}
                  alt={d.alt}
                  fill
                  sizes="(min-width: 860px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <ul className="flex flex-col border-t border-line">
                {d.items.map((item) => (
                  <li key={item} className="border-b border-line py-3 text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-16">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
            <h2 className={h2}>
              {c.processTitle}
              <span className="block text-muted-strong">{c.processSubtitle}</span>
            </h2>
            <Link className="text-link" href={href("/company#principles")}>
              {c.processLink} <ArrowRight size={12} strokeWidth={1.5} />
            </Link>
          </div>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-10">
            {c.process.map((s, i) => (
              <li key={i} className="flex flex-col gap-3 border-t border-ink pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[13px] text-muted">0{i + 1}</span>
                  <span className="text-[13px] text-muted">{s.time}</span>
                </div>
                <h3 className="text-[clamp(24px,2vw,28px)] tracking-[-0.03em]">{s.title}</h3>
                <p className="text-[15px] leading-[1.6] text-pretty text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-stone-deep">
        <div className="page-x flex flex-col gap-[clamp(40px,5vw,64px)] py-[clamp(72px,9vw,128px)]">
          <h2 className={h2}>
            {c.modelsTitle}
            <span className="block text-muted-strong">{c.modelsSubtitle}</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            {c.models.map((m) => (
              <div key={m.title} className="flex flex-col gap-5 bg-white p-[clamp(24px,2.6vw,40px)]">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] text-muted">{m.fit}</span>
                  <h3 className="text-[clamp(30px,2.8vw,40px)] leading-none tracking-[-0.035em]">
                    {m.title}
                  </h3>
                </div>
                <p className="flex-1 text-[15px] leading-[1.6] text-pretty">{m.body}</p>
                <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="text-muted">{c.typicalLength}</span>
                  <span>{m.length}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fit */}
      <section className="page-x grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-x-16 gap-y-12 py-[clamp(72px,9vw,128px)]">
        <div className="flex flex-col gap-6">
          <h2 className={h2}>{c.fitTitle}</h2>
          <ul className="flex flex-col border-t border-ink">
            {c.fit.map((f) => (
              <li key={f} className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.5]">
                <span aria-hidden="true" className="mt-[9px] size-2 flex-none bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <h2 className={`${h2} text-muted`}>{c.notFitTitle}</h2>
          <ul className="flex flex-col border-t border-ink/40">
            {c.notFit.map((f) => (
              <li
                key={f}
                className="flex gap-4 border-b border-line py-4 text-[17px] leading-[1.5] text-muted"
              >
                <span aria-hidden="true" className="mt-[9px] size-2 flex-none border border-muted" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brief */}
      <section id="brief" className="scroll-mt-16 bg-mist">
        <div className="page-x flex flex-wrap gap-x-16 gap-y-12 py-[clamp(72px,9vw,128px)]">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
            <h2 className="text-[clamp(36px,4.4vw,64px)] leading-none font-normal tracking-[-0.04em]">
              {c.briefTitle}
            </h2>
            <p className="max-w-[380px] text-[17px] leading-[1.6] text-pretty text-muted">
              {c.briefBody}
            </p>
            <p className="pt-2 text-sm text-muted">
              {c.preferEmail}{" "}
              <a className="text-ink underline underline-offset-[3px]" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_520px]">
            <BriefForm t={t.briefForm} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-x flex flex-wrap gap-x-16 gap-y-8 py-[clamp(72px,9vw,128px)]">
        <h2 className={`${h2} min-w-0 flex-[1_1_300px]`}>{c.faqTitle}</h2>
        <div className="min-w-0 flex-[2_1_520px] border-t border-ink">
          {c.faqs.map((f) => (
            <details key={f.q} className="acc border-b border-line">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-[clamp(17px,1.4vw,19px)]">
                {f.q}
                <PlusMinusIcon className="flex-none" />
              </summary>
              <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-pretty text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
