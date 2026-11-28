import type { StaticImageData } from "next/image";
import type { Dictionary } from "@/dictionaries/en";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import folioArt from "@/public/images/folio.png";
import ledgerArt from "@/public/images/ledger.png";

export type ProductSlug = keyof Dictionary["products"];

export type Product = {
  slug: ProductSlug;
  /** Product names are not translated. */
  name: string;
  /** Product page, when one exists (unprefixed site path). */
  href?: string;
  art: StaticImageData;
};

/** A product with its copy (tag, blurb, alt) in one locale. */
export type LocalizedProduct = Product & Dictionary["products"][ProductSlug];

/** Product page, or its row on /products until it has one. Unprefixed site path. */
export const productHref = (p: Product) => p.href ?? `/products#${p.slug}`;

export const products: Product[] = [
  { slug: "photostar", name: "PhotoStar", href: "/photostar", art: photostarArt },
  { slug: "instance", name: "Instance", art: instanceArt },
  { slug: "folio", name: "Folio", art: folioArt },
  { slug: "ledger", name: "Ledger", art: ledgerArt },
];

export const localizeProducts = (t: Dictionary): LocalizedProduct[] =>
  products.map((p) => ({ ...p, ...t.products[p.slug] }));
