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
  services: string;
  industry: string;
  year: string;
  location: string;
  palette: string;
  type: string;
  ui: string;
  responsive: string;
  responsiveText: string;
  nav: string;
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
    services: "Servizi",
    industry: "Settore",
    palette: "Palette",
    type: "Tipografia",
    ui: "Componenti UI",
    responsive: "Responsive",
    responsiveText: "La stessa struttura, dal desktop al telefono.",
    nav: "Navigazione",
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
    services: "Services",
    industry: "Industry",
    palette: "Palette",
    type: "Typography",
    ui: "UI components",
    responsive: "Responsive",
    responsiveText: "The same structure, from desktop to phone.",
    nav: "Navigation",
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
    services: "Leistungen",
    industry: "Branche",
    palette: "Palette",
    type: "Typografie",
    ui: "UI-Komponenten",
    responsive: "Responsiv",
    responsiveText: "Dieselbe Struktur, vom Desktop bis zum Telefon.",
    nav: "Navigation",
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
    services: "Services",
    industry: "Secteur",
    palette: "Palette",
    type: "Typographie",
    ui: "Composants UI",
    responsive: "Responsive",
    responsiveText: "La même structure, du bureau au téléphone.",
    nav: "Navigation",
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

export const sbranoVideo: Record<Locale, { title: string; label: string }> = {
  it: { title: "Video showcase", label: "Video showcase del progetto Sbrano" },
  en: { title: "Showcase video", label: "Sbrano project showcase video" },
  de: { title: "Showcase-Video", label: "Showcase-Video des Projekts Sbrano" },
  fr: { title: "Vidéo de présentation", label: "Vidéo de présentation du projet Sbrano" },
};
