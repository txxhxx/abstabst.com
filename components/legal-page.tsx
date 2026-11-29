import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { LegalDocument } from "@/content/legal/types";
import { getI18n } from "@/dictionaries";
import { htmlLang } from "@/lib/i18n";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Shared layout for /privacy and /terms: hero, table of contents, numbered sections. */
export async function LegalPage({
  doc,
  path,
  related,
}: {
  doc: LegalDocument;
  /** Unprefixed site path of this page. */
  path: string;
  /** The other legal page, linked at the end. */
  related: { label: string; path: string };
}) {
  const { locale, t, href } = await getI18n();
  const l = t.legal;
  const effective = new Intl.DateTimeFormat(htmlLang[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(doc.effectiveDate));

  return (
    <div className="w-full bg-white text-ink">
      <JsonLd data={breadcrumbJsonLd(locale, t, [[doc.title, path]])} />
      <SiteHeader current={path} />

      <section className="bg-stone">
        <div className="page-x flex flex-col items-start gap-5 py-[clamp(56px,7vw,96px)]">
          <p className="text-[13px] tracking-[0.04em] text-muted">{l.eyebrow}</p>
          <h1 className="max-w-[880px] text-[clamp(40px,5.4vw,80px)] leading-[1.02] font-normal tracking-[-0.045em]">
            {doc.title}
          </h1>
          <p className="text-[15px] text-muted">
            {l.effective} <time dateTime={doc.effectiveDate}>{effective}</time>
          </p>
        </div>
      </section>

      <div className="page-x grid gap-x-16 gap-y-12 py-[clamp(56px,7vw,96px)] nav:grid-cols-[240px_minmax(0,720px)]">
        <nav aria-label={l.contents} className="nav:sticky nav:top-24 nav:self-start">
          <p className="pb-3 text-[13px] text-muted">{l.contents}</p>
          <ol className="flex flex-col border-t border-line">
            {doc.sections.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <a
                  href={`#${s.id}`}
                  className="flex gap-3 py-2.5 text-sm text-ink transition-colors hover:text-muted"
                >
                  <span className="w-5 flex-none text-muted tabular-nums">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal-prose flex min-w-0 flex-col gap-14">
          <div className="text-[17px] leading-[1.7] text-ink-soft">{doc.intro}</div>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-ink pt-5">
              <h2 className="mb-5 flex gap-3 text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.02em]">
                <span className="text-muted tabular-nums">{i + 1}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}

          <Link
            href={href(related.path)}
            className="text-link self-start border-t border-line pt-6 text-[15px]"
          >
            {related.label} →
          </Link>
        </article>
      </div>

      <SiteFooter />
    </div>
  );
}

/** Small building blocks for legal copy, so the content files stay readable. */
export const P = ({ children }: { children: ReactNode }) => <p>{children}</p>;

export const UL = ({ children }: { children: ReactNode }) => <ul>{children}</ul>;

export const H3 = ({ children }: { children: ReactNode }) => <h3>{children}</h3>;

export const A = ({ href, children }: { href: string; children: ReactNode }) => {
  const external = /^https?:/.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
};

/** Two-column facts table (label → value), e.g. what data an app keeps and where. */
export const Facts = ({ rows }: { rows: [ReactNode, ReactNode][] }) => (
  <dl className="legal-facts">
    {rows.map(([k, v], i) => (
      <div key={i}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);
