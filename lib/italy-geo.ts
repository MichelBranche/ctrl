/**
 * Official ISTAT ASIA-Imprese 2024 counts and the 20-region SVG used by the CRM coverage map.
 * Numbers come from the verified dataset; do not edit them by hand.
 */
import istatJson from "@/lib/data/istat-imprese-regioni.json" with { type: "json" };
import svgJson from "@/lib/data/italy-regions-svg.json" with { type: "json" };

export const ISTAT_SECTORS = ["hospitality", "ristorazione", "edilizia", "commercio", "studi_servizi"] as const;
export type IstatSector = (typeof ISTAT_SECTORS)[number];
export type CoverageSector = "tutti" | IstatSector;

export const COVERAGE_SECTORS = ["tutti", ...ISTAT_SECTORS] as const;

export const SECTOR_LABEL: Record<CoverageSector, string> = {
  tutti: "Tutti",
  hospitality: "Hospitality",
  ristorazione: "Ristorazione",
  edilizia: "Edilizia",
  commercio: "Commercio",
  studi_servizi: "Studi / Servizi",
};

export const isIstatSector = (v: unknown): v is IstatSector => (ISTAT_SECTORS as readonly string[]).includes(String(v));
export const isCoverageSector = (v: unknown): v is CoverageSector => (COVERAGE_SECTORS as readonly string[]).includes(String(v));

export type IstatBusinesses = {
  totale: number;
  hospitality: number;
  ristorazione: number;
  edilizia: number;
  commercio: number;
  studi_servizi: number;
};

export type IstatRegion = {
  code: string;
  nuts2: string;
  slug: string;
  name: string;
  provinces: string[];
  businesses: IstatBusinesses;
};

export type ItalySvgRegion = {
  code: string;
  slug: string;
  name: string;
  labelX: number;
  labelY: number;
  path: string;
};

type IstatFile = {
  metadata: {
    source: string;
    year: number;
    datasetId: string;
    indicator: string;
    url: string;
    retrievedAt: string;
    notes: string;
    atecoMapping: Record<string, { codes: string[]; label: string }>;
    italyTotals: IstatBusinesses;
  };
  regions: IstatRegion[];
};

type SvgFile = {
  metadata: { source: string; sourceUrl: string; license: string };
  viewBox: string;
  width: number;
  height: number;
  regions: ItalySvgRegion[];
};

export const ISTAT = istatJson as IstatFile;
export const ITALY_SVG = svgJson as SvgFile;

export const ISTAT_REGIONS = ISTAT.regions;
export const ITALY_SVG_REGIONS = ITALY_SVG.regions;
export const ITALY_REGION_SLUGS = ISTAT_REGIONS.map((r) => r.slug);
export type ItalyRegionSlug = (typeof ISTAT_REGIONS)[number]["slug"];

const BY_SLUG = new Map(ISTAT_REGIONS.map((r) => [r.slug, r]));
const BY_CODE = new Map(ISTAT_REGIONS.map((r) => [r.code, r]));

export const isItalyRegionSlug = (v: unknown): v is ItalyRegionSlug => typeof v === "string" && BY_SLUG.has(v);

export function istatRegion(slug: string): IstatRegion | null {
  return BY_SLUG.get(slug) ?? BY_CODE.get(slug) ?? null;
}

export function regionName(slug: string): string {
  return istatRegion(slug)?.name ?? slug;
}

export function businessesFor(slug: string, sector: CoverageSector): number {
  const region = istatRegion(slug);
  if (!region) return 0;
  return sector === "tutti" ? region.businesses.totale : region.businesses[sector];
}

export const ISTAT_SOURCE_LABEL = "ISTAT ASIA-Imprese 2024";
export const ISTAT_ATECO_CAPTION = ISTAT_SECTORS.map((key) => {
  const map = ISTAT.metadata.atecoMapping[key];
  return `${SECTOR_LABEL[key]}: ATECO ${map?.codes.join("+") ?? ""}`;
}).join(" · ");

/** Official province names keyed by the 2-letter code used in ISTAT_REGIONS.provinces. */
export const PROVINCE_LABEL: Record<string, string> = {
  AG: "Agrigento", AL: "Alessandria", AN: "Ancona", AO: "Aosta", AP: "Ascoli Piceno", AQ: "L'Aquila", AR: "Arezzo", AT: "Asti", AV: "Avellino",
  BA: "Bari", BG: "Bergamo", BI: "Biella", BL: "Belluno", BN: "Benevento", BO: "Bologna", BR: "Brindisi", BS: "Brescia", BT: "Barletta-Andria-Trani", BZ: "Bolzano",
  CA: "Cagliari", CB: "Campobasso", CE: "Caserta", CH: "Chieti", CL: "Caltanissetta", CN: "Cuneo", CO: "Como", CR: "Cremona", CS: "Cosenza", CT: "Catania", CZ: "Catanzaro",
  EN: "Enna", FC: "Forlì-Cesena", FE: "Ferrara", FG: "Foggia", FI: "Firenze", FM: "Fermo", FR: "Frosinone",
  GE: "Genova", GO: "Gorizia", GR: "Grosseto",
  IM: "Imperia", IS: "Isernia",
  KR: "Crotone",
  LC: "Lecco", LE: "Lecce", LI: "Livorno", LO: "Lodi", LT: "Latina", LU: "Lucca",
  MB: "Monza e della Brianza", MC: "Macerata", ME: "Messina", MI: "Milano", MN: "Mantova", MO: "Modena", MS: "Massa-Carrara", MT: "Matera",
  NA: "Napoli", NO: "Novara", NU: "Nuoro",
  OR: "Oristano",
  PA: "Palermo", PC: "Piacenza", PD: "Padova", PE: "Pescara", PG: "Perugia", PI: "Pisa", PN: "Pordenone", PO: "Prato", PR: "Parma", PT: "Pistoia", PU: "Pesaro e Urbino", PV: "Pavia", PZ: "Potenza",
  RA: "Ravenna", RC: "Reggio Calabria", RE: "Reggio Emilia", RG: "Ragusa", RI: "Rieti", RM: "Roma", RN: "Rimini", RO: "Rovigo",
  SA: "Salerno", SI: "Siena", SO: "Sondrio", SP: "La Spezia", SR: "Siracusa", SS: "Sassari", SU: "Sud Sardegna", SV: "Savona",
  TA: "Taranto", TE: "Teramo", TN: "Trento", TO: "Torino", TP: "Trapani", TR: "Terni", TS: "Trieste", TV: "Treviso",
  UD: "Udine",
  VA: "Varese", VB: "Verbano-Cusio-Ossola", VC: "Vercelli", VE: "Venezia", VI: "Vicenza", VR: "Verona", VT: "Viterbo", VV: "Vibo Valentia",
};

const PROVINCE_REGION = new Map<string, ItalyRegionSlug>();
for (const region of ISTAT_REGIONS) {
  for (const code of region.provinces) PROVINCE_REGION.set(code, region.slug);
}

export const isProvinceCode = (v: unknown): v is string => typeof v === "string" && PROVINCE_REGION.has(v.toUpperCase());

export function provinceName(code: string): string {
  return PROVINCE_LABEL[code.toUpperCase()] ?? code.toUpperCase();
}

export function regionSlugForProvince(code: string): ItalyRegionSlug | null {
  return PROVINCE_REGION.get(code.toUpperCase()) ?? null;
}

export function provincesFor(slug: string): string[] {
  return istatRegion(slug)?.provinces ?? [];
}
