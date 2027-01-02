/** Shared featured-project types. No server-only imports: the admin editor uses these. */

export const SITE_PROJECTS_TAG = "site-projects";
export const SITE_PROJECTS_ADMIN = "/admin/sito/contenuti";

export type SiteProjectFeatured = {
  slug: string;
  featured: boolean;
  featuredOrder: number | null;
};
