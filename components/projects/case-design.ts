import type { Locale } from "@/lib/i18n";

/** One string in every public locale. */
type L4 = Record<Locale, string>;

function t(it: string, en: string, de: string, fr: string): L4 {
  return { it, en, de, fr };
}

export type CaseDesign = {
  client: string;
  fonts: string[];
  palette: string[];
  subtitle: L4;
  headline: L4;
  support: L4;
  services: L4;
  note: L4;
  ui: L4;
  nav: string;
  location?: L4;
};

const web = t("Web design, Sviluppo", "Web design, Development", "Webdesign, Entwicklung", "Web design, Développement");
const brandWeb = t("Brand, Web design, Sviluppo", "Brand, Web design, Development", "Marke, Webdesign, Entwicklung", "Marque, Web design, Développement");
const shopWeb = t("Web design, Sviluppo, E-commerce", "Web design, Development, E-commerce", "Webdesign, Entwicklung, E-Commerce", "Web design, Développement, E-commerce");

export const caseDesign: Record<string, CaseDesign> = {
  "valli-associati": {
    client: "Valli & Associati",
    fonts: ["Cormorant Garamond", "Manrope"],
    palette: ["#f6f3ec", "#141413", "#c6a578", "#6e4a25", "#ead9b8"],
    subtitle: t("Presenza digitale / Esperienza di brand", "Digital presence / Brand experience", "Digitale Präsenz / Markenerlebnis", "Présence digitale / Expérience de marque"),
    headline: t(
      "Una nuova identità digitale per uno studio legale indipendente.",
      "A new digital identity for an independent law firm.",
      "Eine neue digitale Identität für eine unabhängige Kanzlei.",
      "Une nouvelle identité digitale pour un cabinet juridique indépendant.",
    ),
    support: t(
      "Rigore, riservatezza e autorevolezza diventano un’esperienza digitale costruita intorno alla persona.",
      "Rigour, discretion and authority become a digital experience built around the person.",
      "Strenge, Diskretion und Autorität werden zu einem digitalen Erlebnis, das um die Person gebaut ist.",
      "Rigueur, discrétion et autorité deviennent une expérience digitale construite autour de la personne.",
    ),
    services: t(
      "Web design, Sviluppo, Strategia dei contenuti",
      "Web design, Development, Content strategy",
      "Webdesign, Entwicklung, Inhaltsstrategie",
      "Web design, Développement, Stratégie de contenu",
    ),
    note: t(
      "Un’esperienza curata in ogni dettaglio, dall’identità visiva alla navigazione, per trasmettere solidità, chiarezza e fiducia.",
      "An experience cared for in every detail, from the visual identity to the navigation, to convey solidity, clarity and trust.",
      "Ein in jedem Detail gepflegtes Erlebnis, von der visuellen Identität bis zur Navigation, für Solidität, Klarheit und Vertrauen.",
      "Une expérience soignée dans chaque détail, de l’identité visuelle à la navigation, pour transmettre solidité, clarté et confiance.",
    ),
    ui: t("Pulsante «Richiesta riservata».", "“Richiesta riservata” button.", "Schaltfläche «Richiesta riservata».", "Bouton « Richiesta riservata »."),
    nav: "Studio · Competenze · Persone · Insights · Contatti",
    location: t("Milano, Italia", "Milan, Italy", "Mailand, Italien", "Milan, Italie"),
  },
  "studio-soglia": {
    client: "Studio Soglia",
    fonts: ["Cormorant Garamond", "Manrope"],
    palette: ["#f1e3cc", "#201b22", "#a77b60", "#e2c29f", "#49343b"],
    subtitle: t("Immobiliare / Sito vetrina", "Real estate / Showcase website", "Immobilien / Showcase-Website", "Immobilier / Site vitrine"),
    headline: t(
      "Una vetrina cinematografica per un’agenzia immobiliare di pregio.",
      "A cinematic showcase for a luxury real estate agency.",
      "Eine filmische Vitrine für eine Agentur für hochwertige Immobilien.",
      "Une vitrine cinématographique pour une agence immobilière de prestige.",
    ),
    support: t(
      "Dieci residenze, con filtri, schede fotografiche, planimetrie interattive e un percorso per chi compra, affitta o vende.",
      "Ten residences, with filters, photo sheets, interactive floor plans and a path for buyers, renters and sellers.",
      "Zehn Residenzen, mit Filtern, Fotoblättern, interaktiven Grundrissen und einem Weg für Kauf, Miete und Verkauf.",
      "Dix résidences, avec filtres, fiches photo, plans interactifs et un parcours pour acheter, louer ou vendre.",
    ),
    services: web,
    note: t(
      "Dal film di apertura alla scheda: filtri, fotografie e planimetrie nella stessa gabbia.",
      "From the opening film to the listing: filters, photographs and floor plans in the same frame.",
      "Vom Eröffnungsfilm zur Karte: Filter, Fotos und Grundrisse im selben Rahmen.",
      "Du film d’ouverture à la fiche : filtres, photos et plans dans la même grille.",
    ),
    ui: t("Filtri per zona, tipologia e prezzo.", "Filters for area, type and price.", "Filter für Lage, Typologie und Preis.", "Filtres par zone, typologie et prix."),
    nav: "Proprietà · Studio · Contatti",
    location: t("Progetto demo", "Demo project", "Demo-Projekt", "Projet démo"),
  },
  "salda-costruzioni": {
    client: "SALDA Costruzioni",
    fonts: ["Archivo", "Instrument Sans", "IBM Plex Mono"],
    palette: ["#ECE8E1", "#171615", "#C8431F", "#1E1D1B", "#A9A398"],
    subtitle: t("Impresa edile / Sito dimostrativo", "Construction / Demo website", "Bauunternehmen / Demo-Website", "Entreprise de bâtiment / Site de démonstration"),
    headline: t(
      "Un sito dimostrativo per un’impresa edile.",
      "A demonstration website for a construction company.",
      "Eine Demonstrationswebsite für ein Bauunternehmen.",
      "Un site de démonstration pour une entreprise de bâtiment.",
    ),
    support: t(
      "Hero cinematografica, opere con filtri, cinque servizi, quattro fasi di metodo e una richiesta guidata a scelta multipla. Il marchio è fittizio: nel sito, luoghi, cifre e qualifiche sono segnati come esempi.",
      "A cinematic hero, filterable works, five services, a four-step method and a guided multiple-choice request. The brand is fictional: places, figures and qualifications on the site are marked as examples.",
      "Filmische Hero, filterbare Werke, fünf Leistungen, eine Methode in vier Phasen und eine geführte Mehrfachauswahl. Die Marke ist fiktiv: Orte, Zahlen und Qualifikationen auf der Seite sind als Beispiele gekennzeichnet.",
      "Un hero cinématographique, des ouvrages filtrables, cinq services, une méthode en quatre phases et une demande guidée à choix multiple. La marque est fictive : lieux, chiffres et qualifications du site sont indiqués comme exemples.",
    ),
    services: web,
    note: t(
      "Titoli stretti in Archivo, testo in Instrument Sans, etichette in IBM Plex Mono e un accento minio sulle chiamate all’azione.",
      "Condensed Archivo titles, Instrument Sans for the text, IBM Plex Mono for the labels, and a minio accent on the calls to action.",
      "Enge Archivo-Titel, Instrument Sans für den Text, IBM Plex Mono für die Beschriftungen und ein Minio-Akzent auf den Handlungsaufforderungen.",
      "Titres Archivo condensés, Instrument Sans pour le texte, IBM Plex Mono pour les légendes et un accent minium sur les appels à l’action.",
    ),
    ui: t("Richiesta guidata a scelta multipla.", "Guided multiple-choice request.", "Geführte Anfrage mit Mehrfachauswahl.", "Demande guidée à choix multiple."),
    nav: "Opere · Servizi · Metodo · Preventivo · Contatti",
    location: t("Progetto demo", "Demo project", "Demo-Projekt", "Projet démo"),
  },
  "villa-matilde": {
    client: "Sina Villa Matilde",
    fonts: ["Noe Text", "Neue Haas Grotesk"],
    palette: ["#fff8ef", "#331917", "#edccbe"],
    subtitle: t("Hospitality / Esperienza immersiva", "Hospitality / Immersive experience", "Hospitality / Immersives Erlebnis", "Hôtellerie / Expérience immersive"),
    headline: t(
      "Una villa del XVIII secolo raccontata come un hotel.",
      "An 18th-century villa told as a hotel.",
      "Eine Villa aus dem 18. Jahrhundert, erzählt als Hotel.",
      "Une villa du XVIIIe siècle racontée comme un hôtel.",
    ),
    support: t(
      "Tipografia editoriale, scroll fluido e pagine delle sale.",
      "Editorial typography, smooth scroll and pages for the rooms.",
      "Editoriale Typografie, flüssiges Scrollen und Seiten der Säle.",
      "Typographie éditoriale, défilement fluide et pages des salles.",
    ),
    services: web,
    note: t(
      "Un scroll lungo, con le sale e il parco letti nella stessa voce tipografica.",
      "A long scroll, with the rooms and the park set in the same typographic voice.",
      "Ein langes Scrollen, Säle und Park in derselben typografischen Stimme.",
      "Un long défilement, les salles et le parc dans la même voix typographique.",
    ),
    ui: t("Pulsante «Contattaci».", "“Contattaci” button.", "Schaltfläche «Contattaci».", "Bouton « Contattaci »."),
    nav: "La villa · Gli spazi · Vivere la villa · Contatti",
    location: t("Canavese, Italia", "Canavese, Italy", "Canavese, Italien", "Canavese, Italie"),
  },
  sbrano: {
    client: "Sbrano",
    fonts: ["Excon", "Lunar"],
    palette: ["#f6ebd7", "#111111", "#d6ff4d", "#2b2622"],
    subtitle: t("Brand / Sito web", "Brand / Website", "Marke / Website", "Marque / Site web"),
    headline: t(
      "Brand e sito per uno smash burger di strada a Vanchiglia.",
      "Brand and website for a street smash burger in Vanchiglia.",
      "Marke und Website für einen Smash Burger auf der Straße in Vanchiglia.",
      "Marque et site pour un smash burger de rue à Vanchiglia.",
    ),
    support: t(
      "Burger builder interattivo, drop in edizione speciale e mappa illustrata.",
      "An interactive burger builder, limited-edition drops and an illustrated map.",
      "Interaktiver Burger-Builder, Drops in Sonderedition und eine illustrierte Karte.",
      "Un burger builder interactif, des drops en édition limitée et une carte illustrée.",
    ),
    services: brandWeb,
    note: t(
      "Tipografia urlata, il verde del brand e i pezzi dell’ordine: menu, builder, locale.",
      "Loud type, the brand green, and the pieces of the order: menu, builder, shop.",
      "Laute Typografie, das Grün der Marke und die Teile der Bestellung: Menü, Builder, Lokal.",
      "Typographie forte, le vert de la marque et les pièces de la commande : menu, builder, local.",
    ),
    ui: t("Builder del burger e pulsante «Ordina ora».", "Burger builder and “Ordina ora” button.", "Burger-Builder und Schaltfläche «Ordina ora».", "Burger builder et bouton « Ordina ora »."),
    nav: "Menu · Builder · Filiera · Il locale · Dove siamo",
    location: t("Torino, Italia", "Turin, Italy", "Turin, Italien", "Turin, Italie"),
  },
  orma: {
    client: "Orma",
    fonts: ["Clash Display", "Satoshi"],
    palette: ["#efe6dc", "#1c1a17", "#c4452c", "#6b4423"],
    subtitle: t("Torrefazione / Landing", "Roastery / Landing page", "Rösterei / Landingpage", "Torréfaction / Landing"),
    headline: t(
      "Una landing editoriale per una microtorrefazione di specialità.",
      "An editorial landing page for a specialty micro-roastery.",
      "Eine editoriale Landingpage für eine Spezialitäten-Mikro-Rösterei.",
      "Une landing éditoriale pour une micro-torréfaction de spécialité.",
    ),
    support: t(
      "Origini, tostatura, selezione e capsule, in un layout pensato per la lettura.",
      "Origins, roasting, selection and capsules, in a layout made for reading.",
      "Herkünfte, Röstung, Auswahl und Kapseln, in einem Layout zum Lesen.",
      "Origines, torréfaction, sélection et capsules, dans une mise en page faite pour la lecture.",
    ),
    services: web,
    note: t(
      "Un titolo enorme, un rosso di tostatura e una navigazione da cinque voci.",
      "A huge title, a roasting red, and a five-item navigation.",
      "Ein riesiger Titel, ein Rösten-Rot und eine Navigation mit fünf Einträgen.",
      "Un titre énorme, un rouge de torréfaction et une navigation en cinq entrées.",
    ),
    ui: t("Pulsante «Scopri le origini».", "“Scopri le origini” button.", "Schaltfläche «Scopri le origini».", "Bouton « Scopri le origini »."),
    nav: "Origini · Tostatura · Selezione · Capsule · Visita",
    location: t("Valle d’Aosta, Italia", "Aosta Valley, Italy", "Aostatal, Italien", "Vallée d’Aoste, Italie"),
  },
  "maison-altura": {
    client: "Maison Altura",
    fonts: ["Bricolage Grotesque"],
    palette: ["#f7f3eb", "#1a1f24", "#8a3d3a", "#cfb538"],
    subtitle: t("Cantina / Catalogo", "Winery / Catalogue", "Weingut / Katalog", "Domaine / Catalogue"),
    headline: t(
      "Una cantina di montagna, dal catalogo alla visita.",
      "A mountain winery, from the catalogue to the visit.",
      "Ein Bergweingut, vom Katalog bis zum Besuch.",
      "Un domaine de montagne, du catalogue à la visite.",
    ),
    support: t(
      "Vini, racconto di famiglia, abbinamenti e visite in cantina, in quattro lingue.",
      "Wines, a family story, pairings and cellar visits, in four languages.",
      "Weine, Familiengeschichte, Kombinationen und Kellerbesuche, in vier Sprachen.",
      "Vins, récit de famille, accords et visites de cave, en quatre langues.",
    ),
    services: web,
    note: t(
      "Catalogo, ricette e visita, con la stessa voce dal desktop al telefono.",
      "Catalogue, recipes and the visit, in the same voice from desktop to phone.",
      "Katalog, Rezepte und Besuch, in derselben Stimme vom Desktop bis zum Telefon.",
      "Catalogue, recettes et visite, dans la même voix du bureau au téléphone.",
    ),
    ui: t("Schede dei vini e delle ricette.", "Wine and recipe sheets.", "Karten der Weine und Rezepte.", "Fiches des vins et des recettes."),
    nav: "Wines · Story · At the table · Experiences · Visit",
    location: t("Saint-Martin, Alpi", "Saint-Martin, the Alps", "Saint-Martin, Alpen", "Saint-Martin, les Alpes"),
  },
  "caffe-nazionale": {
    client: "Paolo Griffa",
    fonts: ["Cormorant Garamond", "Inter"],
    palette: ["#f7f6f2", "#243041", "#d5d1c7", "#1a1918"],
    subtitle: t("Ristorazione / Sito editoriale", "Dining / Editorial website", "Gastronomie / Editorial-Website", "Restauration / Site éditorial"),
    headline: t(
      "Un sito editoriale per il Caffè Nazionale di Paolo Griffa.",
      "An editorial website for Paolo Griffa’s Caffè Nazionale.",
      "Eine editoriale Website für Paolo Griffas Caffè Nazionale.",
      "Un site éditorial pour le Caffè Nazionale de Paolo Griffa.",
    ),
    support: t(
      "Più pagine, con routing e smooth scroll, per la sala, la pasticceria e il racconto.",
      "Several pages, with routing and smooth scroll, for the dining room, the pastry shop and the story.",
      "Mehrere Seiten, mit Routing und Smooth Scroll, für den Saal, die Pâtisserie und die Geschichte.",
      "Plusieurs pages, avec routing et défilement fluide, pour la salle, la pâtisserie et le récit.",
    ),
    services: web,
    note: t(
      "Fotografia della sala, una voce serif e un menu di sezioni corte.",
      "A photograph of the room, a serif voice, and a menu of short sections.",
      "Ein Foto des Saals, eine Serif-Stimme und ein Menü kurzer Abschnitte.",
      "Une photo de la salle, une voix serif et un menu de sections courtes.",
    ),
    ui: t("Menu Home, Paolo Griffa, Ristorante, Pasticceria.", "Home, Paolo Griffa, Ristorante, Pasticceria menu.", "Menü Home, Paolo Griffa, Ristorante, Pasticceria.", "Menu Home, Paolo Griffa, Ristorante, Pasticceria."),
    nav: "Home · Paolo Griffa · Ristorante · Pasticceria · Shop · Rassegna · Contatti",
  },
  "il-gusto": {
    client: "Il Gusto",
    fonts: ["Arial Black", "Times New Roman"],
    palette: ["#ffffff", "#dc2626", "#ffd700", "#00ccbc", "#1a1a1a"],
    subtitle: t("Pizzeria / Sito vetrina", "Pizzeria / Showcase website", "Pizzeria / Showcase-Website", "Pizzeria / Site vitrine"),
    headline: t(
      "Un sito per una pizzeria al taglio.",
      "A website for a pizza-by-the-slice shop.",
      "Eine Website für eine Pizza al taglio.",
      "Un site pour une pizzeria à la part.",
    ),
    support: t(
      "Layout da diner, pensato prima per il telefono, con chiamate a Deliveroo e WhatsApp.",
      "A diner layout, phone first, with calls to Deliveroo and WhatsApp.",
      "Ein Diner-Layout, zuerst fürs Telefon, mit Aufrufen zu Deliveroo und WhatsApp.",
      "Une mise en page de diner, d’abord pour le téléphone, avec des appels vers Deliveroo et WhatsApp.",
    ),
    services: web,
    note: t(
      "Rosso, giallo e un carattere da insegna, con due chiamate all’ordine.",
      "Red, yellow and a sign-painter face, with two ways to order.",
      "Rot, Gelb und eine Schrift wie ein Schild, mit zwei Wegen zur Bestellung.",
      "Rouge, jaune et un caractère d’enseigne, avec deux façons de commander.",
    ),
    ui: t("Pulsanti Deliveroo e WhatsApp.", "Deliveroo and WhatsApp buttons.", "Schaltflächen Deliveroo und WhatsApp.", "Boutons Deliveroo et WhatsApp."),
    nav: "Menu · Ordina · Recensioni · Contatti",
    location: t("Aosta, Italia", "Aosta, Italy", "Aosta, Italien", "Aoste, Italie"),
  },
  chaumont: {
    client: "Fan concept",
    fonts: ["Basteleur", "Switzer"],
    palette: ["#f7f4ec", "#232320", "#b23a1f", "#e86c45", "#f3e9da"],
    subtitle: t("Concept / Sito multilingua", "Concept / Multilingual website", "Konzept / Mehrsprachige Website", "Concept / Site multilingue"),
    headline: t(
      "Un concept non ufficiale per il canale Escape to Rural France.",
      "An unofficial concept for the Escape to Rural France channel.",
      "Ein inoffizielles Konzept für den Kanal Escape to Rural France.",
      "Un concept non officiel pour la chaîne Escape to Rural France.",
    ),
    support: t(
      "Intro cinematografica, cinque lingue, la casa piano per piano e uno shop su Shopify.",
      "A cinematic intro, five languages, the house floor by floor and a Shopify shop.",
      "Ein filmischer Einstieg, fünf Sprachen, das Haus Stockwerk für Stockwerk und ein Shopify-Shop.",
      "Une intro cinématographique, cinq langues, la maison étage par étage et une boutique Shopify.",
    ),
    services: shopWeb,
    note: t(
      "Una griglia chiara, un rosso cotto e un ingresso che si apre sulla casa.",
      "A light grid, a fired red, and an entrance that opens onto the house.",
      "Ein helles Raster, ein gebranntes Rot und ein Eingang, der sich zum Haus öffnet.",
      "Une grille claire, un rouge cuit et une entrée qui s’ouvre sur la maison.",
    ),
    ui: t("Ingresso «Enter» e pagine della casa.", "“Enter” gate and the house pages.", "Eingang «Enter» und die Seiten des Hauses.", "Entrée « Enter » et pages de la maison."),
    nav: "Postcards · 1939–44 · The section · Site diary",
    location: t("Fan concept", "Fan concept", "Fan-Konzept", "Concept de fan"),
  },
  "museo-egizio": {
    client: "Museo Egizio",
    fonts: ["Cormorant"],
    palette: ["#0a0a0a", "#f9f9f6", "#c9a84c", "#c28f59"],
    subtitle: t("Museo / Demo front-end", "Museum / Front-end demo", "Museum / Front-end-Demo", "Musée / Démo front-end"),
    headline: t(
      "Una demo front-end immersiva per il Museo Egizio.",
      "An immersive front-end demo for the Museo Egizio.",
      "Eine immersive Front-end-Demo für das Museo Egizio.",
      "Une démo front-end immersive pour le Museo Egizio.",
    ),
    support: t(
      "Pagine istituzionali, biglietteria, shop in anteprima e animazioni.",
      "Institutional pages, ticketing, a shop preview and motion.",
      "Institutionelle Seiten, Tickets, eine Shop-Vorschau und Animation.",
      "Pages institutionnelles, billetterie, aperçu de boutique et animations.",
    ),
    services: web,
    note: t(
      "Oro su fondo scuro, un serif da didascalia e un ingresso prima delle sale.",
      "Gold on a dark ground, a caption serif, and a gate before the rooms.",
      "Gold auf dunklem Grund, eine Serif wie eine Bildunterschrift und ein Eingang vor den Sälen.",
      "Or sur fond sombre, un serif de légende et une entrée avant les salles.",
    ),
    ui: t("Pulsante «Inizia» e pagine della demo.", "“Inizia” button and the demo pages.", "Schaltfläche «Inizia» und die Seiten der Demo.", "Bouton « Inizia » et pages de la démo."),
    nav: "Torino.it · Accademia Scienze · Menu",
    location: t("Torino, Italia", "Turin, Italy", "Turin, Italien", "Turin, Italie"),
  },
  "webtec-1": {
    client: "Webtec Agency",
    fonts: ["Geist"],
    palette: ["#07080f", "#f4f5f5", "#8548ec", "#c699fa"],
    subtitle: t("Agenzia / Homepage", "Agency / Homepage", "Agentur / Homepage", "Agence / Page d’accueil"),
    headline: t(
      "Homepage per un’agenzia web di Stoccolma.",
      "Homepage for a web agency in Stockholm.",
      "Homepage für eine Webagentur in Stockholm.",
      "Page d’accueil pour une agence web à Stockholm.",
    ),
    support: t(
      "Hero con gradiente, servizi CRO, SEO e ads, casi studio e prenotazione di una call.",
      "A gradient hero, CRO, SEO and ads services, case studies and call booking.",
      "Hero mit Verlauf, CRO-, SEO- und Ads-Leistungen, Fallstudien und Terminbuchung.",
      "Un hero en dégradé, des services CRO, SEO et ads, des cas et la réservation d’un appel.",
    ),
    services: web,
    note: t(
      "Viola su fondo notte, un modulo di audit e una homepage che prenota la call.",
      "Violet on a night ground, an audit form, and a homepage that books the call.",
      "Violett auf Nachtgrund, ein Audit-Formular und eine Homepage, die den Call bucht.",
      "Violet sur fond de nuit, un formulaire d’audit et une page qui réserve l’appel.",
    ),
    ui: t("Modulo «Free business audit».", "“Free business audit” form.", "Formular «Free business audit».", "Formulaire « Free business audit »."),
    nav: "Services · AEO · Projects · Reviews · Pricing · FAQ",
    location: t("Stoccolma, Svezia", "Stockholm, Sweden", "Stockholm, Schweden", "Stockholm, Suède"),
  },
  "webtec-2": {
    client: "Webtec Agency",
    fonts: ["Familjen Grotesk"],
    palette: ["#0b0b0a", "#f1ede4", "#d7ff3a", "#ff5a36"],
    subtitle: t("Agenzia / Seconda direzione", "Agency / Second direction", "Agentur / Zweite Richtung", "Agence / Deuxième direction"),
    headline: t(
      "Una seconda direzione per la stessa homepage.",
      "A second direction for the same homepage.",
      "Eine zweite Richtung für dieselbe Homepage.",
      "Une deuxième direction pour la même page d’accueil.",
    ),
    support: t(
      "Layout editoriale scuro, griglia tipografica e accenti lime.",
      "A dark editorial layout, a typographic grid and lime accents.",
      "Dunkles Editorial-Layout, typografisches Raster und Lime-Akzente.",
      "Mise en page éditoriale sombre, grille typographique et accents lime.",
    ),
    services: web,
    note: t(
      "La stessa offerta, con carta chiara, lime e un rosso di segnalazione.",
      "The same offer, with light paper, lime and a signal red.",
      "Dasselbe Angebot, mit hellem Papier, Lime und einem Signalrot.",
      "La même offre, avec un papier clair, du lime et un rouge de signal.",
    ),
    ui: t("Modulo di audit, in versione scura.", "Audit form, in the dark version.", "Audit-Formular, in der dunklen Fassung.", "Formulaire d’audit, en version sombre."),
    nav: "Website · SEO & AEO · Ads · Work · Reviews",
    location: t("Stoccolma, Svezia", "Stockholm, Sweden", "Stockholm, Schweden", "Stockholm, Suède"),
  },
  streetwear: {
    client: "Streetwear",
    fonts: ["Anton", "Space Mono"],
    palette: ["#111111", "#ffffff", "#e61515", "#333333"],
    subtitle: t("E-commerce / Interfaccia", "E-commerce / Interface", "E-Commerce / Oberfläche", "E-commerce / Interface"),
    headline: t(
      "Un e-commerce sperimentale in stile brutalist.",
      "An experimental e-commerce site in a brutalist style.",
      "Ein experimenteller E-Commerce im brutalistischen Stil.",
      "Un e-commerce expérimental de style brutaliste.",
    ),
    support: t(
      "Transizioni su misura, carrello e un checkout dimostrativo.",
      "Custom transitions, a cart and a demo checkout.",
      "Maßgeschneiderte Übergänge, Warenkorb und ein Demo-Checkout.",
      "Transitions sur mesure, panier et un paiement de démonstration.",
    ),
    services: shopWeb,
    note: t(
      "Anton a tutta pagina, un mono per i dettagli e un rosso solo sul prezzo.",
      "Anton at full size, a mono for the details, and red only on the price.",
      "Anton in voller Größe, eine Mono für die Details und Rot nur beim Preis.",
      "Anton en plein, une mono pour les détails et du rouge seulement sur le prix.",
    ),
    ui: t("Scheda prodotto e pulsante «Add to cart».", "Product sheet and “Add to cart” button.", "Produktkarte und Schaltfläche «Add to cart».", "Fiche produit et bouton « Add to cart »."),
    nav: "Brutal · Punk · Grunge · Store",
    location: t("E-commerce", "E-commerce", "E-Commerce", "E-commerce"),
  },
  rubina: {
    client: "Rubina Stradella",
    fonts: ["PP Neue Montreal"],
    palette: ["#0c0c0c", "#f4f0e8", "#c9bda8", "#8f8575"],
    subtitle: t("Portfolio / Fotografia", "Portfolio / Photography", "Portfolio / Fotografie", "Portfolio / Photographie"),
    headline: t(
      "Un portfolio fotografico editoriale.",
      "An editorial photography portfolio.",
      "Ein editoriales Fotoportfolio.",
      "Un portfolio photographique éditorial.",
    ),
    support: t(
      "Layout dinamici, senza framework, con un approccio pensato per la performance.",
      "Dynamic layouts, with no framework, and an approach built for performance.",
      "Dynamische Layouts, ohne Framework, mit einem Ansatz für die Performance.",
      "Mises en page dynamiques, sans framework, avec une approche pensée pour la performance.",
    ),
    services: web,
    note: t(
      "Una griglia di fotografie, un nome enorme e poco altro tra l’immagine e il bordo.",
      "A grid of photographs, a huge name, and little else between the picture and the edge.",
      "Ein Raster aus Fotos, ein riesiger Name und wenig sonst zwischen Bild und Rand.",
      "Une grille de photos, un nom énorme et peu d’autre chose entre l’image et le bord.",
    ),
    ui: t("Griglia fotografica a tutta pagina.", "Full-page photographic grid.", "Fotogitter über die ganze Seite.", "Grille photographique pleine page."),
    nav: "About me · Progetti · Contatti",
    location: t("Fotografia", "Photography", "Fotografie", "Photographie"),
  },
  "self-order-kiosk": {
    client: "Kiosk self-order",
    fonts: ["Speedee"],
    palette: ["#ebe4d9", "#000000", "#27ae60"],
    subtitle: t("Kiosk / Ordinazione", "Kiosk / Self-order", "Kiosk / Selbstbestellung", "Borne / Commande"),
    headline: t(
      "Un kiosk touch-first per ordinare da soli.",
      "A touch-first kiosk for ordering without a counter.",
      "Ein Touch-Kiosk, um selbst zu bestellen.",
      "Une borne tactile pour commander soi-même.",
    ),
    support: t(
      "Schermata di attesa, menu a bento, composizione del piatto, carrello e checkout simulato, in cinque lingue.",
      "An attract screen, a bento menu, a meal builder, a cart and a simulated checkout, in five languages.",
      "Eine Warteschleife, ein Bento-Menü, ein Gericht-Baukasten, Warenkorb und simulierter Checkout, in fünf Sprachen.",
      "Un écran d’attente, un menu bento, la composition du plat, un panier et un paiement simulé, en cinq langues.",
    ),
    services: web,
    note: t(
      "Lo schermo del totem, il rosso dell’attesa e il verde delle scelte nel menu.",
      "The kiosk screen, the red of the attract state, and the green of the menu choices.",
      "Der Bildschirm des Kiosks, das Rot der Warteschleife und das Grün der Menüwahl.",
      "L’écran de la borne, le rouge de l’attente et le vert des choix dans le menu.",
    ),
    ui: t("Schermata «Ordina qui» e menu touch.", "“Ordina qui” screen and the touch menu.", "Bildschirm «Ordina qui» und Touch-Menü.", "Écran « Ordina qui » et menu tactile."),
    nav: "Ordina qui · Menu · Carrello",
    location: t("Food tech", "Food tech", "Food Tech", "Food tech"),
  },
  "spotify-clone": {
    client: "Spotify UI clone",
    fonts: ["Inter"],
    palette: ["#121212", "#ffffff", "#1ed760", "#4d4d4d"],
    subtitle: t("Interfaccia / Clone UI", "Interface / UI clone", "Oberfläche / UI-Klon", "Interface / Clone d’UI"),
    headline: t(
      "Un clone dell’interfaccia di Spotify.",
      "A clone of the Spotify interface.",
      "Ein Klon der Spotify-Oberfläche.",
      "Un clone de l’interface de Spotify.",
    ),
    support: t(
      "Stack web classico, struttura front-end e resa visiva. Non è un prodotto Spotify.",
      "A classic web stack, front-end structure and visual finish. It is not a Spotify product.",
      "Klassischer Web-Stack, Front-end-Struktur und visuelle Ausführung. Kein Spotify-Produkt.",
      "Stack web classique, structure front-end et finition visuelle. Ce n’est pas un produit Spotify.",
    ),
    services: web,
    note: t(
      "Sfondo quasi nero, verde di play e la griglia di copertine del clone.",
      "A near-black ground, play green, and the clone’s grid of covers.",
      "Fast schwarzer Grund, Play-Grün und das Cover-Raster des Klons.",
      "Un fond presque noir, le vert de lecture et la grille de pochettes du clone.",
    ),
    ui: t("Pannello «Accedi» e griglia dei brani.", "“Accedi” panel and the track grid.", "Panel «Accedi» und das Titel-Raster.", "Panneau « Accedi » et grille des titres."),
    nav: "La tua libreria · Premium · Scarica · Iscriviti",
    location: t("Interfaccia", "Interface", "Oberfläche", "Interface"),
  },
  "agenda-easy": {
    client: "CTRL®",
    fonts: ["Instrument Serif", "Satoshi"],
    palette: ["#ffffff", "#1a1a1e", "#7c3aed", "#ff7f61", "#f5f5f7"],
    subtitle: t("Webapp / Appuntamenti", "Web app / Appointments", "Webapp / Termine", "Webapp / Rendez-vous"),
    headline: t(
      "Un gestionale semplice per appuntamenti, clienti e servizi.",
      "A simple back office for appointments, clients and services.",
      "Ein einfaches Werkzeug für Termine, Kunden und Leistungen.",
      "Un outil simple pour les rendez-vous, les clients et les prestations.",
    ),
    support: t(
      "Agenda Easy riunisce appuntamenti, clienti, servizi e statistiche in un’unica piattaforma, senza un’app da scaricare.",
      "Agenda Easy brings appointments, clients, services and statistics into one platform, with no app to download.",
      "Agenda Easy bringt Termine, Kunden, Leistungen und Statistiken auf eine Plattform, ohne App zum Herunterladen.",
      "Agenda Easy réunit rendez-vous, clients, prestations et statistiques sur une seule plateforme, sans application à télécharger.",
    ),
    services: t("Webapp, Sviluppo", "Web app, Development", "Webapp, Entwicklung", "Webapp, Développement"),
    note: t(
      "Un serif per il nome, Satoshi per l’interfaccia e un viola come accento del prodotto.",
      "A serif for the name, Satoshi for the interface, and a violet as the product accent.",
      "Eine Serif für den Namen, Satoshi für die Oberfläche und ein Violett als Akzent des Produkts.",
      "Un serif pour le nom, Satoshi pour l’interface et un violet comme accent du produit.",
    ),
    ui: t("Pannello di agenda, clienti e servizi.", "Agenda, clients and services panel.", "Panel für Termine, Kunden und Leistungen.", "Panneau agenda, clients et prestations."),
    nav: "Come funziona · Per chi è · Prezzo",
    location: t("Aosta, Italia", "Aosta, Italy", "Aosta, Italien", "Aoste, Italie"),
  },
};

export function caseText(slug: string, lang: Locale) {
  const row = caseDesign[slug];
  if (!row) return null;
  return {
    client: row.client,
    fonts: row.fonts,
    palette: row.palette,
    nav: row.nav,
    subtitle: row.subtitle[lang],
    headline: row.headline[lang],
    support: row.support[lang],
    services: row.services[lang],
    note: row.note[lang],
    ui: row.ui[lang],
    location: row.location?.[lang],
  };
}

const AGENDA_ROOT = "/images/projects/agenda-easy";

export function caseShot(slug: string, name: "showcase" | "main" | "page-a" | "page-b" | "phone" | "type" | "ui" | "nav") {
  const root = slug === "agenda-easy" ? AGENDA_ROOT : `/images/projects/shots/${slug}`;
  return `${root}/${name}.webp`;
}
