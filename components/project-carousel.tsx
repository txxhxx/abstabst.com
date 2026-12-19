"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight } from "./icons";

export type CarouselProject = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  alt: string;
  href: string;
  art: StaticImageData;
};

type Labels = {
  region: string;
  chips: string;
  prev: string;
  next: string;
  pause: string;
  play: string;
  seeAll: string;
};

/** How long each project stays up before the carousel moves on. Kept in sync with the chip's progress bar. */
const INTERVAL_MS = 6000;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

/**
 * One project at a time, chosen by a row of chips. The carousel advances on its own; the active
 * chip's underline fills as the timer runs, and it pauses on hover, on keyboard focus, with the
 * pause button, and for visitors who ask for reduced motion.
 */
export function ProjectCarousel({
  projects,
  labels,
  seeAllHref,
}: {
  projects: CarouselProject[];
  labels: Labels;
  seeAllHref: string;
}) {
  const id = useId();
  const count = projects.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const swipeStart = useRef<number | null>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const paused = userPaused || hovered || focused || reducedMotion;
  const go = (i: number) => setIndex(((i % count) + count) % count);

  // Arrow keys move between chips, as in a tab list.
  const onChipKey = (e: KeyboardEvent, i: number) => {
    const move = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: count - 1 - i }[e.key];
    if (move === undefined) return;
    e.preventDefault();
    const next = (((i + move) % count) + count) % count;
    go(next);
    chipRefs.current[next]?.focus();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-14 -translate-y-1/2 cursor-pointer items-center justify-center bg-ink/70 text-star backdrop-blur-sm transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-tab:top-auto max-tab:bottom-4 max-tab:translate-y-0";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="flex flex-col gap-[clamp(20px,2.4vw,32px)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // Only keyboard focus pauses; a mouse click on a chip should not stop the rotation.
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      {/* Chips, with "see all" on the right where there is room. */}
      <div className="page-x flex items-start justify-between gap-6">
        <div role="tablist" aria-label={labels.chips} className="flex flex-wrap gap-2">
          {projects.map((p, i) => {
            const active = i === index;
            return (
              <button
                key={p.slug}
                ref={(el) => {
                  chipRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={active}
                aria-controls={`${id}-slide-${i}`}
                tabIndex={active ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onChipKey(e, i)}
                className={`relative min-h-10 cursor-pointer overflow-hidden px-3.5 text-[17px] tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-tab:min-h-9 max-tab:px-3 max-tab:text-[15px] ${
                  active ? "bg-stone-deep text-ink" : "bg-mist text-muted-strong hover:bg-stone hover:text-ink"
                }`}
              >
                {p.name}
                {active && !reducedMotion && (
                  <span
                    // Re-keyed on every change so the bar restarts from empty.
                    key={`${index}`}
                    aria-hidden="true"
                    onAnimationEnd={() => go(index + 1)}
                    className="chip-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink"
                    style={{
                      animationDuration: `${INTERVAL_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <Link
          href={seeAllHref}
          className="inline-flex min-h-10 flex-none items-center border border-ink px-4 text-[14px] tracking-[0.04em] uppercase transition-colors hover:bg-ink/[.06] max-tab:hidden"
        >
          {labels.seeAll}
        </Link>
      </div>

      {/* Slides */}
      <div className="page-x">
        <div
          className="relative touch-pan-y overflow-hidden bg-stone select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStart.current = null)}
        >
          <ul
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,0.8,0.24,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {projects.map((p, i) => {
              const active = i === index;
              return (
                <li
                  key={p.slug}
                  id={`${id}-slide-${i}`}
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-labelledby={`${id}-tab-${i}`}
                  aria-hidden={!active}
                  inert={!active}
                  className="relative w-full flex-none"
                >
                  {/* Info card: over the art, top left, from tablet up. On phones it sits above the
                    art instead, so it never covers the drawing. Source order matches reading order. */}
                  <Link
                    href={p.href}
                    className="group absolute top-[clamp(16px,2.4vw,32px)] left-[clamp(16px,2.4vw,32px)] z-[1] flex max-w-[min(560px,calc(100%-32px))] flex-col gap-3 bg-ink/90 px-[clamp(20px,2vw,28px)] py-[clamp(18px,2vw,26px)] text-star backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-tab:static max-tab:max-w-none max-tab:bg-ink max-tab:focus-visible:-outline-offset-4 max-tab:focus-visible:outline-star"
                  >
                    <span className="text-[14px] tracking-[0.02em] text-star/70">{p.tag}</span>
                    <span className="text-[clamp(26px,2.8vw,40px)] leading-[1.1] font-medium tracking-[-0.03em]">
                      {p.name}
                    </span>
                    <span className="flex items-end gap-3 text-[15px] leading-[1.5] text-pretty text-star/80">
                      {p.blurb}
                      <ArrowRight
                        size={16}
                        className="mb-1 flex-none transition-transform motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                  <div className="relative flex aspect-[16/8] items-end justify-end max-nav:aspect-[4/3] max-tab:items-center max-tab:justify-center max-tab:pb-16">
                    <Image
                      src={p.art}
                      alt={p.alt}
                      sizes="(min-width: 1440px) 720px, 60vw"
                      className="mr-[6%] mb-[4%] block h-[88%] w-auto mix-blend-multiply max-tab:m-0 max-tab:h-[78%]"
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <button type="button" className={`${arrow} left-4`} onClick={() => go(index - 1)} aria-label={labels.prev}>
            <ArrowRight size={18} className="rotate-180" />
          </button>
          <button type="button" className={`${arrow} right-4`} onClick={() => go(index + 1)} aria-label={labels.next}>
            <ArrowRight size={18} />
          </button>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? labels.play : labels.pause}
              className="absolute right-4 bottom-4 z-10 flex size-10 cursor-pointer items-center justify-center bg-ink/70 text-star backdrop-blur-sm transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-tab:right-[84px] max-tab:size-12"
            >
              {userPaused ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 1.5 L10.5 6 L2.5 10.5 Z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 1.5 V10.5 M9 1.5 V10.5" stroke="currentColor" strokeWidth="2" />
                </svg>
              )}
            </button>
          )}

          <p className="sr-only" aria-live={paused ? "polite" : "off"}>
            {`${index + 1} / ${count}: ${projects[index]?.name ?? ""}`}
          </p>
        </div>
      </div>
    </div>
  );
}
