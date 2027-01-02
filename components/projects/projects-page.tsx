import { CtaLink } from "@/components/cta-link";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProjectsCta } from "@/components/projects/cta";
import { ProjectsBrowser, type CategoryCard } from "@/components/projects/projects-browser";
import { projectsCopy } from "@/components/projects/projects-copy";
import { ProjectsFolders, type FolderCategory } from "@/components/projects/projects-folders";
import { ProjectsMotion } from "@/components/projects/projects-motion";
import { SecuritySection } from "@/components/security/security-section";
import { categoryPath, folderWorks, projectCategories } from "@/lib/content";
import { localize, type Locale } from "@/lib/i18n";
import { publicMeta } from "@/lib/seo";
import "./projects.css";
import "@/components/ds/legacy-frame.css";

export function projectsMetadata(lang: Locale): Metadata {
  const c = projectsCopy[lang];
  return publicMeta(lang, { title: c.metaTitle, description: c.metaDescription, itPath: "/projects" });
}

export function ProjectsView({ lang }: { lang: Locale }) {
  const c = projectsCopy[lang];
  const items: CategoryCard[] = projectCategories.map((cat) => ({
    slug: cat.slug,
    label: cat.label[lang],
    title: cat.title[lang],
    text: cat.text[lang],
    image: cat.image,
    href: localize(categoryPath(cat), lang),
  }));
  const folders: FolderCategory[] = projectCategories.map((cat) => {
    const works = folderWorks(cat.slug);
    const sheets = works.length
      ? works.map((work) => ({
          title: work.title[lang],
          image: work.image ?? undefined,
          href: localize(work.href, lang),
        }))
      : [{ title: c.folderCategory, image: cat.image, href: localize(categoryPath(cat), lang) }];
    return {
      slug: cat.slug,
      label: cat.label[lang],
      countLabel: c.count(works.length),
      items: sheets,
    };
  });

  return (
    <>
      <SiteHeader />
      <main className="p-root pf" data-motion-root>
        <section className="p-hero">
          <span className="p-hero-frame" aria-hidden="true">
            <Image className="p-hero-img" src="/images/hero.jpg" alt="" fill priority sizes="(max-width: 760px) 100vw, 70vw" data-p-hero-img />
          </span>
          <div className="p-hero-copy">
            <p className="p-tag-hero p-mono" data-p-fade>{c.tag}</p>
            <h1 className="p-title" data-p-split>{c.title}</h1>
            <p className="p-lead" data-p-fade>
              {c.lead.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </p>
            <CtaLink href="#progetti" className="p-discover" data-p-fade>
              {c.all}
            </CtaLink>
          </div>
        </section>

        <div id="progetti">
        <div className="p-folders-desktop">
          <ProjectsFolders
            folders={folders}
            copy={{ openHint: c.folderOpen, closeHint: c.folderClose, prevLabel: c.folderPrev, nextLabel: c.folderNext }}
          />
        </div>
        <div className="p-list-mobile">
          <ProjectsBrowser
            items={items}
            copy={{ all: c.all, filterLabel: c.filterLabel, filterAll: c.filterAll, viewLabel: c.viewLabel, gridView: c.gridView, listView: c.listView, open: c.open }}
          />
        </div>
        </div>
        <ProjectsCta copy={c} href={localize("/contact", lang)} />
        <SecuritySection lang={lang} variant="projects" />
        <ProjectsMotion />
      </main>
      <SiteFooter />
    </>
  );
}
