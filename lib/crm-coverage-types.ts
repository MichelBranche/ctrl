import type { CoverageSector, ItalyRegionSlug } from "@/lib/italy-geo";

export const MAP_METRICS = ["copertura", "lavorati", "pipeline"] as const;
export type MapMetric = (typeof MAP_METRICS)[number];
export const isMapMetric = (v: unknown): v is MapMetric => (MAP_METRICS as readonly string[]).includes(String(v));

export const MAP_METRIC_LABEL: Record<MapMetric, string> = {
  copertura: "Copertura ISTAT",
  lavorati: "% Lavorati",
  pipeline: "Valore Pipeline (€)",
};

export type ProvinceCoverage = {
  code: string;
  name: string;
  leads: number;
};

export type RegionCoverage = {
  slug: ItalyRegionSlug;
  name: string;
  leads: number;
  worked: number;
  nuovo: number;
  trattativa: number;
  vinti: number;
  persi: number;
  businesses: number;
  coverage: number;
  workedShare: number;
  pipelineEur: number;
  provinces: ProvinceCoverage[];
  unplacedProvince: number;
};

export type CoverageSnapshot = {
  sector: CoverageSector;
  regions: RegionCoverage[];
  mapped: number;
  unmapped: number;
  unmatchedSector: number;
  leads: number;
  worked: number;
  businesses: number;
  pipelineEur: number;
};

export type CampaignFocus = {
  id: string;
  regionSlug: ItalyRegionSlug;
  regionName: string;
  sector: CoverageSector;
  targetLeads: number | null;
  leads: number;
};
