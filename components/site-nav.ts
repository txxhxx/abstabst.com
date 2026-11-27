export type NavLink = { label: string; href: string };

/**
 * Top navigation, following the site structure:
 *   /products            Products
 *   /company             Identity
 *   /company/leadership  Leadership
 * The mobile menu shows each group separately.
 */
export const navGroups: NavLink[][] = [
  [{ label: "Products", href: "/products" }],
  [
    { label: "Identity", href: "/company" },
    { label: "Leadership", href: "/company/leadership" },
  ],
  [{ label: "Collaborate", href: "/collaborate" }],
];

// TODO: confirm the studio inbox before launch.
export const CONTACT_EMAIL = "hello@abstabst.com";
