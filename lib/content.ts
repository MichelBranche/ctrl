import type { L, Locale } from "@/lib/i18n";

/** Fill missing German content from English until a specific German translation exists. */
function withGermanContentFallback<T>(value: T): T {
  const cache = new WeakMap<object, object>();
  const wrap = (input: unknown): unknown => {
    if (!input || typeof input !== "object") return input;
    const object = input as object;
    const known = cache.get(object);
    if (known) return known;
    const proxy = new Proxy(object, {
      get(target, property, receiver) {
        const current = Reflect.get(target, property, receiver);
        if ((property === "de" || property === "fr") && current === undefined) return wrap(Reflect.get(target, "en", receiver));
        return wrap(current);
      },
    });
    cache.set(object, proxy);
    return proxy;
  };
  return wrap(value) as T;
}

/** Public sales mailbox on ctrlagency.dev. */
export const SALES_EMAIL = "vendite@ctrlagency.dev";
/** Public administration, privacy and company-data mailbox on ctrlagency.dev. */
export const ADMIN_EMAIL = "amministrazione@ctrlagency.dev";
/** Generic public contact (sales). Use ADMIN_EMAIL for privacy, billing and company data. */
export const CONTACT_EMAIL = SALES_EMAIL;
export const MAILBOX_LABEL = {
  it: { sales: "Vendite", admin: "Amministrazione" },
  en: { sales: "Sales", admin: "Administration" },
  de: { sales: "Vertrieb", admin: "Verwaltung" },
  fr: { sales: "Commercial", admin: "Administration" },
} as const;
/** Michel's phone, international format. Single source for the WhatsApp link. */
export const CONTACT_PHONE = "+393881660117";
/** WhatsApp chat link for CONTACT_PHONE, with an optional prefilled message. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const studio = {
  email: CONTACT_EMAIL,
};

/**
 * Public booking links for /bookings (English: /en/bookings).
 *
 * BOOKING_URL is the short link. The page uses it for "open in a new tab".
 * It redirects to the appointment schedule in BOOKING_EMBED_URL.
 *
 * BOOKING_EMBED_URL is the iframe. Paste the full
 * https://calendar.google.com/calendar/appointments/schedules/... URL
 * (follow the short link's redirect). The page adds ?gv=true when it is missing.
 * Leave BOOKING_EMBED_URL empty to show the "presto disponibile" state
 * instead of an iframe.
 */
export const BOOKING_URL = "https://calendar.app.google/QgxthZAYRDa2y556A";
export const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1aWWo5zc0795b8u0vgeSwtCUtVhlKeTrvg2a9Swra1pmBE8qrW1HUBsrBHzwkV8-yaJmiTfVc2";

const BOOKING_EMBED_HOST = "calendar.google.com";
const BOOKING_OPEN_HOSTS = new Set(["calendar.app.google", "calendar.google.com"]);

/** Iframe src for the appointment schedule, or null while BOOKING_EMBED_URL is empty or not a Calendar https URL. */
export function bookingEmbedUrl(raw = BOOKING_EMBED_URL): string | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== BOOKING_EMBED_HOST) return null;
    if (!url.pathname.includes("/appointments/schedules/")) return null;
    if (!url.searchParams.has("gv")) url.searchParams.set("gv", "true");
    return url.toString();
  } catch {
    return null;
  }
}

/** Short booking link for a new tab, or null while BOOKING_URL is empty or not an https Calendar host. */
export function bookingOpenUrl(raw = BOOKING_URL): string | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !BOOKING_OPEN_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Studio address. Nominatim has no civic number for this street, so the point is the
 * Esri World Geocoder PointAddress for Corso Saint-Martin-de-Corléans 179, 11100 Aosta
 * (45.733991379726, 7.297648176224). The Google listing feature id is a different pin,
 * in the historic center, and stays only on the "open in Google Maps" link.
 */
const STUDIO_ADDRESS = "Via St. Martin de Corléans 179, 11100 Aosta";
const STUDIO_LATITUDE = 45.733991379726;
const STUDIO_LONGITUDE = 7.297648176224;
const STUDIO_FEATURE_ID = "0x478921b7884a51df:0x8402eb2a8a05baa2";
/** Camera of the Google Business listing. Not the street address. */
const LISTING_LATITUDE = 45.7374637;
const LISTING_LONGITUDE = 7.3197432;

export const STUDIO_PLACE = {
  address: {
    it: STUDIO_ADDRESS,
    en: STUDIO_ADDRESS,
    de: STUDIO_ADDRESS,
    fr: STUDIO_ADDRESS,
  },
  latitude: STUDIO_LATITUDE,
  longitude: STUDIO_LONGITUDE,
  /** Feature id from the Google Business listing. */
  featureId: STUDIO_FEATURE_ID,
  mapsUrl: `https://www.google.com/maps/place/CTRL+Agency/@${LISTING_LATITUDE},${LISTING_LONGITUDE},17z/data=!4m2!3m1!1s${STUDIO_FEATURE_ID}`,
  reviewUrl: "https://g.page/r/CaK6BYoq6wKEEBM/review",
} as const;

/** Embedded Google map centred on the street address, not the listing pin. */
export function studioMapEmbedUrl(lang: Locale): string {
  const url = new URL("https://www.google.com/maps");
  url.searchParams.set("q", `${STUDIO_PLACE.latitude},${STUDIO_PLACE.longitude} (${STUDIO_PLACE.address.it})`);
  url.searchParams.set("z", "17");
  url.searchParams.set("hl", lang === "de" ? "de" : lang === "fr" ? "fr" : lang === "en" ? "en" : "it");
  url.searchParams.set("output", "embed");
  return url.toString();
}

/* ------------------------------------------------------------------ */
/* Projects: categories (the /projects index) and the works inside them. */
/* ------------------------------------------------------------------ */

export type ProjectCategory = {
  /** URL segment: /projects/[slug] (same in IT and EN). */
  slug: string;
  /** Short label for tags and filters. */
  label: L;
  /** Card title, one entry per line. */
  title: L<string[]>;
  /** Card line under the title. */
  text: L;
  /** Longer intro shown on the category page. */
  intro: L;
  image: string;
  /** Where the category links (unlocalized) when it is not /projects/[slug]; the old path redirects there. */
  href?: string;
};

export const projectCategories: ProjectCategory[] = withGermanContentFallback([
  {
    slug: "websites",
    label: { it: "Siti web", en: "Websites" },
    title: { it: ["Siti web", "per aziende"], en: ["Websites", "for businesses"] },
    text: { it: "Esperienze digitali su misura per il tuo business.", en: "Custom digital experiences for your business." },
    intro: {
      it: "Siti istituzionali, vetrine e piattaforme editoriali progettati e sviluppati su misura ad Aosta, veloci e facili da gestire.",
      en: "Corporate sites, showcases and editorial platforms, designed and built to measure in Aosta, fast and easy to manage.",
    },
    image: "/images/projects/websites.webp",
  },
  {
    slug: "webapps",
    label: { it: "Webapp", en: "Web apps" },
    title: { it: ["Webapp", "scalabili"], en: ["Scalable", "web apps"] },
    text: { it: "Prodotti digitali performanti, pronti a crescere.", en: "High-performing digital products, ready to grow." },
    intro: {
      it: "Applicazioni web con aree riservate, dashboard e flussi complessi, costruite per crescere insieme al prodotto.",
      en: "Web applications with private areas, dashboards and complex flows, built to grow with the product.",
    },
    image: "/images/projects/webapps.webp",
    href: "/services/webapp",
  },
  {
    slug: "software",
    label: { it: "Software", en: "Software" },
    title: { it: ["Software", "su misura"], en: ["Custom", "software"] },
    text: { it: "Soluzioni software pensate per i tuoi processi.", en: "Software solutions designed around your processes." },
    intro: {
      it: "Strumenti interni, automazioni e integrazioni pensati attorno al modo in cui lavora il tuo team, dallo studio di Aosta.",
      en: "Internal tools, automations and integrations designed around the way your team works, from the Aosta studio.",
    },
    image: "/images/projects/software.webp",
  },
  {
    slug: "brand-identity",
    label: { it: "Brand & identità", en: "Brand & identity" },
    title: { it: ["Brand", "che durano"], en: ["Brands", "that last"] },
    text: { it: "Identità visiva e strategia per distinguerti.", en: "Visual identity and strategy to stand out." },
    intro: {
      it: "Logo, sistema visivo e linee guida per un'identità coerente, progettati ad Aosta per attività e hotel.",
      en: "Logo, visual system and guidelines for an identity that holds together, designed in Aosta for businesses and hotels.",
    },
    image: "/images/projects/brand-identity.webp",
  },
  {
    // Replaced the "Mockup realistici" placeholder; the category lives on its service page.
    slug: "web-security",
    label: { it: "Sicurezza web", en: "Web security" },
    title: { it: ["Sicurezza", "e SSL gestiti"], en: ["Managed", "security & SSL"] },
    text: { it: "Certificati, cloud edge e protezione, seguiti da noi.", en: "Certificates, cloud edge and protection, handled by us." },
    intro: {
      it: "Certificati SSL/TLS, hosting cloud edge, security headers ed email autenticate, gestiti con un piano annuale.",
      en: "SSL/TLS certificates, cloud edge hosting, security headers and authenticated email, managed on a yearly plan.",
    },
    image: "/images/services/web-security.webp",
    href: "/services/web-security",
  },
  {
    slug: "promo-videos",
    label: { it: "Video promozionali", en: "Promo videos" },
    title: { it: ["Video", "che coinvolgono"], en: ["Videos", "that engage"] },
    text: { it: "Motion design e video per raccontare il tuo brand.", en: "Motion design and video to tell your brand's story." },
    intro: {
      it: "Motion design, spot e contenuti brevi per social e lanci, realizzati dallo studio CTRL® ad Aosta.",
      en: "Motion design, spots and short-form content for social and launches, made by the CTRL® studio in Aosta.",
    },
    image: "/images/projects/promo-videos.webp",
  },
]);

export type Project = {
  slug: string;
  /** ProjectCategory.slug this work belongs to. */
  category: string;
  title: L;
  client: string;
  /** Image path in /public (e.g. /images/projects/works/name.webp), or null for a typographic tile. */
  image: string | null;
  /** Live site or case URL, opened in a new tab. Optional. */
  url?: string;
  localizedUrl?: Partial<Record<Locale, string>>;
  year?: string;
  /** Sub-group inside the category (WebsiteGroup.slug on /projects/websites). */
  group?: string;
  description?: L;
  /** Short localized context line (city, sector). */
  place?: L;
  tech?: string[];
  /** Real screenshots of the live site (public/ paths), shown on the detail page. */
  gallery?: { src: string; kind: "cover" | "desktop" | "mobile" }[];
  /** Who built it: drives the per-card credit ("Realizzato da {name}"). */
  author?: ProjectAuthor;
  /** Internal case study. Listed even when there is no public live URL yet. */
  caseStudy?: boolean;
  /** Shown in the Projects navbar when true. Residence Le Vele stays off that list. */
  featured?: boolean;
  /** Lower numbers appear first among featured navbar projects. */
  featuredOrder?: number;
  /** Optional ISO date (YYYY-MM or YYYY-MM-DD) used with `year` to rank recent work. */
  date?: string;
};

/**
 * Verified first month of the Residence Le Vele website, built by CTRL.
 * `place` stays empty: the public copy does not name a town.
 */
export const LE_VELE = {
  slug: "residence-le-vele",
  path: "/projects/websites/residence-le-vele",
  client: "Residence Le Vele",
  bookings: 14,
  revenueEur: 11947,
  adsEur: 0,
  url: "https://www.residencelevelestintino.it",
  place: "",
  image: "/images/projects/works/residence-le-vele.webp",
} as const;

/** Swap these files in place when a new cut arrives. Paths stay stable. */
export const LE_VELE_MEDIA = {
  desktop: {
    webm: "/videos/projects/residence-le-vele/desktop.webm",
    mp4: "/videos/projects/residence-le-vele/desktop.mp4",
    poster: "/images/projects/works/residence-le-vele.webp",
    posterJpg: "/images/projects/works/residence-le-vele.jpg",
  },
  mobile: {
    webm: "/videos/projects/residence-le-vele/mobile.webm",
    mp4: "/videos/projects/residence-le-vele/mobile.mp4",
    poster: "/images/projects/works/residence-le-vele-mobile.webp",
    posterJpg: "/images/projects/works/residence-le-vele-mobile.jpg",
  },
} as const;

export type ProjectAuthor = { name: string; url: string };

export const AUTHORS = {
  michel: { name: "Michel Branche", url: "https://www.michelbranche.it" },
  kallebe: { name: "Kallebe Gallo", url: "https://kallebegallo.ctrlagency.dev" },
} satisfies Record<string, ProjectAuthor>;

/**
 * Detail-page stills captured from the live demo: a laptop frame, two inner views, the portfolio cover, and a phone frame.
 */
const shots = (slug: string): Project["gallery"] => [
  { src: `/images/projects/shots/${slug}/main.webp`, kind: "desktop" },
  { src: `/images/projects/shots/${slug}/page-a.webp`, kind: "desktop" },
  { src: `/images/projects/shots/${slug}/page-b.webp`, kind: "desktop" },
  { src: `/images/projects/works/${slug}.webp`, kind: "cover" },
  { src: `/images/projects/shots/${slug}/phone.webp`, kind: "mobile" },
];

export type WebsiteGroup = { slug: string; label: L };

/** Filters on /projects/websites, in display order. */
export const websiteGroups: WebsiteGroup[] = withGermanContentFallback<WebsiteGroup[]>([
  { slug: "hospitality", label: { it: "Hospitality", en: "Hospitality" } },
  { slug: "legal", label: { it: "Studi legali & professionali", en: "Legal & professional firms", de: "Kanzleien & Beratung", fr: "Cabinets juridiques & conseil" } },
  { slug: "real-estate", label: { it: "Immobiliare", en: "Real estate", de: "Immobilien", fr: "Immobilier" } },
  { slug: "construction", label: { it: "Edilizia & costruzioni", en: "Building & construction", de: "Bauwesen", fr: "Bâtiment & construction" } },
  { slug: "food", label: { it: "Food & wine", en: "Food & wine" } },
  { slug: "culture", label: { it: "Cultura & istituzioni", en: "Culture & institutions" } },
  { slug: "brand", label: { it: "Brand & e-commerce", en: "Brand & e-commerce" } },
  { slug: "interfaces", label: { it: "Interfacce & tool", en: "Interfaces & tools" } },
]);

// TODO(Michel): add real works here; they appear on /projects/[category]
// automatically. Example:
// { slug: "acme", category: "websites", title: { it: "Sito istituzionale", en: "Corporate website" },
//   client: "Acme Srl", image: "/images/projects/works/acme.webp", url: "https://acme.it", year: "2026" },
/* Websites: real work from michelbranche.it/portfolio (copy condensed from it). */
export const projects: Project[] = withGermanContentFallback<Project[]>([
  {
    slug: LE_VELE.slug,
    category: "websites",
    group: "hospitality",
    caseStudy: true,
    title: { it: "Residence Le Vele", en: "Residence Le Vele" },
    client: LE_VELE.client,
    place: { it: "Caso studio", en: "Case study" },
    image: LE_VELE.image,
    url: LE_VELE.url,
    description: {
      it: "Sito per una struttura ricettiva. Nel primo mese online: 14 prenotazioni e 11.947 euro, con 0 euro di advertising.",
      en: "Website for a hospitality business. In the first month online: 14 bookings and €11,947, with €0 spent on advertising.",
    },
  },
  {
    slug: "valli-associati",
    category: "websites",
    gallery: shots("valli-associati"),
    group: "legal",
    title: { it: "Valli & Associati", en: "Valli & Associati" },
    client: "Milano",
    place: { it: "Milano", en: "Milan", de: "Mailand", fr: "Milan" },
    image: "/images/projects/works/valli-associati.webp",
    url: "https://demo-valli-associati.vercel.app/", year: "2026",
    date: "2026-11",
    featured: true,
    featuredOrder: 2,
    tech: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    description: {
      it: "Demo per uno studio legale indipendente a Milano: tipografia editoriale, palette travertino, manifesto che si accende allo scroll, aree di attività e richiesta di contatto riservata.",
      en: "Demo for an independent law firm in Milan: editorial typography, a travertine palette, a manifesto that lights up on scroll, practice areas and a confidential contact request.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "studio-soglia",
    category: "websites",
    group: "real-estate",
    title: { it: "Studio Soglia", en: "Studio Soglia", de: "Studio Soglia", fr: "Studio Soglia" },
    client: "Studio Soglia",
    place: { it: "Progetto demo", en: "Demo project", de: "Demo-Projekt", fr: "Projet démo" },
    image: "/images/projects/works/studio-soglia.webp",
    gallery: shots("studio-soglia"),
    url: "https://studio-soglia-mu.vercel.app/",
    localizedUrl: { en: "https://studio-soglia-mu.vercel.app/en" },
    year: "2026",
    date: "2026-12",
    featured: true,
    featuredOrder: 3,
    tech: ["Next.js", "GSAP", "Lenis"],
    description: {
      it: "Demo per un’agenzia immobiliare di pregio. Una hero cinematografica introduce una collezione di dieci residenze, con filtri, schede fotografiche, planimetrie interattive e un percorso guidato per chi compra, affitta o vende.",
      en: "A demo for a luxury real estate agency. A cinematic opening leads into a collection of ten residences with filters, photo galleries, interactive floor plans and a guided enquiry for buyers, renters and sellers.",
      de: "Demo für eine Agentur für hochwertige Immobilien. Auf den filmischen Einstieg folgt eine Auswahl von zehn Residenzen mit Filtern, Fotogalerien, interaktiven Grundrissen und einem geführten Anfrageprozess.",
      fr: "Démo pour une agence immobilière de prestige. Une ouverture cinématographique mène à dix résidences avec filtres, galeries photo, plans interactifs et un parcours guidé pour acheter, louer ou vendre.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "hmz-edile",
    category: "websites",
    gallery: shots("hmz-edile"),
    group: "construction",
    title: { it: "HMZ Edile", en: "HMZ Edile", de: "HMZ Edile", fr: "HMZ Edile" },
    client: "HMZ S.r.l.s.",
    place: { it: "Milano e provincia", en: "Milan and province", de: "Mailand und Provinz", fr: "Milan et province" },
    image: "/images/projects/works/hmz-edile.webp",
    url: "https://www.hmzedile.it/",
    year: "2027",
    date: "2027-01",
    featured: true,
    featuredOrder: 1,
    tech: ["Next.js"],
    description: {
      it: "Sito per HMZ S.r.l.s., impresa edile a Milano e provincia. La home presenta i servizi, dal cartongesso alle finiture, le fotografie dei cantieri, il metodo in tre passaggi e una richiesta di preventivo. Il sito si legge anche in inglese.",
      en: "Website for HMZ S.r.l.s., a construction company in Milan and its province. The home page presents the services, from drywall to finishes, photographs of the sites, a three-step method and a quote request. The site can also be read in English.",
      de: "Website für HMZ S.r.l.s., ein Bauunternehmen in Mailand und der Provinz. Die Startseite zeigt die Leistungen, vom Trockenbau bis zu den Oberflächen, Fotos der Baustellen, die Methode in drei Schritten und eine Angebotsanfrage. Die Website lässt sich auch auf Englisch lesen.",
      fr: "Site pour HMZ S.r.l.s., entreprise du bâtiment à Milan et dans sa province. L’accueil présente les services, du placo aux finitions, les photos des chantiers, la méthode en trois étapes et une demande de devis. Le site se lit aussi en anglais.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "villa-matilde",
    category: "websites",
    gallery: shots("villa-matilde"),
    group: "hospitality",
    title: { it: "Sina Villa Matilde", en: "Sina Villa Matilde" },
    client: "Canavese",
    place: { it: "Canavese", en: "Canavese" },
    image: "/images/projects/works/villa-matilde.webp",
    url: "https://demo-sina-villa-matilde.vercel.app/", year: "2026",
    tech: ["React", "Vite", "GSAP", "Lenis"],
    description: {
      it: "Demo immersiva per una villa del XVIII secolo diventata hotel: tipografia editoriale, scroll fluido e pagine delle sale.",
      en: "Immersive demo for an 18th-century villa turned hotel: editorial typography, smooth scroll and room pages.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "sbrano",
    category: "websites",
    gallery: shots("sbrano"),
    group: "food",
    title: { it: "Sbrano", en: "Sbrano" },
    client: "Torino",
    place: { it: "Torino", en: "Turin" },
    image: "/images/projects/works/sbrano.webp",
    url: "https://demo-sbrano.vercel.app/", year: "2026",
    featured: true,
    featuredOrder: 4,
    tech: ["Next.js", "TypeScript", "GSAP", "Lenis"],
    description: {
      it: "Brand e sito per uno smash burger di strada a Vanchiglia: burger builder interattivo, drop in edizione speciale e mappa illustrata.",
      en: "Brand and site for a street smash burger in Vanchiglia: an interactive burger builder, limited-edition drops and an illustrated map.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "orma",
    category: "websites",
    gallery: shots("orma"),
    group: "food",
    title: { it: "Orma", en: "Orma" },
    client: "Valle d'Aosta",
    place: { it: "Valle d'Aosta", en: "Aosta Valley" },
    image: "/images/projects/works/orma.webp",
    url: "https://demo-caff.vercel.app/", year: "2026",
    tech: ["React", "Vite", "GSAP", "Lenis"],
    description: {
      it: "Landing per una microtorrefazione di specialità: origini, tostatura, selezione e capsule, con layout editoriale.",
      en: "Landing page for a specialty micro-roastery: origins, roasting, selection and capsules, in an editorial layout.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "maison-altura",
    category: "websites",
    gallery: shots("maison-altura"),
    group: "food",
    title: { it: "Maison Altura", en: "Maison Altura" },
    client: "Cantina alpina",
    place: { it: "Cantina alpina", en: "Alpine winery" },
    image: "/images/projects/works/maison-altura.webp",
    url: "https://demo-vini.vercel.app/", year: "2026",
    tech: ["React", "Vite", "GSAP", "Lenis"],
    description: {
      it: "Demo di cantina di montagna: catalogo vini, storytelling di famiglia, abbinamenti e visite in cantina, in 4 lingue.",
      en: "Alpine winery demo: wine catalogue, family storytelling, food pairings and cellar visits, in 4 languages.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "caffe-nazionale",
    category: "websites",
    gallery: shots("caffe-nazionale"),
    group: "food",
    title: { it: "Caffè Nazionale", en: "Caffè Nazionale" },
    client: "Paolo Griffa",
    place: { it: "Paolo Griffa", en: "Paolo Griffa" },
    image: "/images/projects/works/caffe-nazionale.webp",
    url: "https://demo-paologriffa.vercel.app/", year: "2026",
    tech: ["React Router", "GSAP", "Framer Motion"],
    description: {
      it: "Sito editoriale multi-pagina per il Caffè Nazionale di Paolo Griffa, con routing SPA e smooth scroll.",
      en: "Multi-page editorial showcase for Paolo Griffa's Caffè Nazionale, with SPA routing and smooth scroll.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "il-gusto",
    category: "websites",
    gallery: shots("il-gusto"),
    group: "food",
    title: { it: "Il Gusto", en: "Il Gusto" },
    client: "Pizzeria al taglio",
    place: { it: "Pizzeria al taglio", en: "Pizza by the slice" },
    image: "/images/projects/works/il-gusto.webp",
    url: "https://demo-il-gusto.vercel.app/",
    tech: ["HTML", "CSS", "JavaScript"],
    description: {
      it: "Sito statico per una pizzeria al taglio: layout diner-style, mobile-first, CTA verso Deliveroo e WhatsApp.",
      en: "Static site for a pizza-by-the-slice shop: diner-style layout, mobile-first, Deliveroo and WhatsApp calls to action.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "chaumont",
    category: "websites",
    gallery: shots("chaumont"),
    group: "culture",
    title: { it: "Château de Chaumont", en: "Château de Chaumont" },
    client: "Fan concept",
    place: { it: "Fan concept", en: "Fan concept" },
    image: "/images/projects/works/chaumont.webp",
    url: "https://chateau-chaumont-concept.vercel.app/", year: "2026",
    tech: ["Next.js", "TypeScript", "GSAP", "Lenis"],
    description: {
      it: "Concept non ufficiale per il canale Escape to Rural France: intro cinematografica, 5 lingue, la casa piano per piano e shop su Shopify.",
      en: "Unofficial fan concept for Escape to Rural France: a cinematic intro, 5 languages, a floor-by-floor tour and a Shopify shop.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "museo-egizio",
    category: "websites",
    gallery: shots("museo-egizio"),
    group: "culture",
    title: { it: "Museo Egizio", en: "Museo Egizio" },
    client: "Torino",
    place: { it: "Torino", en: "Turin" },
    image: "/images/projects/works/museo-egizio.webp",
    url: "https://museoegiziotorino.vercel.app/",
    tech: ["React", "Vite", "GSAP", "Lenis"],
    description: {
      it: "Demo front-end immersiva con pagine istituzionali, biglietteria, shop in anteprima e animazioni avanzate.",
      en: "Immersive front-end demo with institutional pages, ticketing, a shop preview and advanced motion.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "webtec-1",
    category: "websites",
    gallery: shots("webtec-1"),
    group: "culture",
    title: { it: "Webtec Agency, concept 1", en: "Webtec Agency, concept 1" },
    client: "Stoccolma",
    place: { it: "Stoccolma", en: "Stockholm" },
    image: "/images/projects/works/webtec-1.webp",
    url: "https://webtec-concept.vercel.app/", year: "2026",
    tech: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    description: {
      it: "Homepage per un'agenzia web di Stoccolma: hero con gradiente, servizi CRO, SEO e ads, casi studio e prenotazione call.",
      en: "Homepage for a Stockholm web agency: gradient hero, CRO, SEO and ads services, case studies and call booking.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "webtec-2",
    category: "websites",
    gallery: shots("webtec-2"),
    group: "culture",
    title: { it: "Webtec Agency, concept 2", en: "Webtec Agency, concept 2" },
    client: "Stoccolma",
    place: { it: "Stoccolma", en: "Stockholm" },
    image: "/images/projects/works/webtec-2.webp",
    url: "https://webtec-concept-2.vercel.app/", year: "2026",
    tech: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    description: {
      it: "Seconda direzione per la stessa homepage: layout editoriale scuro, griglia tipografica e accenti lime.",
      en: "A second direction for the same homepage: dark editorial layout, typographic grid and lime accents.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "streetwear",
    category: "websites",
    gallery: shots("streetwear"),
    group: "brand",
    title: { it: "Streetwear", en: "Streetwear" },
    client: "E-commerce",
    place: { it: "E-commerce", en: "E-commerce" },
    image: "/images/projects/works/streetwear.webp",
    url: "https://sys-0ff.vercel.app/",
    tech: ["React", "Router", "GSAP", "Lenis"],
    description: {
      it: "E-commerce sperimentale in stile brutalist con transizioni custom, carrello e checkout dimostrativo.",
      en: "Experimental brutalist e-commerce with custom transitions, a cart and a demo checkout.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "rubina",
    category: "websites",
    gallery: shots("rubina"),
    group: "brand",
    title: { it: "Rubina Stradella", en: "Rubina Stradella" },
    client: "Fotografia",
    place: { it: "Fotografia", en: "Photography" },
    image: "/images/projects/works/rubina.webp",
    url: "https://rubinastradella.vercel.app/",
    tech: ["JavaScript", "GSAP", "CSS"],
    description: {
      it: "Portfolio fotografico editoriale con layout dinamici e approccio performance-first, senza framework.",
      en: "Editorial photography portfolio with dynamic layouts and a performance-first, framework-free approach.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "self-order-kiosk",
    category: "websites",
    gallery: shots("self-order-kiosk"),
    group: "interfaces",
    title: { it: "Kiosk self-order", en: "Kiosk self-order" },
    client: "Food tech",
    place: { it: "Food tech", en: "Food tech" },
    image: "/images/projects/works/self-order-kiosk.webp",
    url: "https://demo-kiosk-two.vercel.app/", year: "2026",
    tech: ["React 19", "Framer Motion", "Lenis"],
    description: {
      it: "Mockup touch-first di kiosk: attract loop, menu bento, composizione del menu, carrello e checkout simulato, in 5 lingue.",
      en: "Touch-first kiosk mockup: attract loop, bento menu, meal builder, cart and simulated checkout, in 5 languages.",
    },
    author: AUTHORS.michel,
  },
  {
    slug: "spotify-clone",
    category: "websites",
    gallery: shots("spotify-clone"),
    group: "interfaces",
    title: { it: "Spotify UI clone", en: "Spotify UI clone" },
    client: "Interfaccia",
    place: { it: "Interfaccia", en: "Interface" },
    image: "/images/projects/works/spotify-clone.webp",
    url: "https://spotify-clone-mbdev-umber.vercel.app/",
    tech: ["HTML", "CSS", "JavaScript"],
    description: {
      it: "Clone dell'interfaccia di Spotify con stack web classico, focalizzato su struttura front-end e resa visiva.",
      en: "Spotify-style interface built with a classic web stack, focused on front-end structure and visual polish.",
    },
    author: AUTHORS.michel,
  },
]);

/** Unlocalized link for a category: its own page, or `href` when it lives elsewhere (Webapp, /services/webapp). */
export function categoryPath(category: ProjectCategory) {
  return category.href ?? `/projects/${category.slug}`;
}

export function getProjectCategory(slug: string) {
  return projectCategories.find((category) => category.slug === slug);
}

/** Websites in display order (filter groups first, then list order): drives the list numbering and prev/next. */
export function websitesInOrder() {
  return websiteGroups.flatMap((g) => projects.filter((p) => p.category === "websites" && p.group === g.slug && p.image && (Boolean(p.url) || p.caseStudy)));
}

export function projectsIn(category: string) {
  return projects.filter((project) => project.category === category);
}

/** Unlocalized detail path for a catalogued project. */
export function projectPath(project: Pick<Project, "slug" | "category">) {
  return `/projects/${project.category}/${project.slug}`;
}

/** Agenda Easy lives on its own project page and is not in the `projects` array. */
export const AGENDA_EASY_WORK = {
  slug: "agenda-easy",
  category: "webapps",
  title: { it: "Agenda Easy", en: "Agenda Easy", de: "Agenda Easy", fr: "Agenda Easy" },
  image: "/images/projects/agenda-easy/hero.webp",
  year: "2026",
  date: "2026-12-20",
  featured: true,
  featuredOrder: 5,
  href: "/projects/webapps/agenda-easy",
} as const;

export type FolderWork = {
  slug: string;
  title: L;
  image: string | null;
  href: string;
  year?: string;
  date?: string;
  featured?: boolean;
  featuredOrder?: number;
  category: string;
};

/** Works shown inside a category folder, each with an internal detail URL. */
export function folderWorks(category: string): FolderWork[] {
  if (category === "webapps") {
    return [{
      slug: AGENDA_EASY_WORK.slug,
      title: AGENDA_EASY_WORK.title,
      image: AGENDA_EASY_WORK.image,
      href: AGENDA_EASY_WORK.href,
      year: AGENDA_EASY_WORK.year,
      date: AGENDA_EASY_WORK.date,
      featured: AGENDA_EASY_WORK.featured,
      featuredOrder: AGENDA_EASY_WORK.featuredOrder,
      category: AGENDA_EASY_WORK.category,
    }];
  }
  const list = category === "websites" ? websitesInOrder() : projectsIn(category);
  return list.map((project) => ({
    slug: project.slug,
    title: project.title,
    image: project.image,
    href: projectPath(project),
    year: project.year,
    date: project.date,
    featured: project.featured,
    featuredOrder: project.featuredOrder,
    category: project.category,
  }));
}

/** Stamp used to rank recent work: explicit date, otherwise the year. */
export function workRecency(work: { date?: string; year?: string }) {
  if (work.date) return work.date;
  if (work.year && /^\d{4}$/.test(work.year)) return `${work.year}-01`;
  return "0000-00";
}

export const NAV_WORK_LIMIT = 5;
export const NAV_RECENT_COUNT = 2;
const NAVBAR_EXCLUDED = new Set(["residence-le-vele"]);

export type FeaturedOverride = { slug: string; featured: boolean; featuredOrder: number | null };

/** Catalogue that can appear in the Projects navbar or the featured admin list. */
export function navCatalog(): FolderWork[] {
  return [
    ...folderWorks("websites"),
    ...folderWorks("webapps"),
    ...projectCategories
      .filter((category) => category.slug !== "websites" && category.slug !== "webapps")
      .flatMap((category) => folderWorks(category.slug)),
  ];
}

function applyFeatured(work: FolderWork, overrides: FeaturedOverride[] | undefined): FolderWork {
  const row = overrides?.find((item) => item.slug === work.slug);
  if (!row) return work;
  return { ...work, featured: row.featured, featuredOrder: row.featuredOrder ?? work.featuredOrder };
}

/**
 * Navbar Projects: the two most recent works, then featured works, without duplicates.
 * Residence Le Vele stays out of this list. Caps at five entries before "All projects".
 */
export function pickNavWorks(overrides?: FeaturedOverride[]): FolderWork[] {
  const catalog = navCatalog()
    .filter((work) => !NAVBAR_EXCLUDED.has(work.slug))
    .map((work) => applyFeatured(work, overrides));
  const recent = [...catalog].sort((a, b) => workRecency(b).localeCompare(workRecency(a)) || a.slug.localeCompare(b.slug)).slice(0, NAV_RECENT_COUNT);
  const featured = catalog
    .filter((work) => work.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99) || workRecency(b).localeCompare(workRecency(a)));
  const picked: FolderWork[] = [];
  const seen = new Set<string>();
  for (const work of [...recent, ...featured]) {
    if (seen.has(work.slug)) continue;
    seen.add(work.slug);
    picked.push(work);
    if (picked.length >= NAV_WORK_LIMIT) break;
  }
  if (picked.length < 4) {
    for (const work of [...catalog].sort((a, b) => workRecency(b).localeCompare(workRecency(a)))) {
      if (seen.has(work.slug)) continue;
      seen.add(work.slug);
      picked.push(work);
      if (picked.length >= 4) break;
    }
  }
  return picked;
}

export type HomeFeatured = {
  index: string;
  title: L;
  category: L;
  description: L;
  /** Image path, or null for the dark gradient placeholder. */
  image: string | null;
  tint: string;
  href: string;
};

// "Progetti recenti" on the home: real website projects, linked to their detail pages.
const HOME_SLUGS = ["sbrano", "maison-altura", "orma", "valli-associati"];
/** Brand gradients (sampled from each project's site) shown through the giant word on hover. */
const HOME_TINTS: Record<string, string> = {
  sbrano: "linear-gradient(115deg, #ddec87 0%, #89a60b 45%, #3f5004 100%)",
  "maison-altura": "linear-gradient(115deg, #ded6c2 0%, #8c2a35 50%, #37291e 100%)",
  orma: "linear-gradient(115deg, #f3efea 0%, #a87a4f 45%, #6a4423 100%)",
  "valli-associati": "linear-gradient(115deg, #efe6d6 0%, #b08d63 45%, #2a231c 100%)",
};
export const homeFeatured: HomeFeatured[] = withGermanContentFallback(HOME_SLUGS.map((slug, i) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`homeFeatured: unknown project ${slug}`);
  const group = websiteGroups.find((g) => g.slug === p.group);
  return {
    index: String(i + 1).padStart(2, "0"),
    title: p.title,
    category: group?.label ?? { it: "Siti web", en: "Websites" },
    description: p.description ?? { it: "", en: "" },
    image: p.image ?? null,
    tint: HOME_TINTS[slug],
    href: `/projects/websites/${slug}`,
  };
}));

export type Service = {
  slug: string;
  index: string;
  title: L;
  text: L;
  summary: L;
  points: L<string[]>;
  icon: "document" | "code" | "monitor" | "arrow" | "spark";
  /** Dedicated sub-service page listed under this category on /services. */
  sub?: { href: string; label: L; note: L };
};

export const services: Service[] = withGermanContentFallback([
  {
    slug: "brand-identity",
    index: "01",
    title: { it: "Brand e identità", en: "Brand & Identity" },
    text: {
      it: "Strategia, design e linguaggio visivo per dare forma alla tua identità.",
      en: "Strategy, design and visual language to shape your identity.",
    },
    summary: {
      it: "Un sistema visivo che tiene insieme nome, segno, colore e tono. Lo costruiamo per durare oltre il sito: linee guida chiare, applicabili su prodotto, contenuti e comunicazione.",
      en: "A visual system that holds name, mark, colour and tone together. Built to last beyond the website: clear guidelines that work across product, content and communication.",
    },
    points: {
      it: ["Strategia di marca", "Identità visiva", "Linguaggio e tono", "Linee guida"],
      en: ["Brand strategy", "Visual identity", "Language and tone", "Guidelines"],
    },
    icon: "document",
  },
  {
    slug: "product-development",
    index: "02",
    title: { it: "Sviluppo prodotto", en: "Product Development" },
    text: {
      it: "Web e mobile app, performance, scalabilità e soluzioni su misura.",
      en: "Web and mobile apps, performance, scalability and custom solutions.",
    },
    summary: {
      it: "Progettiamo e costruiamo prodotti digitali su misura. Interfaccia, codice e performance restano nello stesso percorso, dal primo schermo al rilascio.",
      en: "We design and build custom digital products. Interface, code and performance stay on the same path, from the first screen to release.",
    },
    points: {
      it: ["Web e mobile app", "Architettura", "Design di prodotto", "Performance"],
      en: ["Web and mobile apps", "Architecture", "Product design", "Performance"],
    },
    icon: "code",
  },
  {
    slug: "visual-communication",
    index: "03",
    title: { it: "Comunicazione visiva", en: "Visual Communication" },
    text: {
      it: "Siti, contenuti, motion e direzione creativa per raccontare il tuo brand.",
      en: "Websites, content, motion and creative direction to tell your brand's story.",
    },
    summary: {
      it: "Direzione visiva per raccontare il brand fuori e dentro il prodotto. Siti, motion e contenuti con la stessa gerarchia e lo stesso carattere.",
      en: "Visual direction to tell the brand's story inside and outside the product. Websites, motion and content with the same hierarchy and character.",
    },
    points: {
      it: ["Siti", "Motion", "Direzione creativa", "Contenuti"],
      en: ["Websites", "Motion", "Creative direction", "Content"],
    },
    icon: "monitor",
  },
  {
    slug: "growth-support",
    index: "04",
    title: { it: "Crescita e supporto", en: "Growth & Support" },
    text: {
      it: "Ottimizzazione, manutenzione e affiancamento continuo.",
      en: "Optimisation, maintenance and ongoing support.",
    },
    summary: {
      it: "Dopo il lancio restiamo vicini. Misuriamo, sistemiamo e facciamo evolvere quello che abbiamo costruito, senza perdere la qualità del primo rilascio.",
      en: "After launch we stay close. We measure, refine and evolve what we built, without losing the quality of the first release.",
    },
    points: {
      it: ["Ottimizzazione", "Manutenzione", "Affiancamento", "Evoluzione"],
      en: ["Optimisation", "Maintenance", "Ongoing support", "Evolution"],
    },
    icon: "arrow",
    sub: {
      href: "/services/web-security",
      label: { it: "Sicurezza web e SSL/TLS gestiti", en: "Managed web security and SSL/TLS" },
      note: { it: "Da 240 € / anno + IVA", en: "From €240 / year + VAT" },
    },
  },
  {
    slug: "software-ai",
    index: "05",
    title: { it: "Software e AI", en: "Software & AI" },
    text: {
      it: "Software su misura o in abbonamento, con intelligenza artificiale integrata.",
      en: "Custom or subscription software, with AI built in.",
    },
    summary: {
      it: "Costruiamo software su richiesta per i processi della tua attività, oppure te lo diamo pronto in abbonamento, già ospitato e aggiornato. Dentro ci mettiamo l'AI dove serve davvero: assistenti, automazioni e ricerca nei tuoi dati.",
      en: "We build custom software for your business processes, or deliver it ready-made on subscription, hosted and kept up to date. We add AI where it truly helps: assistants, automations and search across your data.",
    },
    points: {
      it: ["Software su richiesta", "Software in abbonamento (SaaS)", "Integrazioni AI e automazioni", "Hosting e aggiornamenti inclusi"],
      en: ["Custom software", "Subscription software (SaaS)", "AI integrations and automations", "Hosting and updates included"],
    },
    icon: "spark",
  },
]);

/** Optional contact links for a team card; only the ones present are rendered. */
export type TeamSocials = { linkedin?: string; email?: string; website?: string; github?: string };

export type TeamGroup = "founder" | "team";

export type TeamMember = {
  slug: string;
  name: string;
  role: L;
  bio: L;
  skills: string[];
  /**
   * Optional portrait. Put the file at /public/images/team/<slug>.jpg and set
   * photo: "/images/team/<slug>.jpg". When null, an initials block is shown.
   * Uploaded photos are served from /api/public/team-photo/<id>.
   */
  photo?: string | null;
  /** CSS object-position, e.g. "50% 30%". */
  photoFocus?: string;
  /** Used in structured data to mark the studio founders. */
  group?: TeamGroup;
  socials: TeamSocials;
};

/**
 * Person -> portrait mapping (confirmed by Michel).
 * photo-a: Kallebe. photo-b: Michel. photo-c: Jacopo.
 * Square originals, served as WebP. Faces stay inside the frame.
 */
export const TEAM_PHOTOS: Record<string, string> = {
  "michel-branche": "/team/photo-b.webp",
  "kallebe-gallo": "/team/photo-a.webp",
  "jacopo-manzalini": "/team/photo-c.webp",
  "matteo-riva": "/team/matteo-riva.webp",
  "giulia-moretti": "/team/giulia-moretti.webp",
  katia: "/team/katia.jpg",
};

/** Studio team. Add new members here; the Team page renders them in order. */
export const team: TeamMember[] = withGermanContentFallback([
  {
    slug: "michel-branche",
    name: "Michel Branche",
    role: { it: "Founder & Design Engineer", en: "Founder & Design Engineer" },
    bio: {
      it: "Frontend developer dalla Valle d'Aosta. Progetta e sviluppa siti e interfacce su misura con React, Next.js e TypeScript, curando il movimento con GSAP. Un percorso nell'ospitalità e nel lavoro creativo, da ex tatuatore, gli ha lasciato un occhio attento al dettaglio.",
      en: "Frontend developer from Valle d'Aosta. He designs and builds custom websites and interfaces with React, Next.js and TypeScript, crafting motion with GSAP. A background in hospitality and creative work, as a former tattoo artist, gave him a sharp eye for detail.",
    },
    skills: ["React", "Next.js", "TypeScript", "Tailwind", "GSAP", "UI/UX"],
    photo: TEAM_PHOTOS["michel-branche"],
    photoFocus: "50% 30%",
    group: "founder",
    socials: {
      linkedin: "https://www.linkedin.com/in/michelbranche",
      email: "michel.lavoro@gmail.com",
      website: "https://www.michelbranche.it",
      github: "https://github.com/MichelBranche",
    },
  },
  {
    slug: "kallebe-gallo",
    name: "Kallebe Gallo",
    role: { it: "Co-founder & AI Engineer", en: "Co-founder & AI Engineer" },
    bio: {
      it: "AI Full Stack Developer: unisce sviluppo web full stack e intelligenza artificiale per costruire prodotti digitali stabili e scalabili. Integra modelli LLM, pipeline RAG e automazioni, lavorando con Node.js, PostgreSQL, MongoDB e Docker. Parla italiano, inglese, francese, tedesco e portoghese.",
      en: "AI Full Stack Developer who combines full-stack web development and artificial intelligence to build stable, scalable digital products. He integrates LLMs, RAG pipelines and automations, working with Node.js, PostgreSQL, MongoDB and Docker. He speaks Italian, English, French, German and Portuguese.",
    },
    skills: ["LLM", "RAG", "Node.js", "PostgreSQL", "MongoDB", "Docker"],
    photo: TEAM_PHOTOS["kallebe-gallo"],
    photoFocus: "50% 28%",
    group: "founder",
    socials: {
      linkedin: "https://www.linkedin.com/in/kallebe-gallo-a55b01211/",
      email: "kallebesiqueira@gmail.com",
      website: "https://kallebegallo.ctrlagency.dev",
      github: "https://github.com/kallebesiqueira-dev",
    },
  },
  {
    slug: "matteo-riva",
    name: "Matteo Riva",
    role: { it: "Sales Representative", en: "Sales Representative" },
    bio: { it: "", en: "" },
    skills: [],
    photo: TEAM_PHOTOS["matteo-riva"],
    photoFocus: "50% 32%",
    group: "team",
    socials: {},
  },
  {
    slug: "giulia-moretti",
    name: "Giulia Moretti",
    role: { it: "Sales Representative", en: "Sales Representative" },
    bio: { it: "", en: "" },
    skills: [],
    photo: TEAM_PHOTOS["giulia-moretti"],
    photoFocus: "50% 30%",
    group: "team",
    socials: {},
  },
  {
    slug: "katia-micello",
    name: "Katia Micello",
    role: { it: "Junior Sales", en: "Junior Sales" },
    bio: { it: "", en: "" },
    skills: [],
    photo: TEAM_PHOTOS.katia,
    photoFocus: "50% 30%",
    group: "team",
    socials: {},
  },
  {
    slug: "jacopo-manzalini",
    name: "Jacopo Manzalini",
    role: { it: "Design, Marketing & Sales", en: "Design, Marketing & Sales" },
    // Name and role only. Bio and links stay empty until they are provided.
    bio: { it: "", en: "" },
    skills: [],
    photo: TEAM_PHOTOS["jacopo-manzalini"],
    photoFocus: "50% 30%",
    group: "team",
    socials: {},
  },
]);

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export type { Locale };
