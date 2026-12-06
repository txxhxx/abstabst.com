import Image from "next/image";
import type { SVGProps } from "react";

/**
 * ABX wordmark outline from the ABX BI (Archivo 900, Expanded 125%, tracking 0.2em, outlined).
 * Always use this path — never re-set "ABX" as live type.
 */
export const WORDMARK_PATH =
  "M8 0 341 -688H613L946 0H681L640 -91H303L263 0ZM378 -262H565L517 -378Q514 -386 509 -400Q504 -413 498 -430Q492 -447 486 -464Q481 -481 476 -495H469Q463 -478 455 -456Q447 -434 440 -413Q432 -392 426 -378Z M1228 0V-688H1822Q1879 -688 1925 -666Q1972 -645 2000 -607Q2027 -569 2027 -519Q2027 -469 2010 -437Q1993 -405 1965 -386Q1936 -368 1902 -359V-355Q1941 -347 1973 -328Q2005 -308 2024 -273Q2043 -238 2043 -183Q2043 -128 2014 -87Q1986 -46 1937 -23Q1888 0 1828 0ZM1475 -160H1729Q1756 -160 1773 -176Q1790 -192 1790 -224Q1790 -239 1782 -252Q1775 -264 1761 -271Q1747 -278 1729 -278H1475ZM1475 -420H1713Q1732 -420 1746 -428Q1759 -435 1766 -449Q1774 -463 1774 -484Q1774 -506 1756 -522Q1738 -537 1713 -537H1475Z M2296 0 2624 -355 2326 -688H2645L2780 -525H2788L2932 -688H3224L2924 -365L3251 0H2933L2769 -194H2760L2590 0Z";

const tone = {
  red: "fill-abx-red",
  ink: "fill-ink",
  /** On space-black only (the symbol's inner wordmark colour). */
  white: "fill-star",
} as const;

/**
 * Text logo. Size it by width (BI minimum on screen: 80px); height follows the 3243:688 ratio.
 * Decorative by default — the surrounding link carries the accessible name.
 */
export function Wordmark({
  variant = "red",
  title,
  className,
  ...props
}: { variant?: keyof typeof tone; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="8 -688 3243 688"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={`block h-auto ${className ?? ""}`}
      {...props}
    >
      <path className={tone[variant]} d={WORDMARK_PATH} />
    </svg>
  );
}

/** Space symbol: starfield disc with the white wordmark at 64% of the diameter (BI min 48px). */
export function SpaceSymbol({
  size,
  alt = "",
  className,
  preload,
}: {
  size: number;
  alt?: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src="/brand/abx-symbol-space.svg"
      alt={alt}
      width={size}
      height={size}
      unoptimized
      preload={preload}
      className={`block rounded-full ${className ?? ""}`}
    />
  );
}

/**
 * A deterministic starfield for space-black sections, echoing the symbol's stars.
 * Absolutely positioned; place inside a `relative overflow-hidden bg-space` container.
 */
function starfield(count: number, seed: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const stars = Array.from({ length: count }, () => ({
    x: rnd() * 100,
    y: rnd() * 100,
    r: 0.6 + rnd() * 1.1,
    o: 0.35 + rnd() * 0.6,
  }));
  const bright = Array.from({ length: 6 }, () => ({ x: 4 + rnd() * 92, y: 6 + rnd() * 88 }));
  return { stars, bright };
}

export function Starfield({ count = 140, seed = 7, className }: { count?: number; seed?: number; className?: string }) {
  const { stars, bright } = starfield(count, seed);
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className ?? ""}`}>
      {stars.map((st, i) => (
        <circle key={i} cx={`${st.x}%`} cy={`${st.y}%`} r={st.r} className="fill-star" opacity={st.o} />
      ))}
      {bright.map((b, i) => (
        <g key={`b${i}`}>
          <circle cx={`${b.x}%`} cy={`${b.y}%`} r={7} className="fill-star" opacity={0.12} />
          <circle cx={`${b.x}%`} cy={`${b.y}%`} r={2.4} className="fill-star" />
        </g>
      ))}
    </svg>
  );
}
