import { NextResponse, userAgent, type NextRequest } from "next/server";
import { isLocale } from "@/lib/i18n";
import {
  LOCALE_CHOICE_COOKIE,
  LOCALE_HINT_COOKIE,
  NO_MATCH,
  matchLocale,
  parseAcceptLanguage,
} from "@/lib/locale-preference";

/**
 * Locale routing. Every page lives under `app/[lang]`:
 *   /kr, /kr/...   Korean, served as-is
 *   /en, /en/...   redirected to the unprefixed URL, so English has one address
 *   anything else  English, rewritten internally to /en/...
 *
 * Never redirects by language: it only records the visitor's preferred locale in a cookie for
 * the language suggestion banner (see `lib/locale-preference.ts`).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let response: NextResponse;
  if (pathname === "/kr" || pathname.startsWith("/kr/")) {
    response = NextResponse.next();
  } else if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  } else {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    response = NextResponse.rewrite(url);
  }

  setLocaleHint(request, response);
  return response;
}

/**
 * Record the locale matched from `Accept-Language` for the suggestion banner. Skipped for
 * crawlers (they get no hint, so no banner) and once the visitor has chosen a locale.
 */
function setLocaleHint(request: NextRequest, response: NextResponse) {
  if (userAgent(request).isBot) return;
  const choice = request.cookies.get(LOCALE_CHOICE_COOKIE)?.value;
  if (choice && isLocale(choice)) return;

  const hint =
    matchLocale(parseAcceptLanguage(request.headers.get("accept-language"))) ?? NO_MATCH;
  if (request.cookies.get(LOCALE_HINT_COOKIE)?.value === hint) return;
  response.cookies.set(LOCALE_HINT_COOKIE, hint, { path: "/", sameSite: "lax" });
}

export const config = {
  // Skip Next internals and any path with a file extension (images, icons, metadata files).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
