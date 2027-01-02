import "server-only";
import { cacheLife, cacheTag, revalidatePath, updateTag } from "next/cache";
import { navCatalog, type FeaturedOverride } from "@/lib/content";
import { db, dbConfigured } from "@/lib/db";
import { locales, localize } from "@/lib/i18n";
import { ensureSiteProjectSchema } from "@/lib/migrate";
import { SITE_PROJECTS_ADMIN, SITE_PROJECTS_TAG, type SiteProjectFeatured } from "@/lib/site-projects-core";

export { SITE_PROJECTS_ADMIN, SITE_PROJECTS_TAG } from "@/lib/site-projects-core";
export type { SiteProjectFeatured } from "@/lib/site-projects-core";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function catalogDefaults(): SiteProjectFeatured[] {
  return navCatalog().map((work) => ({
    slug: work.slug,
    featured: Boolean(work.featured) && work.slug !== "residence-le-vele",
    featuredOrder: work.featuredOrder ?? null,
  }));
}

async function ready(): Promise<void> {
  await ensureSiteProjectSchema();
}

async function queryOverrides(): Promise<FeaturedOverride[]> {
  "use cache";
  cacheTag(SITE_PROJECTS_TAG);
  cacheLife({ stale: 30, revalidate: 3600, expire: 86400 * 7 });
  await ready();
  const result = await db().execute("SELECT slug, featured, featured_order FROM site_project_featured");
  return result.rows.map((row) => ({
    slug: String(row.slug),
    featured: Number(row.featured) === 1,
    featuredOrder: row.featured_order == null ? null : Number(row.featured_order),
  }));
}

/** Public featured overrides. Empty when Turso is missing, so the data flags apply. */
export async function getFeaturedOverrides(): Promise<FeaturedOverride[]> {
  if (!dbConfigured) return [];
  try {
    return await queryOverrides();
  } catch {
    return [];
  }
}

/** Admin list: catalogue defaults merged with any saved rows. */
export async function getSiteProjectsAdmin(): Promise<SiteProjectFeatured[]> {
  const defaults = catalogDefaults();
  if (!dbConfigured) return defaults;
  await ready();
  const result = await db().execute("SELECT slug, featured, featured_order FROM site_project_featured");
  const saved = new Map(result.rows.map((row) => [String(row.slug), row]));
  return defaults.map((item) => {
    const row = saved.get(item.slug);
    if (!row) return item;
    return {
      slug: item.slug,
      featured: Number(row.featured) === 1,
      featuredOrder: row.featured_order == null ? item.featuredOrder : Number(row.featured_order),
    };
  });
}

export async function setSiteProjectFeatured(slug: string, featured: boolean, featuredOrder: number | null): Promise<SiteProjectFeatured | null> {
  if (!SLUG_RE.test(slug) || !navCatalog().some((work) => work.slug === slug)) return null;
  if (slug === "residence-le-vele" && featured) return null;
  await ready();
  const order = featuredOrder == null || !Number.isFinite(featuredOrder) ? null : Math.max(0, Math.min(99, Math.round(featuredOrder)));
  await db().execute({
    sql: `INSERT INTO site_project_featured (slug, featured, featured_order, updated_at)
          VALUES (?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
          ON CONFLICT(slug) DO UPDATE SET featured = excluded.featured, featured_order = excluded.featured_order, updated_at = excluded.updated_at`,
    args: [slug, featured ? 1 : 0, order],
  });
  return { slug, featured, featuredOrder: order };
}

export function revalidateSiteProjects(): void {
  updateTag(SITE_PROJECTS_TAG);
  for (const lang of locales) {
    revalidatePath(localize("/", lang), "layout");
    revalidatePath(localize("/projects", lang));
  }
  revalidatePath(SITE_PROJECTS_ADMIN);
}
