"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  AccountIcon,
  ChevronDown,
  ChevronRight,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  XLogo,
} from "./icons";
import { Wordmark } from "./brand";
import { navSketches } from "./nav-sketches";
import { productHref, products } from "./products";
import { isMenu, type NavItem, type NavMenu } from "./site-nav";

const desktopLink =
  "py-3 text-[15px] text-ink transition-colors hover:text-muted";
const mobileRow =
  "flex min-h-11 w-full items-center justify-between gap-4 text-[32px] leading-[1.25] tracking-[-0.035em] text-ink transition-colors hover:text-muted";

/** The header grows and shrinks on this curve; panel content slides on the second. */
const GROW = "duration-[450ms] ease-[cubic-bezier(0.43,0,0.42,1)]";
const SLIDE = "ease-[cubic-bezier(0.65,0,0,1)]";

const panelId = (m: NavMenu) => `nav-panel-${m.id}`;
const inMenu = (m: NavMenu, current?: string) =>
  m.children.some((c) => c.path === current) || (!!current && !!m.also?.includes(current));

export type HeaderLabels = {
  home: string;
  menu: string;
  closeMenu: string;
  search: string;
  account: string;
  x: string;
};

/**
 * Interactive header. Copy and links arrive already localized from `SiteHeader`;
 * `current` is the unprefixed path of the page being shown (e.g. "/products").
 */
export function SiteHeaderClient({
  items,
  labels,
  homeHref,
  accountHref,
  xHref,
  current,
}: {
  items: NavItem[];
  labels: HeaderLabels;
  homeHref: string;
  /** Client portal sign-in. */
  accountHref: string;
  /** The studio's X profile; opens in a new tab. */
  xHref: string;
  current?: string;
}) {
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

  // Desktop: which menu has the header expanded, and how tall each menu's panel is.
  const [active, setActive] = useState<string | null>(null);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef("");
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const switchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** A close is scheduled; further moves over the backdrop don't restart its timer. */
  const closing = useRef(false);
  /** Width from the first menu button to the bar's right content edge; the panel's link column. */
  const [menuCol, setMenuCol] = useState<number | null>(null);

  const show = (label: string) => {
    clearTimeout(closeTimer.current);
    closing.current = false;
    clearTimeout(switchTimer.current);
    setActive(label);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    closing.current = false;
    clearTimeout(switchTimer.current);
    setActive(null);
  };
  /**
   * Hover intent: the first menu opens at once, but switching from an open menu waits a beat,
   * so a pointer crossing a neighbouring button on its way down doesn't swap the panel.
   */
  const hoverOpen = (label: string) => {
    clearTimeout(switchTimer.current);
    if (!active || active === label) return show(label);
    switchTimer.current = setTimeout(() => show(label), 140);
  };
  const cancelSwitch = () => clearTimeout(switchTimer.current);
  const keep = () => {
    clearTimeout(closeTimer.current);
    closing.current = false;
  };
  // Short grace period so a pointer that slips off the edge doesn't snap the header shut.
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closing.current = true;
    closeTimer.current = setTimeout(hide, 160);
  };

  useEffect(() => {
    const measure = () =>
      setHeights(
        Object.fromEntries(
          Object.entries(panels.current).map(([k, el]) => [
            k,
            el?.offsetHeight ?? 0,
          ]),
        ),
      );
    const ro = new ResizeObserver(measure);
    Object.values(panels.current).forEach((el) => el && ro.observe(el));
    return () => {
      ro.disconnect();
      clearTimeout(closeTimer.current);
      clearTimeout(switchTimer.current);
    };
  }, []);

  // Line the panel's links up under the menu buttons, so the pointer moves straight down.
  useEffect(() => {
    const bar = barRef.current;
    const group = groupRef.current;
    if (!bar || !group) return;
    const measure = () => {
      if (!group.offsetWidth) return setMenuCol(null);
      const barRect = bar.getBoundingClientRect();
      const contentRight = barRect.right - parseFloat(getComputedStyle(bar).paddingRight);
      setMenuCol(Math.round(contentRight - group.getBoundingClientRect().left));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    ro.observe(group);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) hide();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      buttons.current[active]?.focus();
      hide();
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  // Height of the area below the bar: the open menu's panel, or nothing.
  const expanded = active ? (heights[active] ?? 0) : 0;

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-[11] bg-paper"
        style={menuCol ? ({ "--menu-col": `${menuCol}px` } as React.CSSProperties) : undefined}
        onPointerLeave={(e) =>
          e.pointerType === "mouse" && active && hideSoon()
        }
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide();
        }}
      >
        <div
          ref={barRef}
          className="page-x flex min-h-16 flex-wrap items-center justify-between gap-x-8 py-1"
          onPointerEnter={keep}
        >
          <Link
            href={homeHref}
            aria-label={labels.home}
            className="py-4 transition-opacity hover:opacity-80"
          >
            <Wordmark className="w-[96px] max-tab:w-[80px]" />
          </Link>

          <button
            type="button"
            className="icon-btn nav:hidden"
            aria-label={labels.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon />
          </button>

          <div ref={groupRef} className="hidden flex-wrap items-center gap-x-6 nav:flex">
            {items.map((item) => {
              if (!isMenu(item))
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onPointerEnter={(e) =>
                      e.pointerType === "mouse" && active && hide()
                    }
                    aria-current={current === item.path ? "page" : undefined}
                    className={`${desktopLink} ${current === item.path ? "font-medium" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              const isOpen = active === item.id;
              return (
                <div key={item.id}>
                  <button
                    ref={(el) => {
                      buttons.current[item.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId(item)}
                    onPointerEnter={(e) =>
                      e.pointerType === "mouse" && hoverOpen(item.id)
                    }
                    onPointerLeave={cancelSwitch}
                    onPointerDown={(e) => (pointerType.current = e.pointerType)}
                    onClick={() => {
                      // A mouse already opened it on hover, so a click shouldn't close it again.
                      if (pointerType.current === "mouse" || !isOpen)
                        show(item.id);
                      else hide();
                      pointerType.current = "";
                    }}
                    className={`flex items-center gap-1.5 py-3 text-[15px] text-ink transition-colors ${
                      isOpen ? "" : "hover:text-muted"
                    } ${inMenu(item, current) || isOpen ? "font-medium" : ""}`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`flex-none transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Kept next to its button so Tab moves from the button into its links. */}
                  <MegaPanel
                    menu={item}
                    current={current}
                    open={isOpen}
                    clip={expanded}
                    onNavigate={hide}
                    onPointerEnter={keep}
                    measureRef={(el) => {
                      panels.current[item.id] = el;
                    }}
                  />
                </div>
              );
            })}
            <div className="flex items-center gap-x-1">
              <button type="button" aria-label={labels.search} className="icon-btn">
                <SearchIcon />
              </button>
              <Link href={accountHref} aria-label={labels.account} className="icon-btn">
                <AccountIcon />
              </Link>
              <a
                href={xHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={labels.x}
                className="icon-btn"
              >
                <XLogo />
              </a>
            </div>
          </div>
        </div>

        {/*
          The header's own extension: one white block under the bar whose height follows the
          open menu, so opening grows the header and switching menus resizes it in place.
        */}
        <div
          aria-hidden="true"
          style={{ height: expanded }}
          onPointerEnter={keep}
          className={`absolute inset-x-0 top-full z-[1] hidden bg-paper transition-[height] motion-reduce:transition-none nav:block ${GROW}`}
        />

        {/* Dims the page under the header; hovering or clicking it closes the menu. */}
        <div
          aria-hidden="true"
          data-open={!!active}
          onClick={hide}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || !active) return;
            // While the panel is still growing, the space it will fill counts as the menu.
            const top = e.currentTarget.getBoundingClientRect().top;
            if (e.clientY - top <= expanded) keep();
            else if (!closing.current) hideSoon();
          }}
          className="pointer-events-none invisible absolute inset-x-0 top-full -z-10 h-dvh bg-ink/40 opacity-0 transition-[opacity,visibility] duration-300 data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:opacity-100 max-nav:hidden"
        />
      </nav>

      <div
        className="mob-menu fixed inset-0 z-50 flex h-dvh flex-col overflow-hidden overscroll-contain bg-paper nav:hidden"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex justify-end px-3 pt-3">
          <button
            type="button"
            className="icon-btn"
            aria-label={labels.closeMenu}
            onClick={close}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-8 px-6 pb-7">
          <div className="flex min-h-0 flex-col overflow-x-hidden overflow-y-auto">
            {items.map((item) =>
              isMenu(item) ? (
                <MobileAccordion
                  key={item.id}
                  menu={item}
                  current={current}
                  onNavigate={close}
                />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={close}
                  aria-current={current === item.path ? "page" : undefined}
                  className={mobileRow}
                >
                  {item.label}
                  <ChevronRight className="flex-none" />
                </Link>
              ),
            )}
          </div>
          <div className="-ml-[9px] flex">
            <button type="button" aria-label={labels.search} className="icon-btn w-10">
              <SearchIcon size={22} strokeWidth={1.2} />
            </button>
            <Link href={accountHref} aria-label={labels.account} className="icon-btn w-10">
              <AccountIcon size={22} strokeWidth={1.2} />
            </Link>
            <a
              href={xHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.x}
              className="icon-btn w-10"
            >
              <XLogo size={19} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * One menu's content inside the expanded header. Sits over the shared white block and is
 * clipped to its current height, so it is revealed and hidden along with the header edge.
 * Each link previews its own artwork.
 */
function MegaPanel({
  menu,
  current,
  open,
  clip,
  onNavigate,
  onPointerEnter,
  measureRef,
}: {
  menu: NavMenu;
  current?: string;
  open: boolean;
  clip: number;
  onNavigate: () => void;
  onPointerEnter: () => void;
  measureRef: (el: HTMLDivElement | null) => void;
}) {
  const currentIdx = Math.max(
    menu.children.findIndex((c) => c.path === current),
    0,
  );
  const [hovered, setHovered] = useState<number | null>(null);
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setHovered(null);
  }
  const preview = hovered ?? currentIdx;

  return (
    <div
      ref={measureRef}
      id={panelId(menu)}
      data-open={open}
      inert={!open}
      onPointerEnter={onPointerEnter}
      style={{ clipPath: `inset(0 0 max(0px, calc(100% - ${clip}px)) 0)` }}
      className={`pointer-events-none absolute inset-x-0 top-full z-[2] transition-[clip-path] motion-reduce:transition-none data-[open=true]:pointer-events-auto ${GROW}`}
    >
      <div
        className={`page-x grid min-h-[clamp(180px,17vw,240px)] grid-cols-[minmax(0,1fr)_minmax(var(--menu-col,50%),max-content)] items-center gap-x-16 py-[clamp(28px,3vw,44px)] transition-[opacity,translate] motion-reduce:transition-none ${
          open
            ? `translate-y-0 opacity-100 duration-500 delay-75 ${SLIDE}`
            : "-translate-y-4 opacity-0 duration-200 ease-out"
        }`}
      >
        {/* The artwork takes the height of the links, so each menu sizes the header to its own list. */}
        <div className="relative self-stretch">
          <div className="absolute inset-y-0 right-0 aspect-[720/560] max-w-full">
            {menu.children.map((l, i) => (
              <Preview
                key={l.href}
                path={l.path}
                className={`absolute inset-0 size-full transition-opacity duration-300 ${
                  preview === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
        <ul className="flex flex-col gap-1">
          {menu.children.map((l, i) => (
            <li key={l.label}>
              <Link
                href={l.href}
                onClick={onNavigate}
                onPointerEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                aria-current={current === l.path ? "page" : undefined}
                className={`inline-block py-1 text-[clamp(30px,2.6vw,40px)] leading-[1.2] tracking-[-0.03em] transition-colors ${
                  preview === i ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Artwork for a menu link (by unprefixed path): a company sketch, a product drawing, or all four products. */
function Preview({
  path,
  className,
}: {
  path: string;
  className: string;
}): ReactNode {
  const Sketch = navSketches[path];
  if (Sketch) return <Sketch className={className} />;
  if (path === "/products")
    return (
      <div aria-hidden="true" className={`${className} grid grid-cols-2 gap-2`}>
        {products.map((p) => (
          <div key={p.slug} className="relative">
            <Image
              src={p.art}
              alt=""
              fill
              sizes="180px"
              className="object-contain"
            />
          </div>
        ))}
      </div>
    );
  const product = products.find((p) => productHref(p) === path);
  if (!product) return null;
  return (
    <div aria-hidden="true" className={className}>
      <Image
        src={product.art}
        alt=""
        fill
        sizes="360px"
        className="object-contain"
      />
    </div>
  );
}

/** Mobile: one tap expands the group in place. Starts open on one of its own pages. */
function MobileAccordion({
  menu,
  current,
  onNavigate,
}: {
  menu: NavMenu;
  current?: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(() =>
    menu.children.some((c) => c.path === current),
  );
  const panelId = useId();

  return (
    <div className="flex flex-col">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={mobileRow}
      >
        {menu.label}
        <ChevronRight
          className={`flex-none transition-transform duration-300 ${open ? "rotate-90" : ""}`}
        />
      </button>
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col pt-1 pb-2 pl-4">
            {menu.children.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={onNavigate}
                aria-current={current === l.path ? "page" : undefined}
                className="flex min-h-11 items-center text-[22px] tracking-[-0.01em] text-muted-strong transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
