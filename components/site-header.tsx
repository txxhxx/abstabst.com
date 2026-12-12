import { getI18n } from "@/dictionaries";
import { SiteHeaderClient } from "./site-header-client";
import { getNavItems } from "./site-nav";
import { SOCIAL_PROFILES } from "@/lib/seo";

/**
 * Site header in the current locale.
 * @param current Unprefixed path of the page being shown, e.g. "/products".
 */
export async function SiteHeader({ current }: { current?: string }) {
  const { locale, t, href } = await getI18n();
  const { home, menu, closeMenu, search, account, x } = t.nav;
  return (
    <SiteHeaderClient
      items={getNavItems(t, locale)}
      labels={{ home, menu, closeMenu, search, account, x }}
      homeHref={href("/")}
      accountHref={href("/portal")}
      xHref={SOCIAL_PROFILES.x}
      current={current}
    />
  );
}
