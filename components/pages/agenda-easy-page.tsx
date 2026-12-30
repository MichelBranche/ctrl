import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AgendaMotion } from "@/components/agenda-easy/agenda-motion";
import { AgendaDemo } from "@/components/agenda-easy/agenda-video";
import { AGENDA_COPY, AGENDA_DEMO, AGENDA_PATH, AGENDA_SHOTS, AGENDA_URL } from "@/components/agenda-easy/agenda-copy";
import type { Locale } from "@/lib/i18n";
import { publicMeta } from "@/lib/seo";
import { ArrowUpRight } from "@/components/ds/arrow-up-right";
import "./agenda-easy-page.css";

const clashDisplay = localFont({
  src: [
    { path: "../../app/fonts/ClashDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../app/fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const satoshiPage = localFont({
  src: [
    { path: "../../app/fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../app/fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../app/fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-agenda-satoshi",
  display: "swap",
});

export function agendaEasyMetadata(lang: Locale): Metadata {
  const c = AGENDA_COPY[lang];
  return publicMeta(lang, {
    title: c.metaTitle,
    description: c.metaDesc,
    itPath: AGENDA_PATH,
    images: [{ url: "/images/agenda-easy/og.jpg", width: 1200, height: 630, alt: "Agenda Easy" }],
  });
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="ag-check">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OfficialLink({ className, href, children }: { className: string; href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <ArrowUpRight className="ag-arrow" strokeWidth={1.6} />
    </a>
  );
}

function Shot({ src, alt, w, h, sizes, priority, eager }: { src: string; alt: string; w: number; h: number; sizes: string; priority?: boolean; eager?: boolean }) {
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} quality={95} priority={priority} loading={priority || eager ? "eager" : undefined} />;
}

function Phone({ src, alt, w, h, priority, eager, sizes }: { src: string; alt: string; w: number; h: number; priority?: boolean; eager?: boolean; sizes?: string }) {
  return (
    <div className="ag-phone">
      <i className="ag-phone-notch" aria-hidden="true" />
      <Shot src={src} alt={alt} w={w} h={h} sizes={sizes ?? "(max-width: 809px) 58vw, 220px"} priority={priority} eager={eager} />
    </div>
  );
}

function Laptop({ src, alt, w, h, priority, eager }: { src: string; alt: string; w: number; h: number; priority?: boolean; eager?: boolean }) {
  return (
    <div className="ag-laptop">
      <div className="ag-laptop-screen">
        <Shot src={src} alt={alt} w={w} h={h} sizes="(max-width: 809px) 92vw, 52vw" priority={priority} eager={eager} />
      </div>
      <i className="ag-laptop-base" aria-hidden="true" />
    </div>
  );
}

export function AgendaEasyPage({ lang }: { lang: Locale }) {
  const c = AGENDA_COPY[lang];
  const f = c.feats;
  const s = AGENDA_SHOTS;
  return (
    <>
      <SiteHeader />
      <AgendaMotion>
        <main className={`ag ${clashDisplay.variable} ${satoshiPage.variable}`}>
          <section className="ag-hero" data-ag-hero>
            <div className="ag-card ag-hero-card">
              <div className="ag-hero-copy">
                <p className="ag-brand" data-ag-fade>
                  {/* eslint-disable-next-line @next/next/no-img-element -- 128px icon, already optimized webp */}
                  <img src="/images/ecosystem/agenda-icon.webp" alt="" width={128} height={128} />
                  <span>
                    agenda<span className="ag-brand-easy">easy.</span>
                  </span>
                  <span className="ag-pill ag-pill-lime">
                    <i aria-hidden="true" />
                    {c.status}
                  </span>
                </p>
                <h1 className="ag-hero-title">
                  <span data-ag-words>{c.title[0]}</span> <span data-ag-words>{c.title[1]}</span>
                </h1>
                <p className="ag-hero-lead" data-ag-fade>
                  {c.lead}
                </p>
                <div className="ag-actions" data-ag-fade>
                  <OfficialLink className="ag-cta" href={AGENDA_URL}>
                    {c.cta}
                  </OfficialLink>
                  <a href="#come-funziona" className="ag-ghost">
                    {c.watch}
                  </a>
                </div>
              </div>

              <div className="ag-stage" data-ag-tilt data-ag-hero-stage>
                <div className="ag-stage-laptop" data-ag-parallax="10">
                  <Laptop src={s.deskHome.src} alt={c.heroAlt} w={s.deskHome.w} h={s.deskHome.h} priority />
                </div>
              </div>
            </div>
          </section>

          <section className="ag-block" id="demo" aria-labelledby="ag-demo-title">
            <div className="ag-card ag-demo-card">
              <div className="ag-head">
                <p className="ag-kicker">{c.demoKicker}</p>
                <h2 className="ag-h2" id="ag-demo-title" data-ag-title>
                  {c.demoTitle}
                </h2>
              </div>
              <div className="ag-video-frame" data-ag-rise>
                <AgendaDemo playLabel={c.play} title={c.demoLabel} poster={s.demoPoster.src} />
              </div>
            </div>
          </section>

          <section className="ag-block" id="come-funziona" aria-labelledby="ag-feat-title">
            <div className="ag-card ag-feat-card">
              <div className="ag-head">
                <p className="ag-kicker ag-kicker-light">{c.featKicker}</p>
                <h2 className="ag-h2" id="ag-feat-title" data-ag-title>
                  {c.featTitle}
                </h2>
              </div>
              <ul className="ag-feats" data-ag-stagger>
                <FeatRow title={f.booking.title} text={f.booking.text} shot={s.phoneBooking} alt={c.phoneAlt} phoneOnly />
                <FeatRow title={f.agenda.title} text={f.agenda.text} shot={s.agenda} alt={f.agenda.alt} extra={s.agendaDark} extraAlt={f.agenda.alt} flip />
                <FeatRow title={f.clients.title} text={f.clients.text} shot={s.clients} alt={f.clients.alt} extra={s.team} extraAlt={f.team.alt} />
                <FeatRow title={f.memberships.title} text={f.memberships.text} shot={s.memberships} alt={f.memberships.alt} extra={s.report} extraAlt={f.report.alt} flip />
                <FeatRow title={f.theme.title} text={f.theme.text} shot={s.colors} alt={f.theme.alt} extra={s.reportDark} extraAlt={f.report.alt} />
                <FeatRow title={f.rewards.title} text={f.rewards.text} shot={s.rewards} alt={f.rewards.alt} extra={s.phoneHome} extraAlt={c.heroAlt} flip phone />
              </ul>
            </div>
          </section>

          <section className="ag-block" aria-labelledby="ag-plans-title">
            <div className="ag-card ag-plans-card">
              <div className="ag-head">
                <p className="ag-kicker">{c.plansKicker}</p>
                <h2 className="ag-h2" id="ag-plans-title" data-ag-title>
                  {c.plansTitle}
                </h2>
                <p className="ag-plans-lead">{c.plansLead}</p>
              </div>
              <ul className="ag-plans" data-ag-stagger>
                {c.plans.map((plan) => (
                  <li key={plan.name} className={plan.featured ? "ag-plan ag-plan-featured" : "ag-plan"}>
                    <p className="ag-plan-name">{plan.name}</p>
                    <p className="ag-plan-price">
                      {plan.price}
                      <span>{plan.period}</span>
                    </p>
                    <p className="ag-plan-lead">{plan.lead}</p>
                    <ul>
                      {plan.items.map((item) => (
                        <li key={item}>
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <OfficialLink className={plan.featured ? "ag-cta ag-cta-lime" : "ag-cta"} href={AGENDA_URL}>
                      {plan.cta}
                    </OfficialLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="ag-block" aria-labelledby="ag-close-title">
            <div className="ag-card ag-close-card">
              <h2 className="ag-close-title" id="ag-close-title" data-ag-title>
                {c.closeTitle.join(" ")}
              </h2>
              <p className="ag-close-lead">{c.closeLead}</p>
              <div className="ag-actions ag-actions-center">
                <OfficialLink className="ag-cta ag-cta-lime" href={AGENDA_URL}>
                  {c.cta}
                </OfficialLink>
                <OfficialLink className="ag-ghost ag-ghost-light" href={AGENDA_DEMO}>
                  {c.demo}
                </OfficialLink>
              </div>
              <p className="ag-by">{c.by}</p>
            </div>
          </section>
        </main>
      </AgendaMotion>
      <SiteFooter />
    </>
  );
}

function FeatRow({
  title,
  text,
  shot,
  alt,
  extra,
  extraAlt,
  flip,
  phone,
  phoneOnly,
}: {
  title: string;
  text: string;
  shot: { src: string; w: number; h: number };
  alt: string;
  extra?: { src: string; w: number; h: number };
  extraAlt?: string;
  flip?: boolean;
  phone?: boolean;
  phoneOnly?: boolean;
}) {
  return (
    <li className={`${flip ? "ag-feat ag-feat-flip" : "ag-feat"}${phoneOnly ? " ag-feat-phone-only" : ""}`}>
      <div className="ag-feat-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="ag-feat-shots" data-ag-tilt>
        {phoneOnly ? (
          <Phone src={shot.src} alt={alt} w={shot.w} h={shot.h} sizes="(max-width: 809px) 72vw, 280px" eager />
        ) : (
          <>
            <Laptop src={shot.src} alt={alt} w={shot.w} h={shot.h} eager />
            {phone && extra && extraAlt ? <Phone src={extra.src} alt={extraAlt} w={extra.w} h={extra.h} eager /> : null}
            {!phone && extra && extraAlt ? <Laptop src={extra.src} alt={extraAlt} w={extra.w} h={extra.h} eager /> : null}
          </>
        )}
      </div>
    </li>
  );
}
