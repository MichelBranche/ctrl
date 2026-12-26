/*
 * Region normalizer, sector mapping and coverage math for the CRM Italy map. No DB.
 *   node scripts/crm-coverage-test.mjs
 */
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const root = pathToFileURL(process.cwd() + "/").href;
registerHooks({
  resolve(spec, ctx, next) {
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
