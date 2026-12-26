/**
 * Choropleth metric helpers for the CRM Italy map. Pure functions: no DB, safe in the browser and in tests.
 */
import type { MapMetric, RegionCoverage } from "@/lib/crm-coverage-types";
import { formatCoveragePct, formatEuro, formatSharePct } from "@/lib/italy-region-normalize";

export function regionMetricValue(row: RegionCoverage, metric: MapMetric): number {
  switch (metric) {
    case "copertura": return row.coverage;
    case "lavorati": return row.workedShare;
    case "pipeline": return row.pipelineEur;
    default: {
      const never: never = metric;
      return never;
    }
  }
}

export function formatMetricValue(row: RegionCoverage, metric: MapMetric): string {
  switch (metric) {
    case "copertura": return formatCoveragePct(row.leads, row.businesses);
    case "lavorati": return formatSharePct(row.worked, row.leads);
    case "pipeline": return formatEuro(row.pipelineEur);
    default: {
      const never: never = metric;
      return never;
    }
  }
}

export function campaignProgress(leads: number, target: number | null): { current: number; target: number | null; ratio: number | null } {
  if (target === null || target <= 0) return { current: leads, target: null, ratio: null };
  return { current: leads, target, ratio: Math.min(1, leads / target) };
}

export function isOpenPipelineStage(stage: string): boolean {
  return stage !== "vinto" && stage !== "perso";
}

export function isTrattativaStage(stage: string): boolean {
  return stage === "contattato" || stage === "call" || stage === "preventivo";
}
