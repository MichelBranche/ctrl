import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { allocateShots, type CaseShot } from "@/components/projects/case-media";
import { caseCopy, sbranoVideo, shotCaption } from "@/components/projects/case-copy";
import { CaseLive, ProjectCase, type CaseImage, type CaseMeta } from "@/components/projects/project-case";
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

function same(a?: string, b?: string) {
  return (a ?? "").trim().toLowerCase() === (b ?? "").trim().toLowerCase();
}

function asImage(shot: CaseShot, title: string, caption: string | undefined): CaseImage {
  return { src: shot.src, alt: caption ? `${title}, ${caption}` : title, caption };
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
  const shots = allocateShots(typeof p.image === "string" ? p.image : null, p.gallery);
  const live = p.localizedUrl?.[lang] ?? p.url;
  const captionFor = (shot: CaseShot) => (shot.kind === "mobile" ? ui.shotMobile : shotCaption(shot.src, lang));

  const meta: CaseMeta[] = [];
  if (p.client && !same(p.client, place)) meta.push({ label: ui.client, value: p.client });
  if (group) meta.push({ label: ui.industry, value: group });
  if (p.year) meta.push({ label: ui.year, value: p.year });
  if (place) meta.push({ label: ui.location, value: place });
  if (p.tech?.length) meta.push({ label: ui.stack, value: p.tech.join(", ") });
  if (p.author) {
    meta.push({
      label: ui.author,
      value: (
        <a href={p.author.url} target="_blank" rel="noopener noreferrer">
          {p.author.name}
          <span className="pc-sr">{ui.newTab}</span>
        </a>
      ),
    });
  }

  const cards = shots.extra.flatMap((shot) => {
    const caption = shotCaption(shot.src, lang);
    if (!caption) return [];
    return [{ title: caption, image: asImage(shot, title, caption) }];
  });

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
        subtitle={group}
        location={place}
        year={p.year}
        heroImage={typeof p.image === "string" ? { src: p.image, alt: title } : undefined}
        lead={p.description?.[lang]}
        meta={meta}
        actions={live ? <CaseLive href={live} label={ui.live} newTab={ui.newTab} /> : undefined}
        main={shots.main ? asImage(shots.main, title, captionFor(shots.main)) : undefined}
        stack={shots.stack.map((shot) => asImage(shot, title, captionFor(shot)))}
        mobile={shots.mobile ? asImage(shots.mobile, title, ui.shotMobile) : undefined}
        galleryExtra={p.slug === "sbrano" ? <SbranoVideo lang={lang} /> : undefined}
        cards={cards}
        next={{
          href: localize(`/projects/websites/${next.slug}`, lang),
          title: next.title[lang],
          category: nextGroup,
          image: typeof next.image === "string" ? next.image : undefined,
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
