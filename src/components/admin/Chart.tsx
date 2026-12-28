"use client";
import { useState } from "react";

const short = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

// Visites par jour. Une seule série : le titre la nomme. Toucher une barre affiche le jour.
export function VisitsChart({ series, selected, onSelect, name = short, unit = "visites" }: { series: { day: string; visits: number }[]; selected: number | null; onSelect: (i: number | null) => void; name?: (day: string) => string; unit?: string }) {
  const max = Math.max(1, ...series.map((d) => d.visits));
  const top = max <= 4 ? 4 : Math.ceil(max / 4) * 4;
  return (
    <div>
      <div className="relative h-[132px]">
        {[0, 0.5, 1].map((f) => (
          <div key={f} className="pointer-events-none absolute inset-x-0 flex items-center" style={{ bottom: `${f * 100}%`, height: 0 }}>
            <span className="h-px flex-1 bg-[var(--panel-line)]" />
            {f > 0 && <span className="a-num w-7 text-right text-[10px] text-[var(--panel-muted)]">{Math.round(top * f)}</span>}
          </div>
        ))}
        <div className="absolute inset-y-0 left-0 right-8 flex items-end" style={{ gap: series.length > 45 ? 1 : 2 }} onMouseLeave={() => onSelect(null)}>
          {series.map((d, i) => (
            <button key={d.day} type="button" aria-label={`${name(d.day)} : ${d.visits} ${unit}`}
              onMouseEnter={() => onSelect(i)} onClick={() => onSelect(selected === i ? null : i)} onFocus={() => onSelect(i)}
              className="flex h-full flex-1 items-end">
              <span className="block w-full rounded-t-[3px] bg-[var(--bar)] transition-opacity"
                style={{ height: d.visits ? `${Math.max(3, (d.visits / top) * 100)}%` : 0, opacity: selected === null || selected === i ? 1 : 0.4 }} />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-1.5 flex justify-between pr-8 text-[11px] text-[var(--panel-muted)]">
        <span>{series[0] && name(series[0].day)}</span>
        <span>{series.length > 1 && name(series[series.length - 1].day)}</span>
      </div>
    </div>
  );
}
export { short };
