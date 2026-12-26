/*
 * Region normalizer, sector mapping, coverage math, province breakdown, unmapped leads
 * and campaign focus for the CRM Italy map.
 *   node scripts/crm-coverage-test.mjs
 */
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const root = pathToFileURL(process.cwd() + "/").href;
registerHooks({
  resolve(spec, ctx, next) {
    if (spec === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (spec.startsWith("@/")) {
      const rel = spec.slice(2);
      const url = rel.endsWith(".json") ? new URL(rel, root) : new URL(rel + ".ts", root);
      return next(url.href, ctx);
    }
    return next(spec, ctx);
  },
});

const G = await import("../lib/italy-geo.ts");
const N = await import("../lib/italy-region-normalize.ts");

assert.equal(G.ISTAT.metadata.datasetId, "8_277_DF_DICA_ASIAUE1P_ENT_4");
assert.equal(G.ISTAT.metadata.year, 2024);
assert.equal(G.ISTAT.metadata.italyTotals.totale, 4639890);
assert.equal(G.ISTAT_REGIONS.length, 20);
assert.equal(G.ITALY_SVG_REGIONS.length, 20);
assert.equal(G.ITALY_SVG.viewBox, "0 0 600 777");
assert.equal(G.ISTAT_REGIONS.reduce((n, r) => n + r.businesses.totale, 0), 4639890);
for (const key of ["hospitality", "ristorazione", "edilizia", "commercio", "studi_servizi"]) {
  assert.equal(G.ISTAT_REGIONS.reduce((n, r) => n + r.businesses[key], 0), G.ISTAT.metadata.italyTotals[key], key);
}
assert.deepEqual(G.ITALY_SVG_REGIONS.map((r) => r.slug), G.ISTAT_REGIONS.map((r) => r.slug));
console.log("ok istat totals");

const cases = [
  [{ region: "Piemonte" }, "piemonte"],
  [{ region: "Valle d'Aosta" }, "valle-daosta"],
  [{ region: "Valle d’Aosta" }, "valle-daosta"],
  [{ region: "Valle daosta" }, "valle-daosta"],
  [{ region: "Trentino-Alto Adige" }, "trentino-alto-adige"],
  [{ region: "Friuli-Venezia Giulia" }, "friuli-venezia-giulia"],
  [{ region: "Emilia-Romagna" }, "emilia-romagna"],
  [{ region: "CN" }, "piemonte"],
  [{ region: "BZ" }, "trentino-alto-adige"],
  [{ city: "Torino" }, "piemonte"],
  [{ city: "Milano" }, "lombardia"],
  [{ city: "Aosta" }, "valle-daosta"],
  [{ city: "Bolzano" }, "trentino-alto-adige"],
  [{ city: "Alba" }, "piemonte"],
  [{ city: "Diano d'Alba" }, "piemonte"],
  [{ city: "Napoli" }, "campania"],
  [{ address: "Via Roma 12, 20121 Milano" }, "lombardia"],
  [{ address: "11100 Aosta" }, "valle-daosta"],
  [{ city: "Roma", country: "Italia" }, "lazio"],
  [{ city: "Paris", country: "Francia" }, null],
  [{ regione: "x" }, null],
];
for (const [place, slug] of cases) {
  const input = "regione" in place ? {} : place;
  assert.equal(N.normalizeItalyRegion(input), slug, JSON.stringify(place));
}
assert.equal(N.resolveRegionFilter("piemonte"), "piemonte");
assert.equal(N.resolveRegionFilter("Piemonte"), "piemonte");
assert.equal(N.regionFilterLabel("piemonte"), "Piemonte");
console.log("ok region normalize");

assert.equal(N.normalizeLeadSector("Hotel"), "hospitality");
assert.equal(N.normalizeLeadSector("Ristorazione"), "ristorazione");
assert.equal(N.normalizeLeadSector("Bar"), "ristorazione");
assert.equal(N.normalizeLeadSector("Edilizia"), "edilizia");
assert.equal(N.normalizeLeadSector("Ottica"), "commercio");
assert.equal(N.normalizeLeadSector("Studio legale"), "studi_servizi");
assert.equal(N.normalizeLeadSector("Cantina"), "commercio");
assert.equal(N.normalizeLeadSector(null, "Pizzeria Da Mario"), "ristorazione");
assert.equal(N.normalizeLeadSector("Fitness"), null);
console.log("ok sector normalize");

assert.equal(N.formatCoveragePct(0, 2344), "0%");
assert.equal(N.formatCoveragePct(1, 2344), "0,04%");
assert.notEqual(N.formatCoveragePct(1, 335713), "0%");
assert.equal(N.isWorkedStage("nuovo"), false);
assert.equal(N.isWorkedStage("contattato"), true);
assert.equal(N.isWorkedStage("perso"), true);
assert.equal(N.coverageRatio(2, 100), 0.02);
console.log("ok coverage math");

assert.equal(N.normalizeItalyProvince({ city: "Torino" }), "TO");
assert.equal(N.normalizeItalyProvince({ city: "Alba" }), "CN");
assert.equal(N.normalizeItalyProvince({ region: "CN" }), "CN");
assert.equal(N.normalizeItalyProvince({ address: "Via Roma 12, 20121 Milano" }), "MI");
assert.equal(N.normalizeItalyProvince({ region: "Piemonte" }), null);
assert.equal(N.normalizeItalyProvince({ city: "Paris", country: "Francia" }), null);
assert.equal(N.resolveProvinceFilter("to"), "TO");
assert.equal(N.provinceFilterLabel("CN"), "CN · Cuneo");
assert.equal(N.isUnassignedRegionFilter("unassigned"), true);
assert.equal(N.isUnassignedRegionFilter("Senza regione"), true);
assert.equal(N.regionFilterLabel("unassigned"), "Senza regione");
assert.equal(N.resolveRegionFilter("unassigned"), null);
for (const region of G.ISTAT_REGIONS) {
  for (const code of region.provinces) {
    assert.ok(G.PROVINCE_LABEL[code], `missing province label ${code}`);
    assert.equal(G.regionSlugForProvince(code), region.slug);
  }
}
assert.deepEqual(G.provincesFor("piemonte"), ["TO", "VC", "NO", "CN", "AT", "AL", "BI", "VB"]);
console.log("ok province normalize");

const M = await import("../lib/crm-coverage-metrics.ts");
const sample = {
  slug: "piemonte", name: "Piemonte", leads: 10, worked: 4, nuovo: 6, trattativa: 3, vinti: 1, persi: 0,
  businesses: 1000, coverage: 0.01, workedShare: 0.4, pipelineEur: 8200, provinces: [], unplacedProvince: 0,
};
assert.equal(M.regionMetricValue(sample, "copertura"), 0.01);
assert.equal(M.regionMetricValue(sample, "lavorati"), 0.4);
assert.equal(M.regionMetricValue(sample, "pipeline"), 8200);
assert.equal(M.formatMetricValue(sample, "lavorati"), "40%");
assert.equal(M.isTrattativaStage("call"), true);
assert.equal(M.isTrattativaStage("nuovo"), false);
assert.deepEqual(M.campaignProgress(62, 150), { current: 62, target: 150, ratio: 62 / 150 });
assert.deepEqual(M.campaignProgress(10, null), { current: 10, target: null, ratio: null });
assert.equal(M.campaignProgress(200, 150).ratio, 1);
console.log("ok map metrics");

import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "ctrl-coverage-"));
process.env.TURSO_DATABASE_URL = pathToFileURL(join(dir, "t.db")).href;
delete process.env.TURSO_AUTH_TOKEN;
const { db } = await import("../lib/db.ts");
const Mig = await import("../lib/migrate.ts");
await Mig.ensureTeamSchema();
await Mig.ensureCrmSchema();
await db().execute(`INSERT INTO crm_contacts (id, business_name, type, city, region, stage, source, value_eur)
  VALUES ('c1', 'Ottica Torino', 'Ottica', 'Torino', 'Piemonte', 'nuovo', 'manuale', NULL)`);
await db().execute(`INSERT INTO crm_contacts (id, business_name, type, city, region, stage, source, value_eur)
  VALUES ('c2', 'Hotel Alba', 'Hotel', 'Alba', 'CN', 'call', 'manuale', 2500)`);
await db().execute(`INSERT INTO crm_contacts (id, business_name, type, city, region, stage, source)
  VALUES ('c3', 'Senza luogo', 'Bar', NULL, NULL, 'nuovo', 'manuale')`);
await db().execute(`INSERT INTO crm_opportunities (id, contact_id, title, stage, value_eur, source, opened_at)
  VALUES ('o1', 'c2', 'Sito hotel', 'call', 4100, 'manuale', '2026-01-01T00:00:00Z')`);

const C = await import("../lib/crm-coverage.ts");
const snap = await C.crmCoverage("tutti");
const pie = snap.regions.find((r) => r.slug === "piemonte");
assert.equal(pie.leads, 2);
assert.equal(pie.nuovo, 1);
assert.equal(pie.trattativa, 1);
assert.equal(pie.worked, 1);
assert.equal(pie.pipelineEur, 4100);
assert.equal(pie.provinces.find((p) => p.code === "TO").leads, 1);
assert.equal(pie.provinces.find((p) => p.code === "CN").leads, 1);
assert.equal(pie.provinces.find((p) => p.code === "VB").leads, 0);
assert.equal(snap.unmapped, 1);
const unmapped = await C.matchingContactIds({ unmapped: true });
assert.deepEqual(unmapped, ["c3"]);
const cn = await C.matchingContactIds({ province: "CN" });
assert.deepEqual(cn, ["c2"]);
console.log("ok coverage snapshot");

const Camp = await import("../lib/crm-campaign.ts");
assert.deepEqual(await Camp.setCampaignFocus({ regionSlug: "piemonte", sector: "hospitality", active: true, targetLeads: 150, userId: "u1" }), { ok: true });
let rows = await Camp.listCampaignFocus();
assert.equal(rows.length, 1);
assert.equal(rows[0].regionSlug, "piemonte");
assert.equal(rows[0].targetLeads, 150);
const all = await C.crmCoverageAll();
const focus = Camp.campaignFocusFor(rows, all);
assert.equal(focus[0].leads, 1, "hospitality campaign counts Hotel Alba only");
assert.equal(M.campaignProgress(focus[0].leads, focus[0].targetLeads).ratio, 1 / 150);
await Camp.setCampaignFocus({ regionSlug: "piemonte", sector: "hospitality", active: true, targetLeads: 80, userId: "u1" });
rows = await Camp.listCampaignFocus();
assert.equal(rows[0].targetLeads, 80);
await Camp.setCampaignFocus({ regionSlug: "piemonte", sector: "hospitality", active: false, targetLeads: null, userId: "u1" });
assert.equal((await Camp.listCampaignFocus()).length, 0);
console.log("ok campaign focus");
rmSync(dir, { recursive: true, force: true });
