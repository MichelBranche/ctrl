import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AgendaMotion } from "@/components/agenda-easy/agenda-motion";
import { AgendaDemo, AgendaVideo } from "@/components/agenda-easy/agenda-video";
import { AGENDA_COPY, AGENDA_DEMO, AGENDA_PATH, AGENDA_SHOTS, AGENDA_URL, AGENDA_VIDEO } from "@/components/agenda-easy/agenda-copy";
import type { Locale } from "@/lib/i18n";
import { publicMeta } from "@/lib/seo";
import { ArrowUpRight } from "@/components/ds/arrow-up-right";
import "./agenda-easy-page.css";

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

function Shot({ src, alt, w, h, sizes, priority }: { src: string; alt: string; w: number; h: number; sizes: string; priority?: boolean }) {
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} quality={90} priority={priority} />;
}

export function AgendaEasyPage({ lang }: { lang: Locale }) {
  const c = AGENDA_COPY[lang];
  const f = c.feats;
  const ui = c.stepUi;
  const s = AGENDA_SHOTS;

  return (
    <>
      <SiteHeader />
      <AgendaMotion>
        <main className="ag">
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
                  <a href="#video" className="ag-ghost">
                    {c.watch}
                  </a>
                </div>
              </div>

              <div className="ag-hero-visual" data-ag-hero-shot>
                <div className="ag-hero-desk">
                  <Shot src={s.hero.src} alt={c.heroAlt} w={s.hero.w} h={s.hero.h} sizes="(max-width: 809px) 92vw, 46vw" priority />
                </div>
                <div className="ag-hero-phone">
                  <Shot src={s.bookingPhone.src} alt={f.booking.alt} w={s.bookingPhone.w} h={s.bookingPhone.h} sizes="(max-width: 809px) 38vw, 14vw" />
                </div>
              </div>
            </div>
          </section>

          <section className="ag-block" id="video" aria-labelledby="ag-video-title">
            <div className="ag-card ag-video-card">
              <div className="ag-video-head">
                <p className="ag-kicker ag-kicker-light">{c.videoKicker}</p>
                <a href={`https://www.youtube.com/watch?v=${AGENDA_VIDEO.id}`} target="_blank" rel="noopener noreferrer" className="ag-link">
                  {c.onYoutube}
                  <ArrowUpRight className="ag-arrow" strokeWidth={1.6} />
                </a>
              </div>
              <div className="ag-video-frame" data-ag-rise>
                <AgendaVideo playLabel={c.play} />
              </div>
              <h2 className="ag-slogan" id="ag-video-title">
                <span data-ag-title>{c.slogan[0]}</span> <span className="ag-slogan-pill">{c.slogan[1]}</span>
              </h2>
            </div>
          </section>

          <section className="ag-block" aria-labelledby="ag-steps-title">
            <div className="ag-card ag-steps-card">
              <div className="ag-head">
                <p className="ag-kicker">{c.stepsKicker}</p>
                <h2 className="ag-h2" id="ag-steps-title" data-ag-title>
                  {c.stepsTitle}
                </h2>
              </div>
              <ol className="ag-steps" data-ag-stagger>
                <li className="ag-step" data-ag-loop>
                  <div className="ag-step-ui ag-ui-setup" aria-hidden="true">
                    {ui.setup.map((row, i) => (
                      <span key={row} className="ag-block-row" style={{ "--k": i } as React.CSSProperties}>
                        <i />
                        {row}
                      </span>
                    ))}
                  </div>
                  <StepText step={c.steps[0]} />
                </li>
                <li className="ag-step" data-ag-loop>
                  <div className="ag-step-ui ag-ui-share" aria-hidden="true">
                    <span className="ag-send-link">{ui.link}</span>
                    <span className="ag-send-done">
                      <Check />
                      {ui.shared}
                    </span>
                  </div>
                  <StepText step={c.steps[1]} />
                </li>
                <li className="ag-step" data-ag-loop>
                  <div className="ag-step-ui ag-ui-book" aria-hidden="true">
                    <span className="ag-chip">{ui.service}</span>
                    <span className="ag-chip ag-chip-ink">{ui.slot}</span>
                  </div>
                  <StepText step={c.steps[2]} />
                </li>
                <li className="ag-step" data-ag-loop>
                  <div className="ag-step-ui ag-ui-confirm" aria-hidden="true">
                    <span className="ag-toast">
                      <Check />
                      {ui.confirmed}
                    </span>
                    <span className="ag-toast ag-toast-ink">
                      <Check />
                      {ui.mail}
                    </span>
                  </div>
                  <StepText step={c.steps[3]} />
                </li>
                <li className="ag-step" data-ag-loop>
                  <div className="ag-step-ui ag-ui-remind" aria-hidden="true">
                    <span className="ag-toast">
                      <Check />
                      {ui.reminder}
                    </span>
                  </div>
                  <StepText step={c.steps[4]} />
                </li>
              </ol>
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

          <section className="ag-block" aria-labelledby="ag-feat-title">
            <div className="ag-card ag-feat-card">
              <div className="ag-head">
                <p className="ag-kicker ag-kicker-light">{c.featKicker}</p>
                <h2 className="ag-h2" id="ag-feat-title" data-ag-title>
                  {c.featTitle}
                </h2>
              </div>
              <ul className="ag-feats" data-ag-stagger>
                <FeatRow title={f.booking.title} text={f.booking.text} shot={s.booking} alt={f.booking.alt} extra={s.bookingPro} extraAlt={f.booking.alt} />
                <FeatRow title={f.agenda.title} text={f.agenda.text} shot={s.agenda} alt={f.agenda.alt} extra={s.agendaDark} extraAlt={f.agenda.alt} flip />
                <FeatRow title={f.clients.title} text={f.clients.text} shot={s.clients} alt={f.clients.alt} extra={s.team} extraAlt={f.team.alt} />
                <FeatRow title={f.memberships.title} text={f.memberships.text} shot={s.memberships} alt={f.memberships.alt} extra={s.report} extraAlt={f.report.alt} flip />
                <FeatRow title={f.theme.title} text={f.theme.text} shot={s.colors} alt={f.theme.alt} extra={s.reportDark} extraAlt={f.report.alt} />
                <FeatRow title={f.rewards.title} text={f.rewards.text} shot={s.rewards} alt={f.rewards.alt} extra={s.phones} extraAlt={c.phoneAlt} flip />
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

function StepText({ step }: { step: { n: string; title: string; text: string } }) {
  return (
    <div className="ag-step-text">
      <span className="ag-step-n">{step.n}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </div>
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
}: {
  title: string;
  text: string;
  shot: { src: string; w: number; h: number };
  alt: string;
  extra: { src: string; w: number; h: number };
  extraAlt: string;
  flip?: boolean;
}) {
  return (
    <li className={flip ? "ag-feat ag-feat-flip" : "ag-feat"}>
      <div className="ag-feat-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="ag-feat-shots">
        <Shot src={shot.src} alt={alt} w={shot.w} h={shot.h} sizes="(max-width: 809px) 92vw, 42vw" />
        <Shot src={extra.src} alt={extraAlt} w={extra.w} h={extra.h} sizes="(max-width: 809px) 92vw, 22vw" />
      </div>
    </li>
  );
}
