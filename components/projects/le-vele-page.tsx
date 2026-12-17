import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseCopy } from "@/components/projects/case-copy";
import { caseShot, caseText } from "@/components/projects/case-design";
import { CaseLive, ProjectCase } from "@/components/projects/project-case";
import { LeVeleFilm } from "@/components/projects/le-vele-film";
import { JsonLd } from "@/components/seo/json-ld";
import { LE_VELE, LE_VELE_MEDIA, getProjectCategory, websiteGroups, websitesInOrder } from "@/lib/content";
import { localize, withGermanFallback, type Locale } from "@/lib/i18n";
import { breadcrumbNode, faqNode, publicMeta, ORG_ID, SITE_URL } from "@/lib/seo";
import "./websites.css";

const money = {
  it: new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(LE_VELE.revenueEur),
  en: new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(LE_VELE.revenueEur),
};
const ads = {
  it: new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(LE_VELE.adsEur),
  en: new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(LE_VELE.adsEur),
};

const copy = withGermanFallback({
  it: {
    metaTitle: "Residence Le Vele: 14 prenotazioni, zero ads | CTRL®",
    metaDescription: `Caso studio CTRL®: il sito di Residence Le Vele ha portato ${LE_VELE.bookings} prenotazioni e ${money.it} nel primo mese online, senza spesa in advertising. Caso reale.`,
    lead: "Sito per una struttura ricettiva, progettato e sviluppato da CTRL®. Nel primo mese online le prenotazioni sono arrivate dal sito, senza una campagna ads.",
    storyTitle: "Cosa è successo",
    story: [
      "Residence Le Vele aveva bisogno di un sito proprio, non solo di una scheda su un portale. Il lavoro è stato il sito: camere, informazioni, e un modo per prenotare in modo diretto.",
      `Nel primo mese online i numeri verificati sono ${LE_VELE.bookings} prenotazioni e ${money.it}. La spesa in advertising è stata ${ads.it}.`,
      "Non è una promessa per la struttura successiva. Ogni hotel ha stagionalità, reputazione e offerta diverse. È un caso reale, con cifre che possiamo mostrare.",
    ],
    facts: [
      { label: "Prenotazioni", value: String(LE_VELE.bookings) },
      { label: "Primo mese", value: money.it },
      { label: "Advertising", value: ads.it },
    ],
    film: "Scorrimento del sito",
    filmDesktop: "Scorrimento del sito Residence Le Vele su desktop",
    filmMobile: "Scorrimento del sito Residence Le Vele su telefono",
    play: "Riproduci il video",
    faqTitle: "Domande frequenti",
    faqs: [
      { q: "I numeri sono del primo mese?", a: "Sì. 14 prenotazioni e 11.947 euro si riferiscono al primo mese online. La spesa in advertising in quel mese è stata 0 euro." },
      { q: "CTRL® ha costruito il sito?", a: "Sì. Il sito di Residence Le Vele è un lavoro di CTRL®." },
      { q: "Si può ottenere lo stesso risultato?", a: "Ogni struttura è diversa. Questi numeri descrivono questo caso, non un minimo garantito. Il metodo è un sito chiaro e una prenotazione diretta." },
      { q: "Dove vedo il sito dal vivo?", a: "Il sito pubblico è https://www.residencelevelestintino.it." },
    ],
  },
  en: {
    metaTitle: "Residence Le Vele: 14 bookings and no ad spend | CTRL®",
    metaDescription: `CTRL® case study: the Residence Le Vele website brought ${LE_VELE.bookings} bookings and ${money.en} in its first month online, with no advertising spend. A real case.`,
    lead: "A website for a hospitality business, designed and built by CTRL®. In the first month online the bookings came from the site, with no ad campaign.",
    storyTitle: "What happened",
    story: [
      "Residence Le Vele needed its own website, not only a listing on a portal. The work was the site: rooms, information, and a way to book directly.",
      `In the first month online the verified numbers are ${LE_VELE.bookings} bookings and ${money.en}. Advertising spend was ${ads.en}.`,
      "This is not a promise for the next property. Every hotel has a different season, reputation and offer. It is a real case, with figures we can show.",
    ],
    facts: [
      { label: "Bookings", value: String(LE_VELE.bookings) },
      { label: "First month", value: money.en },
      { label: "Advertising", value: ads.en },
    ],
    film: "Site scroll-through",
    filmDesktop: "Scroll-through of the Residence Le Vele website on desktop",
    filmMobile: "Scroll-through of the Residence Le Vele website on a phone",
    play: "Play the video",
    faqTitle: "Common questions",
    faqs: [
      { q: "Are the numbers from the first month?", a: "Yes. 14 bookings and €11,947 refer to the first month online. Advertising spend in that month was €0." },
      { q: "Did CTRL® build the website?", a: "Yes. The Residence Le Vele website is a CTRL® project." },
      { q: "Can the same result be expected?", a: "Every property is different. These numbers describe this case, not a guaranteed minimum. The method is a clear website and a direct booking." },
      { q: "Where is the live site?", a: "The live site is https://www.residencelevelestintino.it." },
    ],
  },
});

export function leVeleMetadata(lang: Locale): Metadata {
  const c = copy[lang];
  return publicMeta(lang, { title: c.metaTitle, description: c.metaDescription, itPath: LE_VELE.path, images: [LE_VELE_MEDIA.desktop.posterJpg] });
}

const localeTag: Record<Locale, string> = { it: "it-IT", en: "en-US", de: "de-DE", fr: "fr-FR" };

export function LeVeleView({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const ui = caseCopy(lang);
  const group = websiteGroups.find((item) => item.slug === "hospitality")?.label[lang] ?? "Hospitality";
  const category = getProjectCategory("websites")?.label[lang] ?? ui.projects;
  const list = websitesInOrder();
  const index = Math.max(0, list.findIndex((item) => item.slug === LE_VELE.slug));
  const project = list[index];
  const next = list[(index + 1) % list.length];
  const nextGroup = websiteGroups.find((item) => item.slug === next.group)?.label[lang] ?? "";
  const nextDesign = caseText(next.slug, lang);
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: ui.projects, path: "/projects" },
    { name: category, path: "/projects/websites" },
    { name: "Residence Le Vele", path: LE_VELE.path },
  ];
  const article = {
    "@type": "Article",
    headline: c.metaTitle,
    description: c.metaDescription,
    url: `${SITE_URL}${localize(LE_VELE.path, lang)}`,
    image: `${SITE_URL}${LE_VELE_MEDIA.desktop.posterJpg}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: "Residence Le Vele",
    inLanguage: localeTag[lang],
  };

  return (
    <>
      <JsonLd data={[breadcrumbNode(lang, crumbs), article, faqNode([...c.faqs])]} />
      <SiteHeader />
      <ProjectCase
        lang={lang}
        index={index + 1}
        total={list.length}
        crumbs={[
          { href: localize("/", lang), label: ui.home },
          { href: localize("/projects", lang), label: ui.projects },
          { href: localize("/projects/websites", lang), label: category },
        ]}
        title="Residence Le Vele"
        subtitle={project?.place?.[lang]}
        heroImage={{ src: LE_VELE_MEDIA.desktop.poster, alt: c.filmDesktop }}
        lead={c.lead}
        body={c.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        meta={[
          { label: ui.client, value: LE_VELE.client },
          { label: ui.industry, value: group },
          ...c.facts.map((fact) => ({ label: fact.label, value: fact.value, long: true })),
        ]}
        actions={<CaseLive href={LE_VELE.url} label={ui.live} newTab={ui.newTab} />}
        galleryLabel={c.film}
        main={{ node: <LeVeleFilm variant="fill" fixedCut={LE_VELE_MEDIA.desktop} labelDesktop={c.filmDesktop} labelMobile={c.filmMobile} playLabel={c.play} /> }}
        mobile={{ node: <LeVeleFilm variant="fill" fixedCut={LE_VELE_MEDIA.mobile} labelDesktop={c.filmDesktop} labelMobile={c.filmMobile} playLabel={c.play} /> }}
        aside={(
          <div className="pc-card pc-card-light pc-pad-lg">
            <h2 className="pc-aside-title" id="lv-faq-title">{c.faqTitle}</h2>
            <div className="pc-faq">
              {c.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
        next={{
          href: localize(`/projects/websites/${next.slug}`, lang),
          title: next.title[lang],
          category: nextDesign?.subtitle || nextGroup,
          image: nextDesign ? caseShot(next.slug, "main") : (typeof next.image === "string" ? next.image : undefined),
          index: ((index + 1) % list.length) + 1,
          total: list.length,
        }}
      />
      <SiteFooter />
    </>
  );
}
