import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightLarge } from "@/components/icons";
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
    path: "/company/leadership",
    title: t.leadership.metaTitle,
    description: t.leadership.metaDescription,
  });
}

export default async function LeadershipPage() {
  const { locale, t, href } = await getI18n();
  const c = t.leadership;
  return (
    <div className="w-full bg-white text-ink">
      <JsonLd
        data={breadcrumbJsonLd(locale, t, [
          [t.company.metaTitle, "/company"],
          [t.leadership.metaTitle, "/company/leadership"],
        ])}
      />
      <SiteHeader current="/company/leadership" />

      {/* Hero */}
      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-5 py-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">{c.eyebrow}</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            {c.title}
            <span className="block text-muted">{c.titleMuted}</span>
          </h1>
        </div>
      </section>

      {/* People */}
      <section className="page-x py-[clamp(56px,7vw,96px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-8 gap-y-12">
          {c.leaders.map((l, i) => (
            <div key={i} className="flex flex-col gap-4 border-t border-ink pt-5">
              <div aria-hidden="true" className="aspect-[4/5] w-full bg-stone" />
              <div className="flex flex-col gap-1">
                <h2 className="text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">
                  {l.name}
                </h2>
                <p className="text-[13px] text-muted">{l.role}</p>
              </div>
              <p className="text-[15px] leading-[1.6] text-pretty text-ink-soft">{l.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next */}
      <section className="page-x flex flex-col border-t border-line py-[clamp(56px,7vw,96px)]">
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
