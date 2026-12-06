"use client";

import { usePathname } from "next/navigation";
import { useId, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";
import { htmlLang, isLocale, localePath, stripLocale, type Locale } from "@/lib/i18n";
import {
  LOCALE_CHOICE_COOKIE,
  LOCALE_CHOICE_MAX_AGE,
  LOCALE_HINT_COOKIE,
  NO_MATCH,
  matchLocale,
} from "@/lib/locale-preference";

export type SuggestionCopy = {
  label: string;
  message: string;
  go: string;
  dismiss: string;
  dismissLabel: string;
};

/** Pages where the banner stays out of the way: the client portal is not a reading page. */
const isExcluded = (path: string) => path === "/portal" || path.startsWith("/portal/");

const readCookie = (name: string) =>
  document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Save the visitor's locale choice; from now on it outranks detection and hides the banner. */
export function saveLocaleChoice(locale: Locale) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_CHOICE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_CHOICE_MAX_AGE}; SameSite=Lax${secure}`;
  listeners.forEach((l) => l());
}

/**
 * The locale to suggest, before comparing with the page's own: `null` once the visitor has
 * chosen, for crawlers (no hint cookie from `proxy.ts`), and when no preferred language is
 * supported. `navigator.languages` comes first; the server's `Accept-Language` match backs it up.
 */
function getPreferred(): Locale | null {
  const choice = readCookie(LOCALE_CHOICE_COOKIE);
  if (choice && isLocale(choice)) return null;
  const hint = readCookie(LOCALE_HINT_COOKIE);
  if (!hint) return null;
  return matchLocale(navigator.languages ?? []) ?? (hint !== NO_MATCH && isLocale(hint) ? hint : null);
}

/**
 * Offers this page in the visitor's preferred language when it differs from the page's.
 * Never redirects: following the link or dismissing is the visitor's choice, and it is
 * remembered. Rendered nothing on the server, so the static page is the same for everyone.
 */
export function LanguageSuggestion({
  current,
  copy,
}: {
  current: Locale;
  copy: Record<Locale, SuggestionCopy>;
}) {
  const path = stripLocale(usePathname() ?? "/");
  const preferred = useSyncExternalStore(subscribe, getPreferred, () => null);
  const messageId = useId();

  const target = preferred && preferred !== current && !isExcluded(path) ? preferred : null;
  const c = target ? copy[target] : null;

  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!target) return;
    saveLocaleChoice(target);
    // Carry the query and hash over; the rendered href (middle click, copy link) has the path only.
    event.currentTarget.href = localePath(target, path) + location.search + location.hash;
  };
  const dismiss = () => saveLocaleChoice(current);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") dismiss();
  };

  // The live region is always present so screen readers announce the banner when it appears.
  return (
    <div aria-live="polite">
      {target && c && (
        <section
          aria-label={c.label}
          lang={htmlLang[target]}
          onKeyDown={onKeyDown}
          className="bg-space text-star"
        >
          <div className="page-x flex min-h-[44px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 py-2 text-center text-[13px] leading-[1.4]">
            <p id={messageId}>{c.message}</p>
            <div className="flex items-center gap-2">
              <a
                href={localePath(target, path)}
                hrefLang={htmlLang[target]}
                aria-describedby={messageId}
                onClick={go}
                className="rounded-full bg-star px-3.5 py-1.5 font-medium text-space transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-star"
              >
                {c.go}
              </a>
              <button
                type="button"
                onClick={dismiss}
                aria-label={c.dismissLabel}
                className="rounded-full px-3 py-1.5 underline-offset-[3px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-star"
              >
                {c.dismiss}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
