import type { Dictionary } from "@/dictionaries/en";
import { localePath, type Locale } from "@/lib/i18n";
import { offerPath, offers } from "./business";
import { productHref, products } from "./products";

/** `path` is the unprefixed site path (used to match the current page); `href` is localized. */
export type NavLink = { label: string; href: string; path: string };
/** `also`: unprefixed paths outside `children` that still belong to this menu. */
export type NavMenu = { id: string; label: string; children: NavLink[]; also?: string[] };
export type NavItem = NavLink | NavMenu;

export const isMenu = (item: NavItem): item is NavMenu => "children" in item;

/**
 * Top navigation, following the site structure:
 *   /products            All products  ┐
 *   /photostar, …        PhotoStar …   ┘ Products
 *   /company             Identity    ┐ Company
 *   /company/leadership  Leadership  ┘
 *   /business            Overview    ┐
 *   /business/why-abx    Why ABX     │
 *   /business/<offer>    each offer  │ Business
 *   /business/pricing    Pricing     ┘
 */
export function getNavItems(t: Dictionary, locale: Locale): NavItem[] {
  const link = (label: string, path: string): NavLink => ({
    label,
    path,
    href: localePath(locale, path),
  });
  return [
    {
      id: "products",
      label: t.nav.products,
      children: [
        link(t.nav.allProducts, "/products"),
        ...products.map((p) => link(p.name, productHref(p))),
      ],
    },
    {
      id: "company",
      label: t.nav.company,
      children: [link(t.nav.identity, "/company"), link(t.nav.leadership, "/company/leadership")],
    },
    {
      id: "business",
      label: t.nav.business,
      children: [
        link(t.nav.businessOverview, "/business"),
        link(t.nav.whyAbx, "/business/why-abx"),
        ...offers.map((o) => link(t.business.offers[o.slug].name, offerPath(o.slug))),
        link(t.nav.businessPricing, "/business/pricing"),
      ],
      also: ["/business/contact"],
    },
  ];
}

/** Studio inbox: contact, support and privacy requests. Shown in the Privacy Policy and Terms. */
export const CONTACT_EMAIL = "hello@abstabst.com";
