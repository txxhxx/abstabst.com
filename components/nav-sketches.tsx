import type { ReactNode, SVGProps } from "react";

/**
 * Marker-style sketches for the navigation menus, drawn to match the product
 * illustrations: one thick black line, one hatched blue shape.
 */

const INK = "#1d1e21";
const BLUE = "#3a5bff";

function Sketch({
  id,
  children,
  ...props
}: { id: string; children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 720 560" aria-hidden="true" {...props}>
      <defs>
        {/* Slight wobble so the strokes read as hand-drawn rather than vector. */}
        <filter id={`${id}-rough`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
          <rect width="7" height="7" fill={BLUE} />
          <line x1="0" y1="1.5" x2="7" y2="1.5" stroke="#8fa2ff" strokeWidth="1" strokeOpacity="0.7" />
        </pattern>
      </defs>
      <g
        filter={`url(#${id}-rough)`}
        fill="none"
        stroke={INK}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </svg>
  );
}

/** Identity: everything reduced to one mark — a disc resting on a single line. */
export function IdentitySketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-identity" {...props}>
      <path d="M150 402 C 260 398, 460 405, 570 400" />
      <path d="M350 168 C 300 180, 262 230, 268 290 C 276 352, 336 392, 392 380 C 446 368, 478 312, 470 258 C 462 204, 412 162, 350 168 Z" />
      <circle cx="368" cy="276" r="58" fill="url(#sk-identity-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Leadership: a row of equal marks, one stepping ahead and carrying the colour. */
export function LeadershipSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-leadership" {...props}>
      <path d="M150 432 C 300 428, 420 434, 570 430" />
      <path d="M210 430 C 211 410, 209 385, 210 362" />
      <path d="M272 430 C 273 410, 271 385, 272 362" />
      <path d="M334 430 C 335 410, 333 385, 334 362" />
      <path d="M470 430 C 472 370, 468 300, 474 236" />
      <rect
        x="428"
        y="142"
        width="92"
        height="92"
        transform="rotate(12 474 188)"
        fill="url(#sk-leadership-hatch)"
        stroke="none"
      />
    </Sketch>
  );
}

export const navSketches: Record<string, (props: SVGProps<SVGSVGElement>) => ReactNode> = {
  "/company": IdentitySketch,
  "/company/leadership": LeadershipSketch,
};
