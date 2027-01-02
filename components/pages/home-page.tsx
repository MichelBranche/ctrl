import Image from "next/image";
import Link from "next/link";
import { HeroReviews } from "@/components/hero-reviews";
import { HomeFilm } from "@/components/home-film";
import { HomeEcosystem } from "@/components/home/home-ecosystem";
import { HomeHeader } from "@/components/home/home-header";
import { HomeMotionV2 } from "@/components/home/home-motion-v2";
import { HomePlates } from "@/components/home/home-plates";
import { HomeTestimonials } from "@/components/home/home-testimonials";
import { SiteFooter } from "@/components/site-footer";
import { services } from "@/lib/content";
import { getSiteMenus } from "@/lib/site-menus";
import { showTestimonials } from "@/lib/testimonials";
import { presentReviews } from "@/lib/google-reviews-core";
import { getGoogleReviews } from "@/lib/google-reviews";
import { getStudioVideos } from "@/lib/ctrl-videos-feed";
import { dict, localize, type Locale } from "@/lib/i18n";
import { ArrowUpRight } from "@/components/ds/arrow-up-right";
import "./home-v2.css";

function Marquee({ text, tone = "dark" }: { text: string; tone?: "dark" | "light" }) {
  const items = Array.from({ length: 6 }, (_, i) => i);
  return (
    <section className="hv-marquee" data-tone={tone} aria-label={text}>
      <div className="hv-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <p className="hv-marquee-set" key={copy}>
            {items.map((i) => (
              <span key={i} className="hv-marquee-item">
                {text}
                <i className="hv-marquee-sep" />
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}

export async function HomePage({ lang }: { lang: Locale }) {
  const t = dict[lang];
  const h = t.home;
  const b = t.bookings;
  const [reviews, videos] = await Promise.all([getGoogleReviews(), getStudioVideos()]);
  const reviewStrip = reviews?.reviews.length ? presentReviews(reviews, lang) : null;

  return (
    <>
      <HomeHeader menus={await getSiteMenus(lang)} />
      <HomeMotionV2>
        <main className="hv">
          {/* 1. HERO */}
          <section className="hv-hero" id="top" data-hv-hero>
            <div className="hv-card hv-hero-card">
              <div className="hv-hero-top">
                <h1 className="hv-hero-title">
                  <span data-hv-words>{h.title[0]}</span> <span data-hv-words>{h.title[1]}</span>
                </h1>
                <p className="hv-hero-line">
                  <span data-hv-words>{h.heroLine[0]}</span> <span data-hv-words>{h.heroLine[1]}</span>
                </p>
              </div>

              {/* Clouds behind the plates (Work Louder pattern: big clouds bleeding off the left and right edges, sliding in from
                  the sides on load). One asset, white with alpha from luminance, reused 3 times. Decorative, lazy, low priority. */}
              <div className="hv-clouds" aria-hidden="true" data-hv-clouds>
                {[1, 2, 3].map((n) => (
                  <span key={n} className={`hv-cloud hv-cloud-${n}`} data-hv-cloud={n === 1 ? "left" : "right"}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/home/clouds/cloud.webp"
                      srcSet="/images/home/clouds/cloud-sm.webp 720w, /images/home/clouds/cloud.webp 1400w"
                      sizes="(max-width: 809px) 80vw, 50vw"
                      width={1400}
                      height={755}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      draggable={false}
                    />
                  </span>
                ))}
              </div>

              <div className="hv-hero-object">
                <HomePlates label={h.platesAlt} />
              </div>

              <div className="hv-hero-bottom">
                <div className="hv-pill" data-hv-pill>
                  <span className="hv-pill-name">{h.heroPill}</span>
                  <Link href={localize("/projects", lang)} className="hv-cta">
                    {h.heroCta}
                    <ArrowUpRight className="hv-arrow" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 2. MARQUEE */}
          <Marquee text={h.marquee} />

          {/* 3. COSA FACCIAMO */}
          <section className="hv-block hv-services" id="services">
            <div className="hv-card hv-services-card">
              <div className="hv-services-head">
                <p className="hv-kicker">{h.servicesKicker}</p>
                <h2 className="hv-h2" data-hv-title>
                  {h.servicesTitle[0]}
                </h2>
                <p className="hv-services-sub" data-hv-rise>
                  {h.servicesIntro}
                </p>
              </div>
              <ul className="hv-services-grid" data-hv-stagger>
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={localize(`/services/${service.slug}`, lang)} className="hv-service">
                      <h3>
                        {service.title[lang]}
                        <ArrowUpRight className="hv-arrow" />
                      </h3>
                      <p>{service.text[lang]}</p>
                      <span className="hv-service-more">
                        {h.servicesMore}
                        <ArrowUpRight className="hv-arrow" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {/* SEO line that used to sit in the hero: same words, now under the services. */}
              <p className="hv-services-note">{h.lead}</p>
            </div>
          </section>

          {/* 3b + 4. STUDIO FILM and ECOSISTEMA as two half-width cards side by side (stacked under 1024px). */}
          <div className="hv-pair">
            {/* 4. STUDIO FILM: player grande + fila video del canale (feed YouTube, fallback in lib/ctrl-videos.ts) */}
            {/* No visible title: the player and its poster speak for themselves; the name stays for screen readers. */}
            <section className="hv-block hv-film" aria-label={h.filmTitle}>
              <div className="hv-card hv-film-card">
                <p className="hv-kicker hv-film-kicker">CTRL® / {h.filmKicker}</p>
                <div className="hv-film-frame" data-hv-rise>
                  <HomeFilm lang={lang} videos={videos} />
                </div>
              </div>
            </section>

            {/* 3b. ECOSISTEMA CTRL: software di CTRL (dati in lib/ecosystem.ts) */}
            <HomeEcosystem
              lang={lang}
              copy={{
                kicker: h.ecoKicker,
                title: h.ecoTitle,
                lead: h.ecoLead,
                subs: { quotes: h.ecoQuotes, agenda: h.ecoAgenda },
                open: h.ecoOpen,
                soon: { title: h.ecoSoonTitle, sub: h.ecoSoonSub },
              }}
            />
          </div>

          {/* 7. PERCHE CTRL */}
          <section className="hv-block hv-why" aria-labelledby="hv-why-title">
            <div className="hv-card hv-why-card">
              <div className="hv-why-bg" aria-hidden="true">
                <Image src="/images/home/perche.jpg" alt="" fill sizes="100vw" quality={70} />
              </div>
              <div className="hv-why-left">
                <p className="hv-kicker">{h.whyKicker}</p>
                <h2 className="hv-why-words" id="hv-why-title" data-hv-title>
                  {h.whyWords.join(" ")}
                </h2>
              </div>
              <div className="hv-why-right">
                <p className="hv-why-lead" data-hv-rise>
                  {h.whyLead}
                </p>
                <dl className="hv-stats" data-hv-stagger>
                  {h.stats.map((s) => (
                    <div className="hv-stat" key={s.value}>
                      <dt>{s.value}</dt>
                      <dd>
                        <span>{s.label[0]}</span>
                        <span>{s.label[1]}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* 5. RECENSIONI: bento a pagine (dati in lib/testimonials.ts) */}
          {showTestimonials() ? <HomeTestimonials /> : null}

          {reviewStrip ? (
            <section className="hv-block hv-reviews-wrap">
              <div className="hv-card hv-reviews-card">
                <HeroReviews data={reviewStrip} />
              </div>
            </section>
          ) : null}

          {/* 8. PARLIAMONE */}
          <Marquee text={h.talkMarquee} />
          <section className="hv-block hv-talk" aria-labelledby="hv-talk-title">
            <div className="hv-card hv-talk-card">
              <p className="hv-kicker">{b.tag}</p>
              <h2 className="hv-talk-title" id="hv-talk-title" data-hv-title>
                {b.title}
              </h2>
              <p className="hv-talk-lead">
                {b.lead[0]} {b.lead[1]}
              </p>
              <div className="hv-talk-actions">
                <Link href={localize("/bookings", lang)} className="hv-cta hv-cta-lg">
                  {b.bookCta}
                  <ArrowUpRight className="hv-arrow" />
                </Link>
                <Link href={localize("/contact", lang)} className="hv-ghost">
                  {b.fallback}
                </Link>
              </div>
            </div>
          </section>
        </main>
      </HomeMotionV2>
      <SiteFooter />
    </>
  );
}
