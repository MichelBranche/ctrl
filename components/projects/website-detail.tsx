import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseCopy, sbranoVideo } from "@/components/projects/case-copy";
import { caseShot, caseText } from "@/components/projects/case-design";
import { CaseLive, ProjectCase, type CaseMeta } from "@/components/projects/project-case";
import { getProjectCategory, websiteGroups, websitesInOrder } from "@/lib/content";
import { localize, type Locale } from "@/lib/i18n";
import { projectDocumentDescription, projectDocumentTitle, publicMeta } from "@/lib/seo";

export function websiteSlugs() {
  return websitesInOrder().map((p) => p.slug);
}

export function websiteMetadata(slug: string, lang: Locale): Metadata {
  const p = websitesInOrder().find((w) => w.slug === slug);
  if (!p) return {};
  const path = `/projects/websites/${p.slug}`;
  const title = projectDocumentTitle(p.title[lang], lang);
  const description = projectDocumentDescription(p.description?.[lang] ?? p.title[lang], lang);
  return publicMeta(lang, { title, description, itPath: path, images: [p.image as string] });
}

export function WebsiteDetail({ slug, lang }: { slug: string; lang: Locale }) {
  const list = websitesInOrder();
  const i = list.findIndex((w) => w.slug === slug);
  if (i < 0) notFound();
  const p = list[i];
  const next = list[(i + 1) % list.length];
  const ui = caseCopy(lang);
  const title = p.title[lang];
  const place = p.place?.[lang];
  const group = websiteGroups.find((item) => item.slug === p.group)?.label[lang];
  const nextGroup = websiteGroups.find((item) => item.slug === next.group)?.label[lang] ?? "";
  const category = getProjectCategory("websites")?.label[lang] ?? ui.projects;
  const live = p.localizedUrl?.[lang] ?? p.url;
  const design = caseText(slug, lang);
  if (!design) notFound();
  const nextDesign = caseText(next.slug, lang);
  const shot = (name: Parameters<typeof caseShot>[1]) => caseShot(slug, name);
  const nextShot = caseShot(next.slug, "main");

  const meta: CaseMeta[] = [
    { label: ui.client, value: design.client },
    { label: ui.services, value: design.services },
    ...(group ? [{ label: ui.industry, value: group }] : []),
    ...(p.year ? [{ label: ui.year, value: p.year }] : []),
    ...((design.location ?? place) ? [{ label: ui.location, value: design.location ?? place }] : []),
  ];

  const cards = [
    { title: ui.type, text: design.fonts.join(" · "), image: { src: shot("type"), alt: `${title}, ${design.fonts.join(", ")}` } },
    { title: ui.ui, text: design.ui, image: { src: shot("ui"), alt: `${title}, ${design.ui}` } },
    { title: ui.responsive, text: ui.responsiveText, image: { src: shot("phone"), alt: `${title}, ${ui.responsive}`, fit: "contain" as const } },
    { title: ui.nav, text: design.nav, image: { src: shot("nav"), alt: `${title}, ${design.nav}` } },
  ];

  return (
    <>
      <SiteHeader />
      <ProjectCase
        lang={lang}
        index={i + 1}
        total={list.length}
        crumbs={[
          { href: localize("/", lang), label: ui.home },
          { href: localize("/projects", lang), label: ui.projects },
          { href: localize("/projects/websites", lang), label: category },
        ]}
        title={title}
        subtitle={design.subtitle}
        location={design.location ?? place}
        year={p.year}
        heroFrame="tall"
        heroImage={{ src: shot("showcase"), alt: title }}
        lead={design.headline}
        body={<p>{design.support}</p>}
        meta={meta}
        actions={live ? <CaseLive href={live} label={ui.live} newTab={ui.newTab} /> : undefined}
        main={{ src: shot("main"), alt: title }}
        stack={[
          { src: shot("page-a"), alt: `${title}, ${ui.gallery}` },
          { src: shot("page-b"), alt: `${title}, ${ui.gallery}` },
        ]}
        mobile={{ src: shot("phone"), alt: `${title}, ${ui.shotMobile}`, fit: "contain" }}
        galleryExtra={p.slug === "sbrano" ? <SbranoVideo lang={lang} /> : undefined}
        intentionNote={design.note}
        palette={design.palette}
        cards={cards}
        next={{
          href: localize(`/projects/websites/${next.slug}`, lang),
          title: next.title[lang],
          category: nextDesign?.subtitle || nextGroup,
          image: nextDesign ? nextShot : (typeof next.image === "string" ? next.image : undefined),
          index: ((i + 1) % list.length) + 1,
          total: list.length,
        }}
      />
      <SiteFooter />
    </>
  );
}

function SbranoVideo({ lang }: { lang: Locale }) {
  const video = sbranoVideo[lang];
  return (
    <div className="pc-embed">
      <h3 className="pc-embed-title">{video.title}</h3>
      <div className="pc-embed-frame">
        <iframe
          src="https://www.youtube-nocookie.com/embed/0pf4jBsvAac?rel=0"
          title={video.label}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
