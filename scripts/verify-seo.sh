#!/usr/bin/env bash
# Post-deploy SEO check for the canonical host.
#
#   bash scripts/verify-seo.sh                    # checks https://abstabst.com
#   bash scripts/verify-seo.sh http://localhost:3000   # same checks, www tests skipped
#
# Checks:
#   1. Every sitemap URL answers 200 with no redirect, and its canonical is itself.
#   2. The www URL for the same path (and query) answers a single 308 to the apex URL.
#   3. http -> https, legacy redirects (/about, /collaborate, /kr/en/...) and /en/... are 308.
#   4. English pages contain no /kr/en links; og:image / logo URLs answer 200.
set -uo pipefail

APEX="${1:-https://abstabst.com}"
APEX="${APEX%/}"
HOST="${APEX#*://}"
CHECK_WWW=1
case "$HOST" in localhost* | 127.0.0.1* | *.localhost*) CHECK_WWW=0 ;; esac
WWW="https://www.${HOST}"

fails=0
pass() { printf '  \033[32mok\033[0m   %s\n' "$1"; }
fail() { printf '  \033[31mFAIL\033[0m %s\n' "$1"; fails=$((fails + 1)); }

# status, Location header (empty when none), for a single request without following redirects.
probe() { curl -s -o /dev/null -w '%{http_code} %{redirect_url}' --max-time 20 "$1"; }

# Canonical href of a page, trailing slash removed except for the bare origin.
canonical_of() {
  curl -s --max-time 20 "$1" |
    grep -oiE '<link[^>]+rel="canonical"[^>]*>' | head -1 |
    grep -oE 'href="[^"]*"' | sed -E 's/^href="(.*)"$/\1/'
}
norm() { local u="${1%/}"; echo "$u"; }

# expect_redirect URL EXPECTED_LOCATION: one 308 straight to the expected URL.
expect_redirect() {
  local res code loc
  res=$(probe "$1"); code=${res%% *}; loc=${res#* }
  if [ "$code" = 308 ] && [ "$loc" = "$2" ]; then pass "$1 -> 308 $2"
  else fail "$1 -> $code ${loc:-<no Location>} (expected 308 $2)"; fi
}

echo "== 1. Sitemap URLs ($APEX/sitemap.xml)"
locs=$(curl -s --max-time 20 "$APEX/sitemap.xml" | grep -oE '<loc>[^<]+</loc>' | sed -E 's#</?loc>##g')
if [ -z "$locs" ]; then fail "sitemap.xml empty or unreachable"; fi
for url in $locs; do
  case "$url" in "$APEX"/* | "$APEX") ;; *)
    # Locally the sitemap still lists production URLs: test the same path on $APEX.
    [ "$CHECK_WWW" = 0 ] && url="$APEX/${url#*://*/}" || { fail "$url is not on $APEX"; continue; } ;;
  esac
  res=$(probe "$url"); code=${res%% *}
  if [ "$code" != 200 ]; then fail "$url -> $code ${res#* }"; continue; fi
  canon=$(canonical_of "$url")
  expected="$url"
  [ "$CHECK_WWW" = 0 ] && expected="https://abstabst.com/${url#*://*/}"
  if [ "$(norm "$canon")" = "$(norm "$expected")" ]; then pass "$url 200, canonical self"
  else fail "$url 200, canonical is '${canon:-<none>}'"; fi
done

if [ "$CHECK_WWW" = 1 ]; then
  echo "== 2. www -> apex (single 308, same path and query)"
  for url in $locs; do
    path="/${url#*://*/}"; [ "$url" = "$APEX" ] && path="/"
    expect_redirect "${WWW}${path}" "${APEX}${path}"
  done
  expect_redirect "${WWW}/company?utm_source=test&a=1" "${APEX}/company?utm_source=test&a=1"
  expect_redirect "${WWW}/sitemap.xml" "${APEX}/sitemap.xml"
  expect_redirect "${WWW}/robots.txt" "${APEX}/robots.txt"

  echo "== 3a. http -> https"
  expect_redirect "http://${HOST}/company" "${APEX}/company"
  # http://www goes to https://www first (Vercel's HTTPS step), then to the apex: two hops.
  final=$(curl -s -o /dev/null -L -w '%{url_effective} %{http_code}' --max-time 20 "http://www.${HOST}/company")
  [ "$final" = "${APEX}/company 200" ] && pass "http://www.${HOST}/company ends at ${APEX}/company 200" \
    || fail "http://www.${HOST}/company ends at $final"
fi

echo "== 3b. Legacy redirects"
expect_redirect "$APEX/about" "$APEX/company"
expect_redirect "$APEX/kr/about" "$APEX/kr/company"
expect_redirect "$APEX/collaborate" "$APEX/business"
expect_redirect "$APEX/kr/collaborate" "$APEX/kr/business"
expect_redirect "$APEX/kr/en" "$APEX/kr"
expect_redirect "$APEX/kr/en/company" "$APEX/kr/company"
expect_redirect "$APEX/kr/en/privacy?a=1" "$APEX/kr/privacy?a=1"
expect_redirect "$APEX/en/company" "$APEX/company"

echo "== 4. Page content"
for path in / /products /photostar /company /business /business/ai-setup /business/pricing /business/contact /company/leadership /privacy /terms; do
  n=$(curl -s --max-time 20 "$APEX$path" | grep -oE 'href="/kr/en[^"]*"' | wc -l | tr -d ' ')
  [ "$n" = 0 ] && pass "$path has no /kr/en links" || fail "$path has $n /kr/en links"
done
for asset in /brand/og-image.png /brand/abx-icon.png; do
  code=$(probe "$APEX$asset"); code=${code%% *}
  [ "$code" = 200 ] && pass "$asset 200" || fail "$asset -> $code"
done
robots=$(curl -s --max-time 20 "$APEX/robots.txt")
echo "$robots" | grep -q '^Disallow: /portal$' && pass "robots.txt keeps Disallow: /portal" || fail "robots.txt lost Disallow: /portal"
echo "$robots" | grep -q '^Sitemap: https://abstabst.com/sitemap.xml$' && pass "robots.txt Sitemap is apex" || fail "robots.txt Sitemap line wrong"

echo
if [ "$fails" = 0 ]; then echo "All checks passed."; else echo "$fails check(s) failed."; exit 1; fi
