import "server-only";
import { db } from "@/lib/db";
import { ensureCrmSchema } from "@/lib/migrate";
import { isStage, type Stage } from "@/lib/crm-core";
import {
  businessesFor, COVERAGE_SECTORS, ISTAT, ISTAT_REGIONS, type CoverageSector, type ItalyRegionSlug,
} from "@/lib/italy-geo";
import {
  coverageRatio, isWorkedStage, leadMatchesSector, normalizeItalyRegion, normalizeLeadSector,
} from "@/lib/italy-region-normalize";
import type { CoverageSnapshot, RegionCoverage } from "@/lib/crm-coverage-types";

export type { CoverageSnapshot, RegionCoverage };

type LeadRow = {
  id: string;
  businessName: string;
  type: string | null;
  city: string | null;
  region: string | null;
  address: string | null;
  country: string | null;
  stage: Stage;
};

async function loadLeads(): Promise<LeadRow[]> {
  await ensureCrmSchema();
  const res = await db().execute(
    "SELECT id, business_name, type, city, region, address, country, stage FROM crm_contacts WHERE archived = 0",
  );
  return res.rows.map((r) => ({
    id: String(r.id),
    businessName: String(r.business_name ?? ""),
    type: r.type ? String(r.type) : null,
    city: r.city ? String(r.city) : null,
    region: r.region ? String(r.region) : null,
    address: r.address ? String(r.address) : null,
    country: r.country ? String(r.country) : null,
    stage: isStage(r.stage) ? r.stage : "nuovo",
  }));
}

export async function matchingContactIds(input: {
  regionSlug?: ItalyRegionSlug | null;
  exactRegion?: string | null;
  sector?: CoverageSector | null;
  archived?: boolean;
}): Promise<string[] | null> {
  const slug = input.regionSlug ?? null;
  const sector = input.sector && input.sector !== "tutti" ? input.sector : null;
  const exact = input.exactRegion?.trim() || null;
  if (!slug && !sector && !exact) return null;
  await ensureCrmSchema();
  const res = await db().execute({
    sql: "SELECT id, business_name, type, city, region, address, country FROM crm_contacts WHERE archived = ?",
    args: [input.archived ? 1 : 0],
  });
  const ids: string[] = [];
  for (const r of res.rows) {
    const place = {
      city: r.city ? String(r.city) : null,
      region: r.region ? String(r.region) : null,
      address: r.address ? String(r.address) : null,
      country: r.country ? String(r.country) : null,
    };
    if (slug) {
      if (normalizeItalyRegion(place) !== slug) continue;
    } else if (exact) {
      if ((place.region ?? "").toLowerCase() !== exact.toLowerCase()) continue;
    }
    if (sector && !leadMatchesSector(r.type ? String(r.type) : null, sector, String(r.business_name ?? ""))) continue;
    ids.push(String(r.id));
  }
  return ids;
}

function snapshotFor(sector: CoverageSector, leads: LeadRow[]): CoverageSnapshot {
  const buckets = new Map<string, { leads: number; worked: number }>();
  for (const region of ISTAT_REGIONS) buckets.set(region.slug, { leads: 0, worked: 0 });
  let mapped = 0, unmapped = 0, unmatchedSector = 0, counted = 0, worked = 0;
  for (const lead of leads) {
    const slug = normalizeItalyRegion(lead);
    const mappedSector = normalizeLeadSector(lead.type, lead.businessName);
    if (!mappedSector) unmatchedSector += 1;
    if (!slug) { unmapped += 1; continue; }
    mapped += 1;
    if (!leadMatchesSector(lead.type, sector, lead.businessName)) continue;
    const bucket = buckets.get(slug)!;
    bucket.leads += 1;
    counted += 1;
    if (isWorkedStage(lead.stage)) {
      bucket.worked += 1;
      worked += 1;
    }
  }
  const regions: RegionCoverage[] = ISTAT_REGIONS.map((region) => {
    const bucket = buckets.get(region.slug)!;
    const businesses = businessesFor(region.slug, sector);
    return {
      slug: region.slug,
      name: region.name,
      leads: bucket.leads,
      worked: bucket.worked,
      businesses,
      coverage: coverageRatio(bucket.leads, businesses),
      workedShare: bucket.leads ? bucket.worked / bucket.leads : 0,
    };
  });
  const businesses = sector === "tutti" ? ISTAT.metadata.italyTotals.totale : ISTAT.metadata.italyTotals[sector];
  return { sector, regions, mapped, unmapped, unmatchedSector, leads: counted, worked, businesses };
}

export async function crmCoverage(sector: CoverageSector = "tutti"): Promise<CoverageSnapshot> {
  return snapshotFor(sector, await loadLeads());
}

export async function crmCoverageAll(): Promise<Record<CoverageSector, CoverageSnapshot>> {
  const leads = await loadLeads();
  return Object.fromEntries(COVERAGE_SECTORS.map((sector) => [sector, snapshotFor(sector, leads)])) as Record<CoverageSector, CoverageSnapshot>;
}
