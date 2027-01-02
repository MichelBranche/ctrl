"use client";

import { useAdminLocale } from "@/components/admin/locale-provider";
import { interpolate } from "@/lib/admin-i18n";
import type { SiteProjectFeatured } from "@/lib/site-projects-core";
import { useState, useTransition } from "react";

type Row = SiteProjectFeatured & { title: string; year: string; locked: boolean };

async function save(payload: { slug: string; featured: boolean; featuredOrder: number | null }) {
  const response = await fetch("/api/admin/site-projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({})) as { error?: string; project?: SiteProjectFeatured };
  if (!response.ok) return { error: data.error || "", status: response.status };
  return { ok: true as const, project: data.project };
}

export function ProjectsEditor({ rows: initial, dbOk }: { rows: Row[]; dbOk: boolean }) {
  const { t } = useAdminLocale();
  const copy = t.siteContent;
  const [rows, setRows] = useState(initial);
  const [message, setMessage] = useState<{ text: string; tone: "ok" | "error" } | null>(null);
  const [pending, start] = useTransition();

  const update = (slug: string, featured: boolean, featuredOrder: number | null) => {
    const previous = rows;
    setRows((list) => list.map((row) => (row.slug === slug ? { ...row, featured, featuredOrder } : row)));
    start(async () => {
      const result = await save({ slug, featured, featuredOrder });
      if ("error" in result) {
        setRows(previous);
        const text = result.status === 401 ? copy.session : result.status === 403 ? copy.forbidden : result.error || copy.genericError;
        setMessage({ text, tone: "error" });
        return;
      }
      setMessage({ text: interpolate(copy.projectSaved, { name: previous.find((row) => row.slug === slug)?.title ?? slug }), tone: "ok" });
    });
  };

  return (
    <section className="sc-panel">
      {!dbOk ? (
        <div className="sc-projects-lead">
          <p>{copy.dbDown}</p>
          <p>{copy.dbDownBody}</p>
        </div>
      ) : null}
      {message ? <p className={`sc-msg is-${message.tone}`} role="status">{message.text}</p> : null}
      <p className="sc-lead sc-projects-lead">{copy.projectsLead}</p>
      <ul className="sc-projects">
        {rows.map((row) => (
          <li key={row.slug} className="sc-project">
            <div>
              <p className="sc-project-title">{row.title}</p>
              <p className="sc-project-meta">{row.year || "—"} · {row.slug}</p>
            </div>
            <label className="sc-project-order">
              <span>{copy.featuredOrder}</span>
              <input
                type="number"
                min={0}
                max={99}
                value={row.featuredOrder ?? ""}
                disabled={!dbOk || pending || row.locked}
                onChange={(event) => {
                  const value = event.target.value === "" ? null : Number(event.target.value);
                  setRows((list) => list.map((item) => (item.slug === row.slug ? { ...item, featuredOrder: value } : item)));
                }}
                onBlur={(event) => {
                  const value = event.target.value === "" ? null : Number(event.target.value);
                  update(row.slug, row.featured, Number.isFinite(value as number) ? value : null);
                }}
              />
            </label>
            <label className="sc-project-flag">
              <input
                type="checkbox"
                checked={row.featured}
                disabled={!dbOk || pending || row.locked}
                onChange={(event) => update(row.slug, event.target.checked, row.featuredOrder)}
              />
              <span>{row.locked ? copy.featuredLocked : copy.featured}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
