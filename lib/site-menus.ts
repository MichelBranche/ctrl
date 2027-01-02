import "server-only";
import type { Locale } from "@/lib/i18n";
import { siteMenusFromOverrides, type NavMenu } from "@/lib/nav-menus";
import { getFeaturedOverrides } from "@/lib/site-projects";

export async function getSiteMenus(lang: Locale): Promise<NavMenu[]> {
  const overrides = await getFeaturedOverrides();
  return siteMenusFromOverrides(lang, overrides);
}

export async function getSiteMenusByLang(): Promise<Record<Locale, NavMenu[]>> {
  const overrides = await getFeaturedOverrides();
  return {
    it: siteMenusFromOverrides("it", overrides),
    en: siteMenusFromOverrides("en", overrides),
    de: siteMenusFromOverrides("de", overrides),
    fr: siteMenusFromOverrides("fr", overrides),
  };
}
