import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseCopy } from "@/components/projects/case-copy";
import { caseShot, caseText } from "@/components/projects/case-design";
import { CaseLive, ProjectCase } from "@/components/projects/project-case";
import { AGENDA_EASY_LIVE, AGENDA_EASY_VIDEO, agendaCopy } from "./copy";
import { YouTubeFacade } from "./youtube-facade";
import { getProjectCategory } from "@/lib/content";
import { localize, type Locale } from "@/lib/i18n";
import { publicMeta } from "@/lib/seo";
import "./agenda-easy.css";

export const AGENDA_EASY_PATH = "/projects/webapps/agenda-easy";
const IMG = "/images/projects/agenda-easy";

export function agendaEasyMetadata(lang: Locale): Metadata {
  const c = agendaCopy[lang];
  return publicMeta(lang, { title: c.metaTitle, description: c.metaDescription, itPath: AGENDA_EASY_PATH, images: [`${IMG}/hero.webp`] });
}

export function AgendaEasyView({ lang }: { lang: Locale }) {
  const c = agendaCopy[lang];
  const ui = caseCopy(lang);
  const design = caseText("agenda-easy", lang);
  if (!design) return null;
  const category = getProjectCategory("webapps")?.label[lang] ?? c.tag;
  const shot = (name: Parameters<typeof caseShot>[1]) => caseShot("agenda-easy", name);
  return (
    <>
      <SiteHeader />
      <ProjectCase
        lang={lang}
        index={1}
        total={1}
        crumbs={[
          { href: localize("/", lang), label: ui.home },
          { href: localize("/projects", lang), label: ui.projects },
          { href: localize("/services/webapp", lang), label: category },
        ]}
        title="Agenda Easy"
        subtitle={design.subtitle}
        location={design.location}
        status={c.status}
        heroFrame="tall"
        heroImage={{ src: shot("showcase"), alt: c.heroAlt }}
        lead={design.headline}
        body={(
          <>
            <p>{design.support}</p>
            <ul className="pc-feature-list">
              {c.features.map((feature) => <li key={feature.title}><strong>{feature.title}.</strong> {feature.text}</li>)}
            </ul>
          </>
        )}
        meta={[
          { label: ui.client, value: design.client },
          { label: ui.services, value: design.services },
          { label: ui.industry, value: category },
          ...(design.location ? [{ label: ui.location, value: design.location }] : []),
          ...c.facts.map((fact) => ({ label: fact.label, value: fact.value, long: true })),
        ]}
        actions={(
          <>
            <CaseLive href={AGENDA_EASY_LIVE} label={c.visit} newTab={c.newTab} />
            <a className="pc-text-link" href="#video">{c.watch}</a>
          </>
        )}
        main={{ src: shot("main"), alt: c.screensAlt[0] }}
        stack={[
          { src: shot("page-a"), alt: c.screensAlt[0] },
          { src: shot("page-b"), alt: c.screensAlt[1] },
        ]}
        mobile={{ src: shot("phone"), alt: c.screensAlt[1], fit: "contain" }}
        galleryExtra={(
          <div className="pc-embed" id="video">
            <h3 className="pc-embed-title">{c.videoKicker}</h3>
            <YouTubeFacade id={AGENDA_EASY_VIDEO} title={c.videoLabel} play={c.play} poster={`${IMG}/video-poster.webp`} />
          </div>
        )}
        intentionNote={design.note}
        palette={design.palette}
        cards={[
          { title: ui.type, text: design.fonts.join(" · "), image: { src: shot("type"), alt: design.fonts.join(", ") } },
          { title: ui.ui, text: design.ui, image: { src: shot("ui"), alt: design.ui } },
          { title: ui.responsive, text: ui.responsiveText, image: { src: shot("phone"), alt: c.screensAlt[1], fit: "contain" } },
          { title: ui.nav, text: design.nav, image: { src: shot("nav"), alt: design.nav } },
        ]}
      />
      <SiteFooter />
    </>
  );
}
