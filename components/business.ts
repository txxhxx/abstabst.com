import type { Dictionary } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";

/**
 * Business offers: the studio's services for clients, from the product lineup doc.
 * Prices are numbers here and formatted per locale by `formatPrice`; every word lives in the
 * dictionaries under `business.offers[slug]`, in the same order as `plans` below.
 * All prices are starting prices, VAT excluded.
 */
export type OfferSlug = "ai-setup" | "ai-agents" | "apps" | "app-rescue" | "websites" | "web-services";

/** `quote`: priced after a conversation. */
export type Price =
  | { amount: number; from?: boolean; per?: "month" | "language" }
  | "quote";

export type Plan = {
  /** One-off price: setup, build or project. */
  price: Price;
  /** Recurring fee on top, where the plan has one. */
  monthly?: Price;
};

export type Offer = {
  slug: OfferSlug;
  group: "ai" | "build";
  /** Headline starting price for cards and the hero. */
  startsAt: Price;
  /** Recurring part of the headline price (AI agents). */
  startsAtMonthly?: Price;
  plans: Plan[];
};

export const offers: Offer[] = [
  {
    slug: "ai-setup",
    group: "ai",
    startsAt: { amount: 900_000 },
    plans: [
      { price: { amount: 300_000 } },
      { price: { amount: 900_000 } },
      { price: { amount: 2_500_000, from: true } },
      { price: { amount: 200_000, per: "month" } },
    ],
  },
  {
    slug: "ai-agents",
    group: "ai",
    startsAt: { amount: 3_000_000 },
    startsAtMonthly: { amount: 500_000, per: "month" },
    plans: [
      { price: { amount: 3_000_000, from: true }, monthly: { amount: 500_000, from: true, per: "month" } },
      { price: { amount: 9_000_000, from: true }, monthly: { amount: 1_500_000, from: true, per: "month" } },
    ],
  },
  {
    slug: "apps",
    group: "build",
    startsAt: { amount: 5_000_000 },
    plans: [
      { price: { amount: 5_000_000, from: true } },
      { price: { amount: 12_000_000, from: true } },
      { price: "quote" },
    ],
  },
  {
    slug: "app-rescue",
    group: "build",
    startsAt: { amount: 300_000 },
    plans: [
      { price: { amount: 300_000 } },
      { price: { amount: 1_000_000, from: true } },
    ],
  },
  {
    slug: "websites",
    group: "build",
    startsAt: { amount: 900_000 },
    plans: [
      { price: { amount: 900_000, from: true } },
      { price: { amount: 2_500_000, from: true } },
      { price: { amount: 400_000, per: "language" } },
    ],
  },
  {
    slug: "web-services",
    group: "build",
    startsAt: { amount: 4_000_000 },
    plans: [
      { price: { amount: 4_000_000, from: true } },
      { price: { amount: 7_000_000, from: true } },
      { price: { amount: 15_000_000, from: true } },
    ],
  },
];

export const offerPath = (slug: OfferSlug) => `/business/${slug}`;
export const getOffer = (slug: OfferSlug) => offers.find((o) => o.slug === slug)!;

/** `9000000` → `900만 원` (kr) or `₩9,000,000` (en). */
function formatWon(amount: number, locale: Locale) {
  if (locale === "kr") {
    const man = amount / 10_000;
    return `${new Intl.NumberFormat("ko-KR").format(man)}만 원`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "KRW",
    currencyDisplay: "symbol",
  }).format(amount);
}

/** A price as one string: `월 50만 원부터`, `From ₩500,000/mo`, `별도 견적`. */
export function formatPrice(price: Price, locale: Locale, p: Dictionary["business"]["price"]) {
  if (price === "quote") return p.quote;
  let s = formatWon(price.amount, locale);
  if (price.per === "month") s = p.perMonth.replace("{p}", s);
  if (price.per === "language") s = p.perLanguage.replace("{p}", s);
  if (price.from) s = p.from.replace("{p}", s);
  return s;
}
