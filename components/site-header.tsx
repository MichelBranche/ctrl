import { HomeHeader } from "@/components/home/home-header";
import { getSiteMenusByLang } from "@/lib/site-menus";

/**
 * Site header for inner pages: the same pill nav as the home page (links, dropdowns, mobile menu),
 * always in its dark pill state so it reads on light and dark heroes alike.
 */
export async function SiteHeader() {
  const menusByLang = await getSiteMenusByLang();
  return <HomeHeader solid menusByLang={menusByLang} />;
}
