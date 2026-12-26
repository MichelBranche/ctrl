import "server-only";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { ensureCrmSchema } from "@/lib/migrate";
import { isCoverageSector, isItalyRegionSlug, regionName, type CoverageSector, type ItalyRegionSlug } from "@/lib/italy-geo";
import type { CampaignFocus, CoverageSnapshot } from "@/lib/crm-coverage-types";

export type CampaignFocusRow = {
  id: string;
  regionSlug: ItalyRegionSlug;
  sector: CoverageSector;
  targetLeads: number | null;
};

function toRow(r: Record<string, unknown>): CampaignFocusRow | null {
  if (!isItalyRegionSlug(r.region_slug) || !isCoverageSector(r.sector)) return null;
  const target = r.target_leads === null || r.target_leads === undefined || r.target_leads === "" ? null : Number(r.target_leads);
  return {
    id: String(r.id),
    regionSlug: r.region_slug,
    sector: r.sector,
    targetLeads: target !== null && Number.isInteger(target) && target > 0 ? target : null,
  };
}

export async function listCampaignFocus(): Promise<CampaignFocusRow[]> {
  await ensureCrmSchema();
  const res = await db().execute("SELECT id, region_slug, sector, target_leads FROM crm_campaign_focus ORDER BY region_slug, sector");
  return res.rows.map((r) => toRow(r as Record<string, unknown>)).filter((row): row is CampaignFocusRow => Boolean(row));
}

export function campaignFocusFor(
  rows: CampaignFocusRow[],
  coverage: Record<CoverageSector, CoverageSnapshot>,
): CampaignFocus[] {
  return rows.map((row) => {
    const snap = coverage[row.sector] ?? coverage.tutti;
    const region = snap.regions.find((r) => r.slug === row.regionSlug);
    return {
      id: row.id,
      regionSlug: row.regionSlug,
      regionName: regionName(row.regionSlug),
      sector: row.sector,
      targetLeads: row.targetLeads,
      leads: region?.leads ?? 0,
    };
  });
}

export async function setCampaignFocus(input: {
  regionSlug: string;
  sector: string;
  active: boolean;
  targetLeads: number | null;
  userId: string;
}): Promise<{ ok: true } | { error: string }> {
  if (!isItalyRegionSlug(input.regionSlug)) return { error: "Regione non valida." };
  const sector: CoverageSector = isCoverageSector(input.sector) ? input.sector : "tutti";
  const target = input.targetLeads;
  if (target !== null && (!Number.isInteger(target) || target < 1 || target > 100_000)) {
    return { error: "Il target deve essere un numero intero tra 1 e 100.000." };
  }
  await ensureCrmSchema();
  if (!input.active) {
    await db().execute({
      sql: "DELETE FROM crm_campaign_focus WHERE region_slug = ? AND sector = ?",
      args: [input.regionSlug, sector],
    });
    return { ok: true };
  }
  const existing = await db().execute({
    sql: "SELECT id FROM crm_campaign_focus WHERE region_slug = ? AND sector = ?",
    args: [input.regionSlug, sector],
  });
  if (existing.rows[0]) {
    await db().execute({
      sql: "UPDATE crm_campaign_focus SET target_leads = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
      args: [target, String(existing.rows[0].id)],
    });
    return { ok: true };
  }
  await db().execute({
    sql: `INSERT INTO crm_campaign_focus (id, region_slug, sector, target_leads, created_by)
      VALUES (?, ?, ?, ?, ?)`,
    args: [randomUUID(), input.regionSlug, sector, target, input.userId],
  });
  return { ok: true };
}
