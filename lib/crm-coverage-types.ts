import type { CoverageSector, ItalyRegionSlug } from "@/lib/italy-geo";

export type RegionCoverage = {
  slug: ItalyRegionSlug;
  name: string;
  leads: number;
  worked: number;
  businesses: number;
  coverage: number;
  workedShare: number;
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
};
