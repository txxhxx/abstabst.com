"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountIcon, ChevronRight, CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { navGroups } from "./site-nav";

export function SiteHeader({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-[11] bg-white">
        <div className="page-x flex min-h-16 flex-wrap items-center justify-between gap-x-8 py-1">
          <Link
            href="/"
            aria-label="Abstract home"
            className="-mr-[0.5em] py-3 text-[32px] font-semibold tracking-[0.5em] text-wordmark max-tab:text-[17px]"
          >
            ABST
          </Link>

          <button
            type="button"
            className="icon-btn nav:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon />
          </button>

          <div className="hidden flex-wrap items-center gap-x-6 nav:flex">
            {navGroups.flat().map((l) => (
              <Link
                key={l.label}
                href={l.href}
                aria-current={current === l.label ? "page" : undefined}
                className={`py-3 text-[15px] text-ink transition-colors hover:text-muted ${
                  current === l.label ? "font-medium" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-x-1">
              <button type="button" aria-label="Search" className="icon-btn">
                <SearchIcon />
              </button>
              <button type="button" aria-label="Account" className="icon-btn">
                <AccountIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className="mob-menu fixed inset-0 z-50 flex h-dvh flex-col overflow-hidden overscroll-contain bg-white nav:hidden"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex justify-end px-3 pt-3">
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
            <CloseIcon />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-6 px-6 pb-7">
          {navGroups.map((group, i) => (
            <div key={i} className="flex flex-col">
              {group.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={close}
                  aria-current={current === l.label ? "page" : undefined}
                  className="flex min-h-11 items-center justify-between gap-4 text-[32px] leading-[1.25] tracking-[-0.035em] text-ink transition-colors hover:text-muted"
                >
                  {l.label}
                  <ChevronRight className="flex-none" />
                </Link>
              ))}
            </div>
          ))}
          <div className="-ml-[9px] flex">
            <button type="button" aria-label="Search" className="icon-btn w-10">
              <SearchIcon size={22} strokeWidth={1.2} />
            </button>
            <button type="button" aria-label="Account" className="icon-btn w-10">
              <AccountIcon size={22} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
