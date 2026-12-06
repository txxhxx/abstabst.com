import type { Dictionary } from "@/dictionaries/en";
import { localePath, type Locale } from "@/lib/i18n";
import { productHref, products } from "./products";

/** `path` is the unprefixed site path (used to match the current page); `href` is localized. */
export type NavLink = { label: string; href: string; path: string };
export type NavMenu = { id: string; label: string; children: NavLink[] };
export type NavItem = NavLink | NavMenu;

export const isMenu = (item: NavItem): item is NavMenu => "children" in item;

/**
 * Top navigation, following the site structure:
 *   /products            All products  ┐
 *   /photostar, …        PhotoStar …   ┘ Products
 *   /company             Identity    ┐ Company
 *   /company/leadership  Leadership  ┘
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
    link(t.nav.collaborate, "/collaborate"),
  ];
}

/** Studio inbox: contact, support and privacy requests. Shown in the Privacy Policy and Terms. */
export const CONTACT_EMAIL = "hello@abstabst.com";
