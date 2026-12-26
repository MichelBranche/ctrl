"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { setCampaignFocusAction } from "@/app/admin/crm-campaign-actions";
import { CrmTip } from "@/components/admin/crm/crm-ui";
import type { CampaignFocus, CoverageSnapshot, MapMetric, RegionCoverage } from "@/lib/crm-coverage-types";
import { MAP_METRIC_LABEL, MAP_METRICS } from "@/lib/crm-coverage-types";
import { campaignProgress, formatMetricValue, regionMetricValue } from "@/lib/crm-coverage-metrics";
import {
  COVERAGE_SECTORS, ISTAT, ISTAT_ATECO_CAPTION, ISTAT_SOURCE_LABEL, ITALY_SVG, ITALY_SVG_REGIONS,
  SECTOR_LABEL, type CoverageSector, type ItalyRegionSlug,
} from "@/lib/italy-geo";
import { formatCoveragePct, formatEuro, formatInt, formatSharePct, UNASSIGNED_REGION } from "@/lib/italy-region-normalize";
import { PIPELINE, pipelineSearch, parsePipelineQuery, RADAR, radarSearch, parseRadarQuery, RUBRICA, rubricaSearch, parseRubricaQuery } from "@/lib/crm-nav";

const LEVELS = 6;

function fillFor(value: number, max: number): string {
  if (value <= 0 || max <= 0) return "var(--im-empty)";
  const t = Math.min(1, value / max);
  const step = Math.max(1, Math.ceil(t * (LEVELS - 1)));
  return `var(--im-l${step})`;
}

function rubricaHref(opts: { regione?: string; provincia?: string; settore: CoverageSector }): string {
  const q = parseRubricaQuery({});
  return `${RUBRICA}${rubricaSearch(q, {
    regione: opts.regione ?? "",
    provincia: opts.provincia ?? "",
    settore: opts.settore === "tutti" ? "" : opts.settore,
  })}`;
}

function pipelineHref(slug: string, sector: CoverageSector): string {
  return `${PIPELINE}${pipelineSearch(parsePipelineQuery({}), {
    tipo: "contatti",
    regione: slug,
    settore: sector === "tutti" ? "" : sector,
  })}`;
}

function radarHref(slug: string, name: string, sector: CoverageSector, founder: boolean): string {
  const q = parseRadarQuery({});
  const search = radarSearch(q, { regione: slug, settore: sector === "tutti" ? "" : sector });
  if (!founder) return `${RADAR}${search}`;
  const extra = new URLSearchParams(search.slice(1));
  extra.set("zona", name);
  extra.set("chiedi", "1");
  return `${RADAR}?${extra.toString()}`;
}

function TipBody({ row, sector, metric }: { row: RegionCoverage; sector: CoverageSector; metric: MapMetric }) {
  return (
    <div className="im-tip-body">
      <p className="im-tip-name">{row.name}</p>
      <dl>
        <div data-on={metric === "copertura" ? "" : undefined}><dt>Copertura ISTAT</dt><dd className="im-num">{formatCoveragePct(row.leads, row.businesses)}</dd></div>
        <div data-on={metric === "lavorati" ? "" : undefined}><dt>% Lavorati</dt><dd className="im-num">{formatSharePct(row.worked, row.leads)}</dd></div>
        <div data-on={metric === "pipeline" ? "" : undefined}><dt>Valore pipeline</dt><dd className="im-num">{formatEuro(row.pipelineEur)}</dd></div>
        <div><dt>Lead nel CRM</dt><dd className="im-num">{formatInt(row.leads)}</dd></div>
        <div><dt>Imprese attive ISTAT</dt><dd className="im-num">{formatInt(row.businesses)}</dd></div>
      </dl>
      <p className="im-tip-sector">{SECTOR_LABEL[sector]} · {formatInt(row.worked)} {row.worked === 1 ? "lavorato" : "lavorati"} su {formatInt(row.leads)} lead</p>
    </div>
  );
}

function RegionPanel({
  row, sector, founder, focus, onClose,
}: {
  row: RegionCoverage; sector: CoverageSector; founder: boolean; focus: CampaignFocus | null; onClose: () => void;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [target, setTarget] = useState(focus?.targetLeads ? String(focus.targetLeads) : "");
  const [error, setError] = useState("");
  const active = Boolean(focus);
  const progress = campaignProgress(focus?.leads ?? row.leads, focus?.targetLeads ?? null);

  const save = (nextActive: boolean) => {
    const parsed = target.trim() ? Number(target.trim()) : null;
    if (parsed !== null && (!Number.isInteger(parsed) || parsed < 1)) {
      setError("Il target deve essere un numero intero.");
      return;
    }
    setError("");
    start(async () => {
      const result = await setCampaignFocusAction({
        regionSlug: row.slug, sector, active: nextActive, targetLeads: parsed,
      }).catch(() => ({ error: "Salvataggio non riuscito. Riprova." }));
      if ("error" in result) { setError(result.error); return; }
      router.refresh();
    });
  };

  return (
    <div className="im-panel">
      <div className="im-panel-head">
        <div>
          <p className="im-side-kicker">{SECTOR_LABEL[sector]}</p>
          <h3>{row.name}</h3>
        </div>
        <button type="button" className="im-close" onClick={onClose} aria-label="Chiudi il dettaglio della regione">Chiudi</button>
      </div>

      <dl className="im-stats">
        <div><dt>Imprese attive ISTAT</dt><dd className="im-num">{formatInt(row.businesses)}</dd></div>
        <div><dt>Copertura</dt><dd className="im-num">{formatCoveragePct(row.leads, row.businesses)}</dd></div>
        <div><dt>Lead nel CRM</dt><dd className="im-num">{formatInt(row.leads)}</dd></div>
        <div><dt>Nuovi</dt><dd className="im-num">{formatInt(row.nuovo)}</dd></div>
        <div><dt>In trattativa</dt><dd className="im-num">{formatInt(row.trattativa)}</dd></div>
        <div><dt>Vinti</dt><dd className="im-num">{formatInt(row.vinti)}</dd></div>
        <div><dt>Persi</dt><dd className="im-num">{formatInt(row.persi)}</dd></div>
        <div><dt>% lavorati</dt><dd className="im-num">{formatSharePct(row.worked, row.leads)}</dd></div>
        <div><dt>Valore pipeline</dt><dd className="im-num">{formatEuro(row.pipelineEur)}</dd></div>
      </dl>

      <div className="im-actions">
        <Link className="im-btn" href={rubricaHref({ regione: row.slug, settore: sector }) as Route}>Apri Rubrica</Link>
        <Link className="im-btn" href={pipelineHref(row.slug, sector) as Route}>Apri Pipeline</Link>
        <Link className="im-btn im-btn-accent" href={radarHref(row.slug, row.name, sector, founder) as Route}>Cerca su Radar</Link>
      </div>

      <section className="im-focus" aria-labelledby="im-focus-h">
        <h4 id="im-focus-h">Regione focus</h4>
        <p className="im-focus-lead">{active ? "Questa regione è in campagna." : "Segna la regione come campagna attiva per il team."}</p>
        <label className="im-target">
          <span>Target lead <span className="im-optional">(facoltativo)</span></span>
          <input className="im-num" inputMode="numeric" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="es. 150" maxLength={6} />
        </label>
        {active && progress.target ? (
          <p className="im-progress-label im-num">{formatInt(progress.current)} / {formatInt(progress.target)}</p>
        ) : null}
        {error ? <p className="im-error" role="alert">{error}</p> : null}
        <div className="im-focus-actions">
          {active ? (
            <>
              <button type="button" className="im-btn" disabled={pending} onClick={() => save(true)}>Aggiorna target</button>
              <button type="button" className="im-btn" disabled={pending} onClick={() => save(false)}>Togli dalla campagna</button>
            </>
          ) : (
            <button type="button" className="im-btn im-btn-accent" disabled={pending} onClick={() => save(true)}>Segna in campagna</button>
          )}
        </div>
      </section>

      <section className="im-prov" aria-labelledby="im-prov-h">
        <h4 id="im-prov-h">Province</h4>
        <ul>
          {row.provinces.map((p) => (
            <li key={p.code}>
              <Link href={rubricaHref({ provincia: p.code, settore: sector }) as Route} className={p.leads ? undefined : "is-empty"}>
                <b>{p.code}</b>
                <span>{p.name}</span>
                <em className="im-num">{formatInt(p.leads)}</em>
              </Link>
            </li>
          ))}
        </ul>
        {row.unplacedProvince ? <p className="im-note">{formatInt(row.unplacedProvince)} lead in regione senza provincia riconoscibile.</p> : null}
      </section>
    </div>
  );
}

export function ItalyCoverageMap({
  data, campaigns, founder,
}: {
  data: Record<CoverageSector, CoverageSnapshot>;
  campaigns: CampaignFocus[];
  founder: boolean;
}) {
  const [sector, setSector] = useState<CoverageSector>("tutti");
  const [metric, setMetric] = useState<MapMetric>("copertura");
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const snap = data[sector];
  const bySlug = useMemo(() => new Map(snap.regions.map((r) => [r.slug, r])), [snap]);
  const max = Math.max(0, ...snap.regions.map((r) => regionMetricValue(r, metric)));
  const hoverRow = hover ? bySlug.get(hover) ?? null : null;
  const selectedRow = selected ? bySlug.get(selected) ?? null : null;
  const focusBySlug = useMemo(() => {
    const map = new Map<string, CampaignFocus>();
    for (const c of campaigns) {
      if (c.sector === sector || c.sector === "tutti") map.set(c.regionSlug, c);
    }
    return map;
  }, [campaigns, sector]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = (slug: string) => setSelected((cur) => (cur === slug ? null : slug));

  return (
    <section className="im" aria-labelledby="im-h">
      <div className="im-head">
        <div>
          <h2 id="im-h">Copertura per regione <CrmTip text="Lead già in CRM rispetto alle imprese attive ISTAT, alla quota lavorata o al valore di pipeline. Un clic apre il dettaglio della regione, senza lasciare la pagina." /></h2>
          <p className="im-lead">Sala operativa commerciale: scegli il settore, la metrica e una regione.</p>
        </div>
        <p className="im-kpis">
          <span><b className="im-num">{formatInt(snap.leads)}</b> lead mappati</span>
          <span><b className="im-num">{formatCoveragePct(snap.leads, snap.businesses)}</b> sull’Italia</span>
          <span><b className="im-num">{formatEuro(snap.pipelineEur)}</b> pipeline</span>
        </p>
      </div>

      <div className="im-toolbar">
        <div className="im-sectors" role="tablist" aria-label="Settore">
          {COVERAGE_SECTORS.map((id) => (
            <button key={id} type="button" role="tab" aria-selected={sector === id} className="im-sector" onClick={() => setSector(id)}>
              {SECTOR_LABEL[id]}
            </button>
          ))}
        </div>
        <div className="im-metrics" role="tablist" aria-label="Metrica della mappa">
          {MAP_METRICS.map((id) => (
            <button key={id} type="button" role="tab" aria-selected={metric === id} className="im-metric" onClick={() => setMetric(id)}>
              {MAP_METRIC_LABEL[id]}
            </button>
          ))}
        </div>
      </div>

      {campaigns.length ? (
        <div className="im-campaigns" aria-label="Focus attivi">
          <span>Focus attivi:</span>
          {campaigns.map((c) => {
            const p = campaignProgress(c.leads, c.targetLeads);
            return (
              <button key={c.id} type="button" className="im-campaign" onClick={() => { setSector(c.sector); setSelected(c.regionSlug); }}>
                <b>{c.regionName}</b>
                {c.sector !== "tutti" ? <i>{SECTOR_LABEL[c.sector]}</i> : null}
                <em className="im-num">{p.target ? `${formatInt(p.current)}/${formatInt(p.target)}` : formatInt(p.current)}</em>
                {p.ratio !== null ? <span className="im-bar" aria-hidden="true"><i style={{ width: `${Math.round(p.ratio * 100)}%` }} /></span> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="im-body" data-panel={selectedRow ? "open" : undefined}>
        <div className="im-map-wrap">
          <svg className="im-map" viewBox={ITALY_SVG.viewBox} role="img" aria-label={`Mappa delle 20 regioni italiane, colorata per ${MAP_METRIC_LABEL[metric]}`}>
            {ITALY_SVG_REGIONS.map((geo) => {
              const row = bySlug.get(geo.slug);
              const focused = focusBySlug.has(geo.slug);
              const isSelected = selected === geo.slug;
              const isHot = hover === geo.slug || isSelected;
              return (
                <g
                  key={geo.slug}
                  className="im-region"
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`${geo.name}: ${formatMetricValue(row ?? emptyRow(geo.slug as ItalyRegionSlug, geo.name), metric)}, ${formatInt(row?.leads ?? 0)} lead`}
                  onMouseEnter={() => setHover(geo.slug)}
                  onMouseLeave={() => setHover((cur) => (cur === geo.slug ? null : cur))}
                  onFocus={() => setHover(geo.slug)}
                  onBlur={() => setHover((cur) => (cur === geo.slug ? null : cur))}
                  onClick={() => toggle(geo.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(geo.slug); }
                  }}
                >
                  <path
                    d={geo.path}
                    fill={fillFor(regionMetricValue(row ?? emptyRow(geo.slug as ItalyRegionSlug, geo.name), metric), max)}
                    data-active={isHot ? "" : undefined}
                    data-selected={isSelected ? "" : undefined}
                    data-focus={focused ? "" : undefined}
                  />
                </g>
              );
            })}
          </svg>
          {hoverRow && hoverRow.slug !== selected ? (
            <div className="im-tip" role="status">
              <TipBody row={hoverRow} sector={sector} metric={metric} />
            </div>
          ) : selected ? null : (
            <p className="im-hint">Passa su una regione per i numeri, cliccala per aprire il dettaglio.</p>
          )}
        </div>

        <aside className="im-side">
          {selectedRow ? (
            <RegionPanel
              key={`${selectedRow.slug}:${focusBySlug.get(selectedRow.slug)?.id ?? ""}:${focusBySlug.get(selectedRow.slug)?.targetLeads ?? ""}`}
              row={selectedRow}
              sector={sector}
              founder={founder}
              focus={focusBySlug.get(selectedRow.slug) ?? campaigns.find((c) => c.regionSlug === selectedRow.slug) ?? null}
              onClose={() => setSelected(null)}
            />
          ) : (
            <>
              <p className="im-side-kicker">{MAP_METRIC_LABEL[metric]} · {SECTOR_LABEL[sector]}</p>
              {hoverRow ? <TipBody row={hoverRow} sector={sector} metric={metric} /> : (
                <p className="im-side-empty">Scegli una regione sulla mappa. Il colore segue {MAP_METRIC_LABEL[metric].toLowerCase()}: più arancio, valore più alto.</p>
              )}
            </>
          )}
          <div className="im-legend" aria-label={`Scala: ${MAP_METRIC_LABEL[metric]}`}>
            <span>Meno</span>
            <ol>
              <li style={{ background: "var(--im-empty)" }} />
              {Array.from({ length: LEVELS - 1 }, (_, i) => <li key={i} style={{ background: `var(--im-l${i + 1})` }} />)}
            </ol>
            <span>Più</span>
          </div>
          <p className="im-legend-metric">{MAP_METRIC_LABEL[metric]}</p>
          <p className="im-source">
            Fonte: {ISTAT_SOURCE_LABEL}
            <span>{ISTAT.metadata.datasetId}</span>
            <span>{ISTAT_ATECO_CAPTION}</span>
          </p>
          {snap.unmapped ? (
            <Link className="im-unmapped" href={rubricaHref({ regione: UNASSIGNED_REGION, settore: sector }) as Route}>
              {formatInt(snap.unmapped)} {snap.unmapped === 1 ? "lead senza regione" : "lead senza regione"}
            </Link>
          ) : null}
        </aside>
      </div>

      {selectedRow ? (
        <div className="im-drawer" role="dialog" aria-modal="true" aria-label={`Dettaglio ${selectedRow.name}`}>
          <button type="button" className="im-drawer-scrim" aria-label="Chiudi il dettaglio" onClick={() => setSelected(null)} />
          <div className="im-drawer-sheet">
            <RegionPanel
              key={`drawer:${selectedRow.slug}:${focusBySlug.get(selectedRow.slug)?.id ?? ""}:${focusBySlug.get(selectedRow.slug)?.targetLeads ?? ""}`}
              row={selectedRow}
              sector={sector}
              founder={founder}
              focus={focusBySlug.get(selectedRow.slug) ?? campaigns.find((c) => c.regionSlug === selectedRow.slug) ?? null}
              onClose={() => setSelected(null)}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}

function emptyRow(slug: ItalyRegionSlug, name: string): RegionCoverage {
  return {
    slug, name, leads: 0, worked: 0, nuovo: 0, trattativa: 0, vinti: 0, persi: 0, businesses: 0,
    coverage: 0, workedShare: 0, pipelineEur: 0, provinces: [], unplacedProvince: 0,
  };
}
