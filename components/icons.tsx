import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowRight({ size = 14, strokeWidth = 1.4, ...props }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" {...props}>
      <path d="M1 7 H12 M8 3 L12 7 L8 11" stroke="currentColor" strokeWidth={strokeWidth} fill="none" />
    </svg>
  );
}

export function ArrowRightLong(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <path d="M2 10 H17 M11 4 L17 10 L11 16" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" {...props}>
      <path d="M6 50 L48 8 M16 8 H48 V40" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true" {...props}>
      <path d="M2 2 L10 9 L2 16" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" {...props}>
      <path d="M1.5 3.5 L5 7 L8.5 3.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

export function ChevronRightLarge(props: IconProps) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <path d="M14 6 L28 20 L14 34" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function SearchIcon({ size = 18, strokeWidth = 1.4, ...props }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" {...props}>
      <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M11.5 11.5 L16 16" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function AccountIcon({ size = 18, strokeWidth = 1.4, ...props }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" {...props}>
      <circle cx="9" cy="5.5" r="3.5" fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M2.5 16.5 V15 C2.5 12.5 4.5 11 7 11 H11 C13.5 11 15.5 12.5 15.5 15 V16.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" {...props}>
      <path d="M2 6 H20 M2 11 H20 M2 16 H20" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" {...props}>
      <path d="M2 2 L20 20 M20 2 L2 20" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" {...props}>
      <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M1 7 H13 M7 1 C4.5 3.5 4.5 10.5 7 13 M7 1 C9.5 3.5 9.5 10.5 7 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

/** X (formerly Twitter) logo. The mark is dense, so it reads at a slightly smaller size than the line icons. */
export function XLogo({ size = 16, ...props }: IconProps & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

export function PlusMinusIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M1 8 H15" stroke="currentColor" strokeWidth="1.3" />
      <path className="acc-v" d="M8 1 V15" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
