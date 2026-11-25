export type NavLink = { label: string; href: string };

/** Product links, then company links (the mobile menu shows them as two groups). */
export const productLinks: NavLink[] = [
  { label: "PhotoStar", href: "/photostar" },
  { label: "Instance", href: "/#products" },
  { label: "Folio", href: "/#products" },
  { label: "Ledger", href: "/#products" },
];

export const companyLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "More", href: "/#why" },
];
