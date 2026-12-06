"use client";

import { usePathname } from "next/navigation";
import { htmlLang, localePath, stripLocale, type Locale } from "@/lib/i18n";
import { GlobeIcon } from "./icons";
import { saveLocaleChoice } from "./language-suggestion";

export type LanguageOption = { locale: Locale; name: string };

/**
 * Links to the same page in every locale; the current one is marked.
 * Plain anchors: switching locale swaps the root layout (and `<html lang>`), so a full load is right.
 */
export function LanguageSwitch({
  current,
  options,
  label,
  className = "",
  linkClassName = "",
}: {
  current: Locale;
  options: LanguageOption[];
  label: string;
  className?: string;
  linkClassName?: string;
}) {
  const path = stripLocale(usePathname() ?? "/");
  return (
    <nav aria-label={label} className={`flex items-center gap-2 ${className}`}>
      <GlobeIcon />
      {options.map((o, i) => (
        <span key={o.locale} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-muted">/</span>}
          {o.locale === current ? (
            <span aria-current="true" className="font-medium">
              {o.name}
            </span>
          ) : (
            <a
              href={localePath(o.locale, path)}
              hrefLang={htmlLang[o.locale]}
              lang={htmlLang[o.locale]}
              onClick={() => saveLocaleChoice(o.locale)}
              className={linkClassName}
            >
              {o.name}
            </a>
          )}
        </span>
      ))}
    </nav>
  );
}
