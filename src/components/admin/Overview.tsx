"use client";
import { useCallback, useEffect, useState } from "react";
import { AppWindow, ChevronRight, Inbox, MessageSquareText, Plus, Star, CheckCircle2, History as HistoryIcon } from "lucide-react";
import { call } from "./api";
import { short, VisitsChart } from "./Chart";
import { Loading, Segmented, when } from "./ui";
import { contentLabel, go, reviewState, type Data, type Message, type Review, type Version } from "./types";

type Count = { name: string; count: number };
type Stats = { days: number; series: { day: string; visits: number; views: number }[]; previousVisits: number; hasPrevious: boolean; since: string | null; pages: Count[]; sources: Count[]; devices: Count[]; clicks: Count[] };

const clickName: Record<string, string> = { whatsapp: "WhatsApp", email: "E-mail", chaine: "Chaîne WhatsApp" };

function Bars({ items, label }: { items: Count[]; label: (name: string) => string }) {
  const max = Math.max(1, ...items.map((i) => i.count));
  return (
    <ul className="space-y-3 px-4 pb-4">
      {items.map((i) => (
        <li key={i.name}>
          <div className="flex justify-between gap-3 text-[13px]"><span className="truncate">{label(i.name)}</span><span className="a-num font-semibold">{i.count}</span></div>
          <div className="mt-1.5 h-[6px] rounded-full bg-[var(--soft)]"><div className="h-full rounded-full bg-accent" style={{ width: `${(i.count / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}

export function Overview({ data, reviews, messages, versions, active }: { data: Data | null; reviews: Review[] | null; messages: Message[] | null; versions: Version[] | null; active: boolean }) {
  const [days, setDays] = useState<"7" | "30" | "90">("30");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setStats(await call<Stats>(`/api/admin/overview?days=${days}`));
      setSelected(null);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [days]);
  // Les chiffres sont relus à chaque retour sur l'accueil.
  useEffect(() => { if (active) load(); }, [active, load]);

  const unread = messages?.filter((m) => !m.read && !m.archived).length ?? 0;
  const pending = reviews?.filter((r) => reviewState(r) === "pending").length ?? 0;
  const published = reviews?.filter((r) => reviewState(r) === "published") ?? [];
  const rated = published.filter((r) => r.rating);
  const average = rated.length ? (rated.reduce((s, r) => s + r.rating!, 0) / rated.length).toFixed(1).replace(".", ",") : "–";
  const online = data?.projects.filter((p) => !p.hidden).length;

  const visits = stats?.series.reduce((s, d) => s + d.visits, 0) ?? 0;
  const views = stats?.series.reduce((s, d) => s + d.views, 0) ?? 0;
  const clicks = stats?.clicks.reduce((s, c) => s + c.count, 0) ?? 0;
  const day = selected !== null ? stats?.series[selected] : undefined;
  const delta = stats?.hasPrevious && stats.previousVisits > 0 ? Math.round(((visits - stats.previousVisits) / stats.previousVisits) * 100) : null;

  const appName = (slug: string) => data?.projects.find((p) => p.slug === slug)?.name ?? slug;
  const pageName = (path: string) => (path === "/" ? "Accueil" : path === "/confidentialite" ? "Confidentialité" : appName(path.replace("/projets/", "")));

  const activity = [
    ...(messages ?? []).slice(0, 6).map((m) => ({ id: `m${m.id}`, at: m.created_at, icon: Inbox, text: `Message de ${m.name}`, to: "messages" })),
    ...(reviews ?? []).slice(0, 6).map((r) => ({ id: `r${r.id}`, at: r.created_at, icon: MessageSquareText, text: `Avis de ${r.name}`, to: "avis" })),
    ...(versions ?? []).slice(0, 6).map((v) => ({ id: `v${v.id}`, at: v.saved_at, icon: HistoryIcon, text: `${contentLabel[v.key]} : modification enregistrée`, to: "historique" })),
  ].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 6);

  const todo = [
    { n: unread, icon: Inbox, text: unread > 1 ? "messages à lire" : "message à lire", to: "messages" },
    { n: pending, icon: MessageSquareText, text: pending > 1 ? "avis à valider" : "avis à valider", to: "avis" },
  ].filter((t) => t.n > 0);

  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-start">
      <div className="contents lg:block lg:space-y-4">
        <section className="order-1 overflow-hidden rounded-[24px] bg-[var(--panel)] p-5 text-[var(--panel-ink)]" aria-label="Visites">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] text-[var(--panel-muted)]">{day ? `Visites le ${short(day.day)}` : `Visites sur ${days} jours`}</p>
              <p className="a-title a-num mt-1 text-[56px] !leading-none">{day ? day.visits : stats ? visits : "…"}</p>
            </div>
            <div className="flex rounded-[10px] bg-white/10 p-0.5">
              {(["7", "30", "90"] as const).map((d) => (
                <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)} className={`min-h-[32px] rounded-[8px] px-2.5 text-[12px] font-semibold ${days === d ? "bg-[var(--panel-ink)] text-[#161e48]" : "text-[var(--panel-muted)]"}`}>{d} j</button>
              ))}
            </div>
          </div>
          <p className="mt-2 min-h-[18px] text-[12px] text-[var(--panel-muted)]">
            {day ? `${day.views} pages vues` : delta !== null ? `${delta >= 0 ? "+" : ""}${delta} % par rapport aux ${days} jours précédents` : ""}
          </p>
          {error ? (
            <div className="mt-4 text-[13px]"><p>{error}</p><button type="button" onClick={load} className="a-btn mt-3 !border-white/25">Réessayer</button></div>
          ) : !stats ? (
            <div className="mt-3 h-[150px] animate-pulse rounded-[12px] bg-white/10" />
          ) : visits === 0 ? (
            <p className="mt-4 rounded-[12px] border border-[var(--panel-line)] p-4 text-[13px] leading-[20px] text-[var(--panel-muted)]">Aucune visite comptée sur cette période. Seuls les visiteurs qui acceptent la bannière sont comptés, et vos propres visites sont ignorées.</p>
          ) : (
            <div className="mt-3"><VisitsChart series={stats.series} selected={selected} onSelect={setSelected} /></div>
          )}
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--panel-line)] pt-4">
            <div><dt className="text-[12px] text-[var(--panel-muted)]">Pages vues</dt><dd className="a-num text-[20px] font-bold">{views}</dd></div>
            <div><dt className="text-[12px] text-[var(--panel-muted)]">Clics vers vous et vos apps</dt><dd className="a-num text-[20px] font-bold">{clicks}</dd></div>
          </dl>
          {stats && visits > 0 && (
            <details className="mt-3 text-[12px]">
              <summary className="cursor-pointer text-[var(--panel-muted)]">Voir les chiffres par jour</summary>
              <table className="a-num mt-2 w-full">
                <thead><tr className="text-left text-[var(--panel-muted)]"><th className="py-1 font-medium">Jour</th><th className="text-right font-medium">Visites</th><th className="text-right font-medium">Pages vues</th></tr></thead>
                <tbody>{[...stats.series].reverse().filter((d) => d.views || d.visits).map((d) => <tr key={d.day} className="border-t border-[var(--panel-line)]"><td className="py-1">{short(d.day)}</td><td className="text-right">{d.visits}</td><td className="text-right">{d.views}</td></tr>)}</tbody>
              </table>
            </details>
          )}
        </section>

        {stats && (stats.pages.length > 0 || stats.clicks.length > 0) && (
          <div className="order-3 grid gap-4 sm:grid-cols-2 sm:items-start">
            {stats.pages.length > 0 && <section className="a-card"><h2 className="a-h2 px-4 py-3.5">Pages les plus vues</h2><Bars items={stats.pages} label={pageName} /></section>}
            {stats.sources.length > 0 && <section className="a-card"><h2 className="a-h2 px-4 py-3.5">Provenance</h2><Bars items={stats.sources} label={(n) => (n === "direct" ? "Accès direct" : n === "autre" ? "Autres sites" : n)} /></section>}
            {stats.clicks.length > 0 && <section className="a-card"><h2 className="a-h2 px-4 py-3.5">Clics</h2><Bars items={stats.clicks} label={(n) => (n.startsWith("app:") ? appName(n.slice(4)) : clickName[n] ?? n)} /></section>}
            {stats.devices.length > 0 && <section className="a-card"><h2 className="a-h2 px-4 py-3.5">Appareils</h2><Bars items={stats.devices} label={(n) => (n === "mobile" ? "Téléphone" : "Ordinateur")} /></section>}
          </div>
        )}
      </div>

      <div className="contents lg:block lg:space-y-4">
        <section className="a-card a-list order-2 overflow-hidden" aria-label="À traiter">
          <h2 className="a-h2 px-4 py-3.5">À traiter</h2>
          {todo.map((t) => (
            <button key={t.to} type="button" onClick={() => go(t.to)} className="a-row">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-accent/15 text-accent"><t.icon size={18} /></span>
              <span className="flex-1 text-[14px]"><b className="a-num">{t.n}</b> {t.text}</span>
              <ChevronRight size={18} className="text-muted" />
            </button>
          ))}
          {!todo.length && (
            <p className="a-row text-[14px] text-muted">{reviews && messages ? <><CheckCircle2 size={20} className="text-[var(--ok)]" />Tout est à jour.</> : "Chargement…"}</p>
          )}
        </section>

        <div className="order-2 grid grid-cols-3 gap-3">
          {[
            { label: "Note moyenne", value: average, icon: Star, to: "avis" },
            { label: "Avis publiés", value: reviews ? published.length : "…", icon: MessageSquareText, to: "avis" },
            { label: "Apps visibles", value: online ?? "…", icon: AppWindow, to: "applications" },
          ].map((s) => (
            <button key={s.label} type="button" onClick={() => go(s.to)} className="a-card p-3 text-left">
              <s.icon size={16} className="text-muted" />
              <span className="a-num mt-2 block text-[22px] font-bold leading-none">{s.value}</span>
              <span className="mt-1.5 block text-[12px] leading-[15px] text-muted">{s.label}</span>
            </button>
          ))}
        </div>

        <button type="button" onClick={() => go("applications/nouvelle")} className="a-btn a-primary order-2 w-full"><Plus size={17} />Ajouter une application</button>

        {activity.length > 0 && (
          <section className="a-card a-list order-4 overflow-hidden">
            <h2 className="a-h2 px-4 py-3.5">Activité récente</h2>
            {activity.map((a) => (
              <button key={a.id} type="button" onClick={() => go(a.to)} className="a-row !py-3">
                <a.icon size={16} className="shrink-0 text-muted" />
                <span className="min-w-0 flex-1 truncate text-[13px]">{a.text}</span>
                <span className="shrink-0 text-[12px] text-muted">{when(a.at)}</span>
              </button>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
