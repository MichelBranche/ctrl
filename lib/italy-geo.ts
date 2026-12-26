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
