import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "./en";

export type { Dictionary };

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./en").then((m) => m.en),
  kr: () => import("./kr").then((m) => m.kr),
};

/** The current request's locale, read from the `[lang]` root segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/** Copy for the current locale, plus a helper that prefixes site paths with it. */
export async function getI18n() {
  const locale = await getLocale();
  const t = await dictionaries[locale]();
  const href = (path: string) => localePath(locale, path);
  return { locale, t, href };
}
