import "@/components/ds/admin-ui.css";
import "@/components/ds/rubrica.css";
import "@/components/ds/site-content.css";
import { ProjectsEditor } from "@/components/admin/site-content/projects-editor";
import { requireSection } from "@/lib/admin";
import { getAdminCopy } from "@/lib/admin-locale";
import { navCatalog } from "@/lib/content";
import { dbConfigured } from "@/lib/db";
import { getSiteProjectsAdmin } from "@/lib/site-projects";
import Link from "next/link";

export default async function ContenutiProgettiPage() {
  await requireSection("siteContent");
  const { t } = await getAdminCopy();
  const copy = t.siteContent;
  let saved: Awaited<ReturnType<typeof getSiteProjectsAdmin>> = [];
  let dbOk = dbConfigured;
  if (dbConfigured) {
    try {
      saved = await getSiteProjectsAdmin();
    } catch {
      dbOk = false;
    }
  } else {
    saved = await getSiteProjectsAdmin();
  }
  const catalog = navCatalog();
  const rows = catalog.map((work) => {
    const row = saved.find((item) => item.slug === work.slug);
    return {
      slug: work.slug,
      title: work.title.it,
      year: work.year ?? "",
      featured: row?.featured ?? Boolean(work.featured),
      featuredOrder: row?.featuredOrder ?? work.featuredOrder ?? null,
      locked: work.slug === "residence-le-vele",
    };
  });

  return (
    <main className="ds-page rb sc">
      <header className="rb-head">
        <div className="rb-head-row">
          <div className="rb-head-title">
            <p className="rb-kicker">{copy.kicker}</p>
            <h1>{copy.title}</h1>
            <p className="sc-lead">{copy.lead}</p>
          </div>
          <div className="rb-head-actions">
            <a className="rb-btn" href="/projects" target="_blank" rel="noopener noreferrer">{copy.openProjects}</a>
          </div>
        </div>
        <nav className="rb-segs sc-tabs" aria-label={copy.title}>
          <Link href="/admin/sito/contenuti">{copy.tabTeam}</Link>
          <Link href="/admin/sito/contenuti/progetti" aria-current="page">{copy.tabProjects}</Link>
        </nav>
      </header>
      <ProjectsEditor rows={rows} dbOk={dbOk} />
    </main>
  );
}
