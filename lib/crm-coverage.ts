import "server-only";
import { db } from "@/lib/db";
import { ensureCrmSchema } from "@/lib/migrate";
import { isStage, type Stage } from "@/lib/crm-core";
import {
  businessesFor, COVERAGE_SECTORS, ISTAT, ISTAT_REGIONS, provinceName, provincesFor,
  type CoverageSector, type ItalyRegionSlug,
} from "@/lib/italy-geo";
import {
  coverageRatio, isUnassignedRegionFilter, isWorkedStage, leadMatchesSector, normalizeItalyProvince, normalizeItalyRegion, normalizeLeadSector,
  resolveProvinceFilter,
} from "@/lib/italy-region-normalize";
import { isOpenPipelineStage, isTrattativaStage } from "@/lib/crm-coverage-metrics";
import type { CoverageSnapshot, ProvinceCoverage, RegionCoverage } from "@/lib/crm-coverage-types";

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
  valueEur: number | null;
  estimatedCents: number | null;
  dealValue: number | null;
};

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function leadPipelineEur(lead: LeadRow): number {
  if (lead.dealValue !== null) return lead.dealValue;
  if (!isOpenPipelineStage(lead.stage)) return 0;
  if (lead.valueEur !== null) return lead.valueEur;
  if (lead.estimatedCents !== null) return lead.estimatedCents / 100;
  return 0;
}

async function loadLeads(): Promise<LeadRow[]> {
  await ensureCrmSchema();
  const res = await db().execute(
    `SELECT c.id, c.business_name, c.type, c.city, c.region, c.address, c.country, c.stage, c.value_eur, c.estimated_value_cents,
      (SELECT o.value_eur FROM crm_opportunities o WHERE o.contact_id = c.id AND o.closed_at IS NULL LIMIT 1) AS deal_value
     FROM crm_contacts c WHERE c.archived = 0`,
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
    valueEur: num(r.value_eur),
    estimatedCents: num(r.estimated_value_cents),
    dealValue: num(r.deal_value),
  }));
}

export async function matchingContactIds(input: {
  regionSlug?: ItalyRegionSlug | null;
  exactRegion?: string | null;
  unmapped?: boolean;
  province?: string | null;
  sector?: CoverageSector | null;
  archived?: boolean;
}): Promise<string[] | null> {
  const slug = input.regionSlug ?? null;
  const sector = input.sector && input.sector !== "tutti" ? input.sector : null;
  const exact = input.exactRegion?.trim() || null;
  const unmapped = Boolean(input.unmapped);
  const province = input.province ? resolveProvinceFilter(input.province) : null;
  if (!slug && !sector && !exact && !unmapped && !province) return null;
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
    if (unmapped) {
      if (normalizeItalyRegion(place)) continue;
    } else if (slug) {
      if (normalizeItalyRegion(place) !== slug) continue;
    } else if (exact && !isUnassignedRegionFilter(exact)) {
      if ((place.region ?? "").toLowerCase() !== exact.toLowerCase()) continue;
    }
    if (province && normalizeItalyProvince(place) !== province) continue;
    if (sector && !leadMatchesSector(r.type ? String(r.type) : null, sector, String(r.business_name ?? ""))) continue;
    ids.push(String(r.id));
  }
  return ids;
}

type Bucket = {
  leads: number;
  worked: number;
  nuovo: number;
  trattativa: number;
  vinti: number;
  persi: number;
  pipelineEur: number;
  provinces: Map<string, number>;
  unplacedProvince: number;
};

function emptyBucket(slug: ItalyRegionSlug): Bucket {
  const provinces = new Map<string, number>();
  for (const code of provincesFor(slug)) provinces.set(code, 0);
  return { leads: 0, worked: 0, nuovo: 0, trattativa: 0, vinti: 0, persi: 0, pipelineEur: 0, provinces, unplacedProvince: 0 };
}

function snapshotFor(sector: CoverageSector, leads: LeadRow[]): CoverageSnapshot {
  const buckets = new Map<string, Bucket>();
  for (const region of ISTAT_REGIONS) buckets.set(region.slug, emptyBucket(region.slug));
  let mapped = 0, unmapped = 0, unmatchedSector = 0, counted = 0, worked = 0, pipelineEur = 0;
  for (const lead of leads) {
    const slug = normalizeItalyRegion(lead);
    const mappedSector = normalizeLeadSector(lead.type, lead.businessName);
    if (!mappedSector) unmatchedSector += 1;
    if (!leadMatchesSector(lead.type, sector, lead.businessName)) continue;
    if (!slug) { unmapped += 1; continue; }
    mapped += 1;
    const bucket = buckets.get(slug)!;
    bucket.leads += 1;
    counted += 1;
    if (lead.stage === "nuovo") bucket.nuovo += 1;
    if (isTrattativaStage(lead.stage)) bucket.trattativa += 1;
    if (lead.stage === "vinto") bucket.vinti += 1;
    if (lead.stage === "perso") bucket.persi += 1;
    if (isWorkedStage(lead.stage)) {
      bucket.worked += 1;
      worked += 1;
    }
    const value = leadPipelineEur(lead);
    bucket.pipelineEur += value;
    pipelineEur += value;
    const province = normalizeItalyProvince(lead);
    if (province && bucket.provinces.has(province)) bucket.provinces.set(province, (bucket.provinces.get(province) ?? 0) + 1);
    else bucket.unplacedProvince += 1;
  }
  const regions: RegionCoverage[] = ISTAT_REGIONS.map((region) => {
    const bucket = buckets.get(region.slug)!;
    const businesses = businessesFor(region.slug, sector);
    const provinces: ProvinceCoverage[] = provincesFor(region.slug).map((code) => ({
      code, name: provinceName(code), leads: bucket.provinces.get(code) ?? 0,
    }));
    return {
      slug: region.slug,
      name: region.name,
      leads: bucket.leads,
      worked: bucket.worked,
      nuovo: bucket.nuovo,
      trattativa: bucket.trattativa,
      vinti: bucket.vinti,
      persi: bucket.persi,
      businesses,
      coverage: coverageRatio(bucket.leads, businesses),
      workedShare: bucket.leads ? bucket.worked / bucket.leads : 0,
      pipelineEur: bucket.pipelineEur,
      provinces,
      unplacedProvince: bucket.unplacedProvince,
    };
  });
  const businesses = sector === "tutti" ? ISTAT.metadata.italyTotals.totale : ISTAT.metadata.italyTotals[sector];
  return { sector, regions, mapped, unmapped, unmatchedSector, leads: counted, worked, businesses, pipelineEur };
}

export async function crmCoverage(sector: CoverageSector = "tutti"): Promise<CoverageSnapshot> {
  return snapshotFor(sector, await loadLeads());
}

export async function crmCoverageAll(): Promise<Record<CoverageSector, CoverageSnapshot>> {
  const leads = await loadLeads();
  return Object.fromEntries(COVERAGE_SECTORS.map((sector) => [sector, snapshotFor(sector, leads)])) as Record<CoverageSector, CoverageSnapshot>;
}
