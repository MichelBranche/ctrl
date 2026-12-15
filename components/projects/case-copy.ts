import type { Locale } from "@/lib/i18n";

/** Structural labels for the project case layout. Italian follows the site's voice; en, de and fr match it. */
export type CaseCopy = {
  breadcrumb: string;
  projects: string;
  home: string;
  theProject: string;
  built: string;
  next: string;
  explore: string;
  client: string;
  industry: string;
  year: string;
  location: string;
  stack: string;
  author: string;
  live: string;
  newTab: string;
  gallery: string;
  shotMobile: string;
  indexLabel: (n: number, total: number) => string;
  ctaKicker: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

const copy: Record<Locale, CaseCopy> = {
  it: {
    breadcrumb: "Percorso",
    projects: "Progetti",
    home: "CTRL®",
    theProject: "Il progetto",
    built: "Progettato con intenzione",
    next: "Progetto successivo",
    explore: "Esplora il progetto",
    client: "Cliente",
    industry: "Settore",
    year: "Anno",
    location: "Luogo",
    stack: "Stack",
    author: "Realizzato da",
    live: "Visita il sito live",
    newTab: "(si apre in una nuova scheda)",
    gallery: "Immagini del progetto",
    shotMobile: "Mobile",
    indexLabel: (n, total) => `Progetto ${n} di ${total}`,
    ctaKicker: "Hai un progetto in mente?",
    ctaTitle: "Parliamone.",
    ctaText: "Raccontaci la tua idea, siamo qui per trasformarla in realtà.",
    ctaButton: "Contattaci",
  },
  en: {
    breadcrumb: "Breadcrumb",
    projects: "Projects",
    home: "CTRL®",
    theProject: "The project",
    built: "Built with intention",
    next: "Next project",
    explore: "Explore the project",
    client: "Client",
    industry: "Industry",
    year: "Year",
    location: "Location",
    stack: "Stack",
    author: "Made by",
    live: "Visit live site",
    newTab: "(opens in a new tab)",
    gallery: "Project images",
    shotMobile: "Mobile",
    indexLabel: (n, total) => `Project ${n} of ${total}`,
    ctaKicker: "Have a project in mind?",
    ctaTitle: "Let's talk.",
    ctaText: "Tell us your idea, we are here to make it real.",
    ctaButton: "Contact us",
  },
  de: {
    breadcrumb: "Navigationspfad",
    projects: "Projekte",
    home: "CTRL®",
    theProject: "Das Projekt",
    built: "Bewusst gestaltet",
    next: "Nächstes Projekt",
    explore: "Projekt ansehen",
    client: "Kunde",
    industry: "Branche",
    year: "Jahr",
    location: "Ort",
    stack: "Stack",
    author: "Umgesetzt von",
    live: "Live-Seite ansehen",
    newTab: "(öffnet in einem neuen Tab)",
    gallery: "Projektbilder",
    shotMobile: "Mobil",
    indexLabel: (n, total) => `Projekt ${n} von ${total}`,
    ctaKicker: "Ein Projekt im Kopf?",
    ctaTitle: "Sprechen wir darüber.",
    ctaText: "Erzählen Sie uns von Ihrer Idee. Wir sind da, um sie Wirklichkeit werden zu lassen.",
    ctaButton: "Kontakt",
  },
  fr: {
    breadcrumb: "Fil d’Ariane",
    projects: "Projets",
    home: "CTRL®",
    theProject: "Le projet",
    built: "Conçu avec intention",
    next: "Projet suivant",
    explore: "Explorer le projet",
    client: "Client",
    industry: "Secteur",
    year: "Année",
    location: "Lieu",
    stack: "Technologies",
    author: "Réalisé par",
    live: "Visiter le site",
    newTab: "(s’ouvre dans un nouvel onglet)",
    gallery: "Images du projet",
    shotMobile: "Mobile",
    indexLabel: (n, total) => `Projet ${n} sur ${total}`,
    ctaKicker: "Vous avez un projet en tête ?",
    ctaTitle: "Parlons-en.",
    ctaText: "Parlez-nous de votre idée, nous sommes là pour la concrétiser.",
    ctaButton: "Nous contacter",
  },
};

export function caseCopy(lang: Locale) {
  return copy[lang];
}

/** Names already used in the shot filenames. Unknown files stay without a caption. */
const SHOT_CAPTIONS: Record<string, Record<Locale, string>> = {
  "mockup-hero": { it: "Homepage", en: "Homepage", de: "Startseite", fr: "Accueil" },
  "mockup-sections": { it: "Pagine interne", en: "Inner pages", de: "Innenseiten", fr: "Pages internes" },
  catalogo: { it: "Catalogo", en: "Catalogue", de: "Katalog", fr: "Catalogue" },
  scheda: { it: "Scheda", en: "Detail", de: "Detail", fr: "Fiche" },
  builder: { it: "Burger builder", en: "Burger builder", de: "Burger-Builder", fr: "Burger builder" },
  drop: { it: "Drop", en: "Drop", de: "Drop", fr: "Drop" },
  map: { it: "Mappa", en: "Map", de: "Karte", fr: "Carte" },
  menu: { it: "Menu", en: "Menu", de: "Menü", fr: "Menu" },
};

export function shotCaption(src: string, lang: Locale) {
  const key = src.split("/").pop()?.replace(/\.(webp|jpe?g|png|avif)$/i, "") ?? "";
  return SHOT_CAPTIONS[key]?.[lang];
}

export const sbranoVideo: Record<Locale, { title: string; label: string }> = {
  it: { title: "Video showcase", label: "Video showcase del progetto Sbrano" },
  en: { title: "Showcase video", label: "Sbrano project showcase video" },
  de: { title: "Showcase-Video", label: "Showcase-Video des Projekts Sbrano" },
  fr: { title: "Vidéo de présentation", label: "Vidéo de présentation du projet Sbrano" },
};
