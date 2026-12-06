import { getI18n } from "@/dictionaries";
import { SiteHeaderClient } from "./site-header-client";
import { getNavItems } from "./site-nav";

/**
 * Site header in the current locale.
 * @param current Unprefixed path of the page being shown, e.g. "/products".
 */
export async function SiteHeader({ current }: { current?: string }) {
  const { locale, t, href } = await getI18n();
  const { home, menu, closeMenu, search, account } = t.nav;
  return (
    <SiteHeaderClient
      items={getNavItems(t, locale)}
      labels={{ home, menu, closeMenu, search, account }}
      homeHref={href("/")}
      accountHref={href("/portal")}
      current={current}
    />
  );
}
