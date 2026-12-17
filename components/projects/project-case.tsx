import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ds/arrow-up-right";
import { caseCopy, type CaseCopy } from "@/components/projects/case-copy";
import { ProjectsMotion } from "@/components/projects/projects-motion";
import { localize, type Locale } from "@/lib/i18n";
import "./project-case.css";
import "./projects.css";

export type CaseMeta = { label: string; value: ReactNode; long?: boolean };
export type CaseImage = { src: string; alt: string; caption?: string; fit?: "contain" };
export type CaseCard = { title: string; text?: string; image?: CaseImage; icon?: ReactNode };
export type CaseSlot = CaseImage | { node: ReactNode; caption?: string };

export type ProjectCaseProps = {
  lang: Locale;
  index: number;
  total: number;
  crumbs: { href: string; label: string }[];
  title: string;
  subtitle?: string;
  location?: string;
  year?: string;
  status?: string;
  heroImage?: CaseImage;
  /** Tall showcase frame for the device hero. Wide keeps a landscape still, such as a film poster. */
  heroFrame?: "tall" | "wide";
  lead?: ReactNode;
  body?: ReactNode;
  meta: CaseMeta[];
  actions?: ReactNode;
  galleryLabel?: string;
  main?: CaseSlot;
  stack?: CaseSlot[];
  mobile?: CaseSlot;
  galleryExtra?: ReactNode;
  intentionNote?: string;
  palette?: string[];
  cards?: CaseCard[];
  aside?: ReactNode;
  next?: { href: string; title: string; category: string; image?: string; index?: number; total?: number };
};

function withPeriod(title: string) {
  const trimmed = title.trim();
  return /[.!?…]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const CASE_QUALITY = 95;

function safeHex(value: string) {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : null;
}

function isImage(value: CaseSlot): value is CaseImage {
  return "src" in value && typeof value.src === "string";
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Calendar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.5h16V20H4zM4 11h16M8 4v4M16 4v4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ShotFigure({ item, className, sizes }: { item: CaseSlot; className: string; sizes: string }) {
  if (isImage(item)) {
    return (
      <figure className={`pc-shot ${className}`} data-p-card>
        <Image src={item.src} alt={item.caption ? "" : item.alt} fill sizes={sizes} quality={CASE_QUALITY} className={item.fit === "contain" ? "pc-img pc-img-contain" : "pc-img"} />
        {item.caption ? <figcaption className="pc-cap">{item.caption}</figcaption> : null}
      </figure>
    );
  }
  return (
    <figure className={`pc-shot ${className}`} data-p-card>
      {item.node}
      {item.caption ? <figcaption className="pc-cap">{item.caption}</figcaption> : null}
    </figure>
  );
}

function HeroPhoto({ image }: { image: CaseImage }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes="(max-width: 980px) 100vw, 56vw"
      quality={CASE_QUALITY}
      loading="eager"
      fetchPriority="high"
      className="pc-img"
      data-p-hero-img=""
    />
  );
}

export function CaseLive({ href, label, newTab }: { href: string; label: string; newTab: string }) {
  return (
    <a className="pc-live" href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowUpRight className="pc-arrow" />
      <span className="pc-sr">{newTab}</span>
    </a>
  );
}

export function ProjectCase(props: ProjectCaseProps) {
  const c = caseCopy(props.lang);
  const stack = props.stack ?? [];
  const hasGallery = Boolean(props.main || stack.length || props.mobile || props.galleryExtra);
  const cards = props.cards ?? [];
  const showIntention = cards.length > 0 || Boolean(props.intentionNote);
  const showWhere = Boolean(props.location || props.year);

  return (
    <>
      <main className="p-root pc" data-motion-root>
        <section className="pc-block">
          <div className="pc-card pc-hero-card" data-p-hero>
            <div className="pc-hero-top">
              <nav className="pc-crumbs" aria-label={c.breadcrumb} data-p-fade>
                <ol>
                  {props.crumbs.map((crumb) => (
                    <li key={crumb.href}>
                      <Link href={crumb.href}>{crumb.label}</Link>
                    </li>
                  ))}
                </ol>
              </nav>
              <p className="pc-index" data-p-fade aria-label={c.indexLabel(props.index, props.total)}>
                <span aria-hidden="true">{pad(props.index)} — {pad(props.total)}</span>
              </p>
            </div>
            <div className="pc-hero-copy">
              <h1 className="pc-title" data-p-split>{withPeriod(props.title)}</h1>
              {props.subtitle ? <p className="pc-subtitle" data-p-fade>{props.subtitle}</p> : null}
              {showWhere ? (
                <p className="pc-where" data-p-fade>
                  {props.location ? <span><Pin />{props.location}</span> : null}
                  {props.location && props.year ? <span className="pc-where-rule" aria-hidden="true" /> : null}
                  {props.year ? <span><Calendar />{props.year}</span> : null}
                </p>
              ) : null}
              {props.status ? (
                <p className="pc-status" data-p-fade><i aria-hidden="true" />{props.status}</p>
              ) : null}
            </div>
            {props.heroImage ? (
              <div className="pc-hero-media" data-frame={props.heroFrame ?? "wide"}>
                <HeroPhoto image={props.heroImage} />
              </div>
            ) : null}
          </div>
        </section>

        <section className="pc-block" aria-labelledby="pc-project-title">
          <div className="pc-card pc-card-light pc-pad-lg">
            <div className="pc-project-grid" data-p-fade-scroll>
              <div>
                <h2 className="pc-kicker" id="pc-project-title">{c.theProject}</h2>
                {props.lead ? <div className="pc-lead">{props.lead}</div> : null}
                {props.body ? <div className="pc-body">{props.body}</div> : null}
                {props.actions ? <div className="pc-actions">{props.actions}</div> : null}
              </div>
              {props.meta.length ? (
                <dl className="pc-meta">
                  {props.meta.map((item) => (
                    <div key={item.label} data-long={item.long ? "" : undefined}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>
        </section>

        {hasGallery ? (
          <section className="pc-block" aria-label={props.galleryLabel ?? c.gallery}>
            <div className="pc-card pc-pad">
              <div
                className="pc-gallery"
                data-main={props.main ? "" : undefined}
                data-stack={stack.length ? String(stack.length) : undefined}
                data-phone={props.mobile ? "" : undefined}
              >
                {props.main ? <ShotFigure item={props.main} className="pc-shot-main" sizes="(max-width: 980px) 100vw, 70vw" /> : null}
                {stack.map((item, n) => (
                  <ShotFigure key={isImage(item) ? item.src : `stack-${n}`} item={item} className={n === 0 ? "pc-shot-a" : "pc-shot-b"} sizes="(max-width: 980px) 100vw, 36vw" />
                ))}
                {props.mobile ? <ShotFigure item={props.mobile} className="pc-shot-phone" sizes="(max-width: 980px) 100vw, 28vw" /> : null}
              </div>
              {props.galleryExtra}
            </div>
          </section>
        ) : null}

        {showIntention ? (
          <section className="pc-block" aria-labelledby="pc-built-title">
            <div className="pc-card pc-card-light pc-pad-lg">
              <div className="pc-section-head" data-p-fade-scroll>
                <h2 className="pc-kicker" id="pc-built-title">{c.built}</h2>
                {props.intentionNote ? <p className="pc-note">{props.intentionNote}</p> : null}
              </div>
              {props.palette?.length ? (
                <ul className="pc-swatches" aria-label={c.palette}>
                  {props.palette.map((hex) => {
                    const color = safeHex(hex);
                    if (!color) return null;
                    return (
                      <li key={color}>
                        <span className="pc-swatch" style={{ background: color }} />
                        <span>{color}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              {cards.length ? (
                <ul className="pc-cards">
                  {cards.map((card) => (
                    <li key={card.title} className="pc-feature" data-p-card>
                      {card.image ? (
                        <div className="pc-feature-media">
                          <Image src={card.image.src} alt={card.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 28vw" quality={CASE_QUALITY} className={card.image.fit === "contain" ? "pc-img pc-img-contain" : "pc-img"} />
                        </div>
                      ) : null}
                      {card.icon ? <span className="pc-feature-icon" aria-hidden="true">{card.icon}</span> : null}
                      <div className="pc-feature-body">
                        <h3>{card.title}</h3>
                        {card.text ? <p>{card.text}</p> : null}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ) : null}

        {props.aside ? <div className="pc-block">{props.aside}</div> : null}

        {props.next ? (
          <section className="pc-block" aria-labelledby="pc-next-title">
            <div className="pc-card" data-p-fade-scroll>
              <Link href={props.next.href} className="pc-next-link">
                {props.next.index && props.next.total ? (
                  <p className="pc-index pc-next-index" aria-hidden="true">{pad(props.next.index)} — {pad(props.next.total)}</p>
                ) : null}
                <div>
                  <p className="pc-kicker">{c.next}</p>
                  <h2 className="pc-next-title" id="pc-next-title">{withPeriod(props.next.title)}</h2>
                  {props.next.category ? <p className="pc-next-cat">{props.next.category}</p> : null}
                  <span className="pc-explore">
                    <span className="pc-explore-circle" aria-hidden="true">
                      <ArrowUpRight className="pc-arrow" />
                    </span>
                    {c.explore}
                  </span>
                </div>
                {props.next.image ? (
                  <div className="pc-next-media">
                    <Image src={props.next.image} alt="" fill sizes="(max-width: 980px) 100vw, 50vw" quality={CASE_QUALITY} className="pc-img" />
                  </div>
                ) : null}
              </Link>
            </div>
          </section>
        ) : null}

        <Cta c={c} href={localize("/contact", props.lang)} />
        <ProjectsMotion />
      </main>
    </>
  );
}

function Cta({ c, href }: { c: CaseCopy; href: string }) {
  return (
    <section className="pc-block">
      <div className="pc-card pc-card-light pc-cta" data-p-fade-scroll>
        <div>
          <p className="pc-kicker">{c.ctaKicker}</p>
          <h2 className="pc-cta-title">{c.ctaTitle}</h2>
        </div>
        <p className="pc-cta-text">{c.ctaText}</p>
        <Link href={href} className="pc-cta-btn">
          {c.ctaButton}
          <ArrowUpRight className="pc-arrow" />
        </Link>
      </div>
    </section>
  );
}
