import type { StaticImageData } from "next/image";
import photostarArt from "@/public/images/photostar.png";
import instanceArt from "@/public/images/instance.png";
import folioArt from "@/public/images/folio.png";
import ledgerArt from "@/public/images/ledger.png";

export type Product = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  /** Product page, when one exists. */
  href?: string;
  art: StaticImageData;
  alt: string;
};

export const products: Product[] = [
  {
    slug: "photostar",
    name: "PhotoStar",
    tag: "Digital assets",
    blurb: "Photos and files, gathered into one clear library.",
    href: "/photostar",
    art: photostarArt,
    alt: "Pencil sketch: a square frame holding a blue star",
  },
  {
    slug: "instance",
    name: "Instance",
    tag: "Physical assets",
    blurb: "Name your things now, link the exact product later.",
    art: instanceArt,
    alt: "Pencil sketch: one bent line ending in a blue square, a lamp in its simplest form",
  },
  {
    slug: "folio",
    name: "Folio",
    tag: "Knowledge assets · Concept",
    blurb: "Notes, highlights and sources, kept as one body of knowledge.",
    art: folioArt,
    alt: "Pencil sketch: a blue highlight above two lines of text",
  },
  {
    slug: "ledger",
    name: "Ledger",
    tag: "Financial assets · Concept",
    blurb: "Accounts and bills, reduced to what you own and owe.",
    art: ledgerArt,
    alt: "Pencil sketch: one rising line ending in a blue dot",
  },
];
