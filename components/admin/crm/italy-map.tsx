"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { CrmTip } from "@/components/admin/crm/crm-ui";
import type { CoverageSnapshot, RegionCoverage } from "@/lib/crm-coverage-types";
import {
  COVERAGE_SECTORS, ISTAT, ISTAT_ATECO_CAPTION, ISTAT_SOURCE_LABEL, ITALY_SVG, ITALY_SVG_REGIONS,
  SECTOR_LABEL, type CoverageSector,
} from "@/lib/italy-geo";
import { formatCoveragePct, formatInt, formatSharePct } from "@/lib/italy-region-normalize";
import { RUBRICA, rubricaSearch, parseRubricaQuery } from "@/lib/crm-nav";

const LEVELS = 6;

function fillFor(coverage: number, max: number): string {
  if (coverage <= 0 || max <= 0) return "var(--im-empty)";
  const t = Math.min(1, coverage / max);
  const step = Math.max(1, Math.ceil(t * (LEVELS - 1)));
  return `var(--im-l${step})`;
}

function hrefFor(slug: string, sector: CoverageSector): string {
  const q = parseRubricaQuery({});
  return `${RUBRICA}${rubricaSearch(q, { regione: slug, settore: sector === "tutti" ? "" : sector })}`;
}

function TipBody({ row, sector }: { row: RegionCoverage; sector: CoverageSector }) {
  return (
    <div className="im-tip-body">
      <p className="im-tip-name">{row.name}</p>
      <dl>
        <div><dt>Copertura</dt><dd className="im-num">{formatCoveragePct(row.leads, row.businesses)}</dd></div>
        <div><dt>Lead nel CRM</dt><dd className="im-num">{formatInt(row.leads)}</dd></div>
        <div><dt>Imprese attive ISTAT</dt><dd className="im-num">{formatInt(row.businesses)}</dd></div>
        <div><dt>Contattati / lavorati</dt><dd className="im-num">{formatSharePct(row.worked, row.leads)}</dd></div>
      </dl>
      <p className="im-tip-sector">{SECTOR_LABEL[sector]} · {formatInt(row.worked)} {row.worked === 1 ? "lavorato" : "lavorati"} su {formatInt(row.leads)} lead</p>
    </div>
  );
}

export function ItalyCoverageMap({ data }: { data: Record<CoverageSector, CoverageSnapshot> }) {
  const [sector, setSector] = useState<CoverageSector>("tutti");
  const [active, setActive] = useState<string | null>(null);
  const touch = useRef(false);
  const snap = data[sector];
  const bySlug = useMemo(() => new Map(snap.regions.map((r) => [r.slug, r])), [snap]);
  const max = Math.max(0, ...snap.regions.map((r) => r.coverage));
  const activeRow = active ? bySlug.get(active) ?? null : null;

  return (
    <section className="im" aria-labelledby="im-h">
      <div className="im-head">
        <div>
          <h2 id="im-h">Copertura per regione <CrmTip text="Lead già in CRM rispetto alle imprese attive ISTAT ASIA-Imprese 2024, nella regione e nel settore scelti. Un clic apre la Rubrica filtrata." /></h2>
          <p className="im-lead">Mercato coperto sul totale ufficiale delle imprese attive, regione per regione.</p>
        </div>
        <p className="im-kpis">
          <span><b className="im-num">{formatInt(snap.leads)}</b> lead mappati</span>
          <span><b className="im-num">{formatCoveragePct(snap.leads, snap.businesses)}</b> sull’Italia</span>
        </p>
      </div>

      <div className="im-sectors" role="tablist" aria-label="Settore">
        {COVERAGE_SECTORS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={sector === id} className="im-sector" onClick={() => setSector(id)}>
            {SECTOR_LABEL[id]}
          </button>
        ))}
      </div>

      <div className="im-body">
        <div className="im-map-wrap">
          <svg className="im-map" viewBox={ITALY_SVG.viewBox} role="img" aria-label="Mappa delle 20 regioni italiane, colorata per copertura CRM">
            {ITALY_SVG_REGIONS.map((geo) => {
              const row = bySlug.get(geo.slug);
              const selected = active === geo.slug;
              return (
                <a
                  key={geo.slug}
                  href={hrefFor(geo.slug, sector)}
                  className="im-region"
                  tabIndex={0}
                  aria-label={`${geo.name}: copertura ${formatCoveragePct(row?.leads ?? 0, row?.businesses ?? 0)}, ${formatInt(row?.leads ?? 0)} lead`}
                  onMouseEnter={() => setActive(geo.slug)}
                  onMouseOver={() => setActive(geo.slug)}
                  onMouseLeave={() => setActive((cur) => (cur === geo.slug ? null : cur))}
                  onPointerEnter={() => setActive(geo.slug)}
                  onFocus={() => setActive(geo.slug)}
                  onBlur={() => setActive((cur) => (cur === geo.slug ? null : cur))}
                  onPointerDown={(e) => { touch.current = e.pointerType !== "mouse"; }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      window.location.assign(hrefFor(geo.slug, sector));
                    }
                  }}
                  onClick={(e) => {
                    if (!touch.current) return;
                    if (active !== geo.slug) { e.preventDefault(); setActive(geo.slug); }
                  }}
                >
                  <path d={geo.path} fill={fillFor(row?.coverage ?? 0, max)} data-active={selected ? "" : undefined} />
                </a>
              );
            })}
          </svg>
          {activeRow ? (
            <div className="im-tip" role="status">
              <TipBody row={activeRow} sector={sector} />
              <Link className="im-tip-go" href={hrefFor(activeRow.slug, sector) as Route}>Apri in Rubrica</Link>
            </div>
          ) : (
            <p className="im-hint">Passa su una regione, o toccala, per vedere copertura, lead e imprese ISTAT.</p>
          )}
        </div>

        <aside className="im-side">
          <p className="im-side-kicker">{SECTOR_LABEL[sector]}</p>
          {activeRow ? <TipBody row={activeRow} sector={sector} /> : (
            <p className="im-side-empty">Scegli una regione sulla mappa. Il colore segue la copertura: più arancio, più lead rispetto alle imprese attive.</p>
          )}
          <div className="im-legend" aria-label="Scala di copertura">
            <span>Meno</span>
            <ol>
              <li style={{ background: "var(--im-empty)" }} />
              {Array.from({ length: LEVELS - 1 }, (_, i) => <li key={i} style={{ background: `var(--im-l${i + 1})` }} />)}
            </ol>
            <span>Più</span>
          </div>
          <p className="im-source">
            Fonte: {ISTAT_SOURCE_LABEL}
            <span>{ISTAT.metadata.datasetId}</span>
            <span>{ISTAT_ATECO_CAPTION}</span>
          </p>
          {snap.unmapped ? <p className="im-note">{formatInt(snap.unmapped)} lead senza regione riconoscibile restano fuori dalla mappa.</p> : null}
        </aside>
      </div>
    </section>
  );
}
