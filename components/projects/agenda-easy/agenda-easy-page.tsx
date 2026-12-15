import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseCopy } from "@/components/projects/case-copy";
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

const ICONS = {
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0",
  layers: "M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
  chart: "M5 20V12M10 20V6M15 20v-9M20 20V4",
} as const;

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} />
    </svg>
  );
}

export function AgendaEasyView({ lang }: { lang: Locale }) {
  const c = agendaCopy[lang];
  const ui = caseCopy(lang);
  const category = getProjectCategory("webapps")?.label[lang] ?? c.tag;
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
        subtitle={c.lead}
        status={c.status}
        heroImage={{ src: `${IMG}/hero.webp`, alt: c.heroAlt }}
        lead={c.overviewTitle.map((line) => <span key={line}>{line}</span>)}
        body={<p>{c.overviewText}</p>}
        meta={[
          { label: ui.industry, value: category },
          ...c.facts.map((fact) => ({ label: fact.label, value: fact.value, long: true })),
        ]}
        actions={(
          <>
            <CaseLive href={AGENDA_EASY_LIVE} label={c.visit} newTab={c.newTab} />
            <a className="pc-text-link" href="#video">{c.watch}</a>
          </>
        )}
        main={{ src: `${IMG}/screen-desktop.webp`, alt: c.screensAlt[0] }}
        mobile={{ src: `${IMG}/screen-mobile.webp`, alt: c.screensAlt[1] }}
        galleryExtra={(
          <div className="pc-embed" id="video">
            <h3 className="pc-embed-title">{c.videoKicker}</h3>
            <YouTubeFacade id={AGENDA_EASY_VIDEO} title={c.videoLabel} play={c.play} poster={`${IMG}/video-poster.webp`} />
          </div>
        )}
        cards={c.features.map((feature) => ({
          title: feature.title,
          text: feature.text,
          icon: <Icon d={ICONS[feature.icon]} />,
        }))}
      />
      <SiteFooter />
    </>
  );
}
