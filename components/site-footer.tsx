import Link from "next/link";
import { ArrowRight, GlobeIcon, PlusMinusIcon } from "./icons";

const columns = [
  {
    title: "Products",
    links: [
      { label: "PhotoStar", href: "/photostar" },
      { label: "Instance", href: "/products#instance" },
      { label: "Folio", href: "/products#folio" },
      { label: "Ledger", href: "/products#ledger" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Identity", href: "/company" },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Principles", href: "/company#principles" },
      { label: "Work with us", href: "/collaborate" },
    ],
  },
  { title: "Support", links: [{ label: "Contact", href: "/collaborate#brief" }] },
];

const footLink = "py-[5px] text-sm text-ink transition-colors hover:text-muted";

export function SiteFooter() {
  return (
    <footer className="bg-mist text-ink">
      <div className="page-x flex flex-col gap-14 pt-[clamp(56px,6vw,80px)] pb-10">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col items-start gap-6">
            <p className="max-w-[320px] text-[clamp(22px,1.8vw,26px)] leading-[1.2] tracking-[-0.025em]">
              Get the latest from Abstract first
            </p>
            <a className="btn-outline" href="#">
              Subscribe <ArrowRight />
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
                    <Link key={l.label} href={l.href} className={footLink}>
                      {l.label}
                    </Link>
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
                  <Link key={l.label} href={l.href} className={footLink}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line-strong pt-5">
          <div className="flex flex-wrap items-center gap-x-5">
            <span className="py-1.5 text-xs text-muted">© 2026 Abstract. All rights reserved</span>
            <a className="py-1.5 text-xs text-ink hover:text-muted" href="#">
              Privacy
            </a>
            <a className="py-1.5 text-xs text-ink hover:text-muted" href="#">
              Terms
            </a>
          </div>
          <span className="flex items-center gap-2 py-1.5 text-[13px]">
            <GlobeIcon />
            English
          </span>
        </div>
      </div>
    </footer>
  );
}
