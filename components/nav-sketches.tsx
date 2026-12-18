import type { ReactNode, SVGProps } from "react";

/**
 * Marker-style sketches for the navigation menus, drawn to match the product
 * illustrations: one thick black line, one hatched red shape.
 */

const INK = "#1a1a1a";
const RED = "#d7262e";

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
          <rect width="7" height="7" fill={RED} />
          <line x1="0" y1="1.5" x2="7" y2="1.5" stroke="#ec8a8e" strokeWidth="1" strokeOpacity="0.7" />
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

/** Business overview: six services in a row, one carrying the colour. */
export function BusinessSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-business" {...props}>
      <path d="M90 404 C 250 400, 470 407, 630 402" />
      <rect x="112" y="300" width="64" height="100" />
      <rect x="198" y="260" width="64" height="140" />
      <rect x="370" y="236" width="64" height="164" />
      <rect x="456" y="276" width="64" height="124" />
      <rect x="542" y="318" width="64" height="82" />
      <rect x="284" y="196" width="64" height="204" fill="url(#sk-business-hatch)" stroke="none" />
    </Sketch>
  );
}

/** AI work setup: the sun rising over the working day, a message waiting above it. */
export function AiSetupSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-ai-setup" {...props}>
      <path d="M130 404 C 280 400, 440 407, 590 402" />
      <path d="M262 402 C 262 330, 312 286, 360 286 C 408 286, 458 330, 458 402 Z" fill="url(#sk-ai-setup-hatch)" stroke="none" />
      <path d="M300 112 C 380 108, 460 110, 520 114 C 524 150, 522 180, 518 204 C 470 206, 420 205, 372 206 L 336 236 L 340 206 C 326 206, 312 205, 300 204 C 296 170, 297 140, 300 112 Z" />
    </Sketch>
  );
}

/** AI agent teammate: a clock that keeps going, its hub in colour. */
export function AiAgentsSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-ai-agents" {...props}>
      <path d="M360 120 C 272 122, 214 190, 216 282 C 218 372, 286 436, 364 432 C 444 428, 506 364, 504 276 C 502 188, 440 118, 360 120 Z" />
      <path d="M360 278 C 361 240, 359 210, 360 176" />
      <path d="M360 278 C 392 290, 418 302, 444 316" />
      <circle cx="360" cy="278" r="30" fill="url(#sk-ai-agents-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Mobile apps: a phone, one block on its screen in colour. */
export function AppsSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-apps" {...props}>
      <path d="M288 96 C 340 94, 390 95, 432 97 C 450 98, 458 108, 458 126 C 460 230, 459 340, 457 436 C 456 454, 448 462, 430 462 C 380 464, 336 463, 290 461 C 272 460, 264 452, 264 434 C 262 330, 262 226, 264 124 C 264 106, 272 97, 288 96 Z" />
      <path d="M336 430 C 352 429, 368 430, 384 430" />
      <rect x="300" y="150" width="120" height="120" fill="url(#sk-apps-hatch)" stroke="none" />
    </Sketch>
  );
}

/** App rescue: a phone with a crack across its screen, a patch over the break in colour. */
export function AppRescueSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-app-rescue" {...props}>
      <path d="M288 96 C 340 94, 390 95, 432 97 C 450 98, 458 108, 458 126 C 460 230, 459 340, 457 436 C 456 454, 448 462, 430 462 C 380 464, 336 463, 290 461 C 272 460, 264 452, 264 434 C 262 330, 262 226, 264 124 C 264 106, 272 97, 288 96 Z" />
      <path d="M336 430 C 352 429, 368 430, 384 430" />
      <path d="M266 196 L 318 230 L 300 268 L 372 300 L 352 336 L 456 378" />
      <rect x="306" y="236" width="92" height="92" transform="rotate(-14 352 282)" fill="url(#sk-app-rescue-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Company website: a browser window, the headline block in colour. */
export function WebsitesSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-websites" {...props}>
      <path d="M150 120 C 290 116, 440 118, 574 122 C 578 230, 577 340, 572 444 C 430 448, 290 447, 152 442 C 146 336, 146 226, 150 120 Z" />
      <path d="M152 176 C 290 172, 440 175, 574 178" />
      <path d="M214 368 C 300 366, 380 368, 470 367" />
      <rect x="212" y="222" width="228" height="96" fill="url(#sk-websites-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Web services: stacked screens that keep the business running, the front one in colour. */
export function WebServicesSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-web-services" {...props}>
      <path d="M236 116 C 340 114, 440 115, 540 118 C 543 190, 542 260, 540 326" />
      <path d="M196 160 C 300 158, 400 159, 500 162 C 503 236, 502 306, 500 372" />
      <rect x="152" y="210" width="306" height="210" fill="url(#sk-web-services-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Why ABX: a magnifier held over a bar chart, the bar under the lens in colour. */
export function WhyAbxSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-why-abx" {...props}>
      <path d="M96 430 C 220 427, 330 432, 452 428" />
      <path d="M130 428 C 131 400, 129 372, 130 344" />
      <path d="M196 428 C 197 384, 195 340, 196 300" />
      <path d="M394 428 C 395 404, 393 382, 394 362" />
      <rect x="244" y="232" width="54" height="196" fill="url(#sk-why-abx-hatch)" stroke="none" />
      <path d="M272 150 C 214 152, 168 200, 170 258 C 172 318, 222 362, 280 360 C 340 358, 384 310, 382 252 C 380 194, 330 148, 272 150 Z" />
      <path d="M358 336 C 400 378, 448 424, 508 470" />
      <path d="M520 176 C 560 172, 600 174, 636 172" />
      <path d="M520 232 C 556 230, 588 231, 616 230" />
    </Sketch>
  );
}

/** Pricing: a price tag on its string, the eyelet in colour. */
export function PricingSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-pricing" {...props}>
      <path d="M262 200 C 320 160, 360 136, 404 122 C 470 120, 530 121, 588 124 C 590 220, 589 330, 586 428 C 526 430, 466 430, 404 428 C 358 414, 318 390, 262 352 C 258 300, 258 250, 262 200 Z" />
      <path d="M130 140 C 190 180, 250 230, 318 274" />
      <circle cx="330" cy="276" r="26" fill="url(#sk-pricing-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Blueprint: four parts of a business tied to one model, the model in colour. */
export function BlueprintSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-blueprint" {...props}>
      <path d="M156 128 C 200 126, 236 127, 262 128 C 264 160, 263 196, 262 222 C 226 224, 190 223, 156 222 C 154 190, 155 158, 156 128 Z" />
      <path d="M458 128 C 500 126, 536 127, 564 128 C 566 160, 565 196, 564 222 C 528 224, 492 223, 458 222 C 456 190, 457 158, 458 128 Z" />
      <path d="M156 338 C 200 336, 236 337, 262 338 C 264 370, 263 406, 262 432 C 226 434, 190 433, 156 432 C 154 400, 155 368, 156 338 Z" />
      <path d="M458 338 C 500 336, 536 337, 564 338 C 566 370, 565 406, 564 432 C 528 434, 492 433, 458 432 C 456 400, 457 368, 458 338 Z" />
      <path d="M262 222 C 290 244, 312 260, 326 270" />
      <path d="M458 222 C 430 244, 408 260, 394 270" />
      <path d="M262 338 C 290 316, 312 302, 326 292" />
      <path d="M458 338 C 430 316, 408 302, 394 292" />
      <circle cx="360" cy="280" r="46" fill="url(#sk-blueprint-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Forge: two finished layers, the next block being set on top in colour. */
export function ForgeSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-forge" {...props}>
      <path d="M120 450 C 300 446, 440 448, 600 446" />
      <path d="M160 446 C 158 420, 159 396, 160 372 C 300 370, 420 371, 560 372 C 562 396, 561 420, 560 446" />
      <path d="M200 372 C 198 346, 199 322, 200 298 C 310 296, 410 297, 520 298 C 522 322, 521 346, 520 372" />
      <path d="M360 120 C 361 150, 360 176, 360 196" />
      <path d="M330 170 C 342 184, 352 192, 360 196 C 368 192, 378 184, 390 170" />
      <rect x="280" y="214" width="160" height="66" fill="url(#sk-forge-hatch)" stroke="none" />
    </Sketch>
  );
}

/** Agents: three roles standing on one line, the one at work in colour. */
export function AgentsSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <Sketch id="sk-agents" {...props}>
      <path d="M100 430 C 280 426, 440 428, 620 426" />
      <path d="M190 196 C 154 198, 136 230, 142 258 C 150 290, 186 302, 212 290 C 238 278, 248 246, 238 222 C 230 206, 212 196, 190 196 Z" />
      <path d="M192 300 C 191 344, 192 390, 192 428" />
      <path d="M530 196 C 494 198, 476 230, 482 258 C 490 290, 526 302, 552 290 C 578 278, 588 246, 578 222 C 570 206, 552 196, 530 196 Z" />
      <path d="M532 300 C 531 344, 532 390, 532 428" />
      <circle cx="360" cy="214" r="56" fill="url(#sk-agents-hatch)" stroke="none" />
      <path d="M360 282 C 359 330, 360 384, 360 428" />
      <path d="M266 360 C 300 350, 330 344, 360 340 C 390 344, 420 350, 454 360" />
    </Sketch>
  );
}

export const navSketches: Record<string, (props: SVGProps<SVGSVGElement>) => ReactNode> = {
  "/company": IdentitySketch,
  "/company/leadership": LeadershipSketch,
  "/business": BusinessSketch,
  "/business/why-abx": WhyAbxSketch,
  "/business/ai-setup": AiSetupSketch,
  "/business/ai-agents": AiAgentsSketch,
  "/business/apps": AppsSketch,
  "/business/app-rescue": AppRescueSketch,
  "/business/websites": WebsitesSketch,
  "/business/web-services": WebServicesSketch,
  "/business/pricing": PricingSketch,
};
