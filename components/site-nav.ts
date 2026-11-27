export type NavLink = { label: string; href: string };

/** Product links, then company links (the mobile menu shows them as two groups). */
export const productLinks: NavLink[] = [
  { label: "PhotoStar", href: "/photostar" },
  { label: "Instance", href: "/#products" },
  { label: "Folio", href: "/#products" },
  { label: "Ledger", href: "/#products" },
];

export const companyLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Collaborate", href: "/collaborate" },
];

// TODO: confirm the studio inbox before launch.
export const CONTACT_EMAIL = "hello@abstabst.com";
