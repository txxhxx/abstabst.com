import { NextResponse, type NextRequest } from "next/server";

/**
 * Locale routing. Every page lives under `app/[lang]`:
 *   /kr, /kr/...   Korean, served as-is
 *   /en, /en/...   redirected to the unprefixed URL, so English has one address
 *   anything else  English, rewritten internally to /en/...
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/kr" || pathname.startsWith("/kr/")) return;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and any path with a file extension (images, icons, metadata files).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
