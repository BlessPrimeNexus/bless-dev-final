"use client";
import { useCallback, useEffect, useState } from "react";
import { Copy, Users } from "lucide-react";
import { call } from "./api";
import { VisitsChart } from "./Chart";
import { Empty, Loading, Segmented, type Notify } from "./ui";

type Day = { day: string; visitors: number | null; visits: number; views: number };
type Site = { id: string; name: string; host: string; since: string | null; visitorsSince: string | null; days: Day[] };
type Data = { today: string; sites: Site[] };
type By = "day" | "week" | "month";

const limit: Record<By, number> = { day: 30, week: 12, month: 12 };
const at = (day: string) => new Date(`${day}T12:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const fmt = (day: string, options: Intl.DateTimeFormatOptions) => at(day).toLocaleDateString("fr-FR", { timeZone: "UTC", ...options });
const shown = (n: number | null) => (n === null ? "–" : String(n));
const add = (a: number | null, b: number | null) => (a === null ? b : b === null ? a : a + b);

/** Premier jour de la période qui contient ce jour (semaines du lundi au dimanche). */
function startOf(day: string, by: By) {
  const d = at(day);
  if (by === "week") d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  if (by === "month") d.setUTCDate(1);
  return iso(d);
}
function previous(start: string, by: By) {
  const d = at(start);
  if (by === "month") d.setUTCMonth(d.getUTCMonth() - 1);
  else d.setUTCDate(d.getUTCDate() - (by === "week" ? 7 : 1));
  return iso(d);
}
const label = (start: string, by: By) =>
  by === "day" ? fmt(start, { weekday: "short", day: "numeric", month: "short" })
  : by === "week" ? `Sem. du ${fmt(start, { day: "numeric", month: "short" })}`
  : fmt(start, { month: "long", year: "numeric" });

/** Additionne les jours par période, depuis la première visite comptée : rien n'est inventé avant. */
function buckets(days: Day[], today: string, since: string | null, by: By) {
  if (!since) return [];
  const sums = new Map<string, Day>();
  for (const d of days) {
    const key = startOf(d.day, by);
    const s = sums.get(key) ?? { day: key, visitors: null, visits: 0, views: 0 };
    sums.set(key, { day: key, visitors: add(s.visitors, d.visitors), visits: s.visits + d.visits, views: s.views + d.views });
  }
  const out: Day[] = [];
  const first = startOf(since, by);
  for (let key = startOf(today, by); key >= first && out.length < limit[by]; key = previous(key, by)) {
    // Un jour sans visite après le début du comptage des visiteurs vaut 0 ; avant, on ne sait pas.
    out.push(sums.get(key) ?? { day: key, visitors: 0, visits: 0, views: 0 });
  }
  return out.reverse();
}

/** Plusieurs sites réunis : les chiffres de chaque jour s'additionnent. */
function together(sites: Site[]): Day[] {
  const byDay = new Map<string, Day>();
  for (const d of sites.flatMap((s) => s.days)) {
    const s = byDay.get(d.day);
    byDay.set(d.day, s ? { day: d.day, visitors: add(s.visitors, d.visitors), visits: s.visits + d.visits, views: s.views + d.views } : { ...d });
  }
  return [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
}

/** Visiteurs entre deux jours compris ; « – » si le comptage n'avait pas commencé. */
function total(days: Day[], since: string | null, from: string, to: string) {
  if (!since || to < since) return null;
  return days.filter((d) => d.day >= from && d.day <= to).reduce((s, d) => s + (d.visitors ?? 0), 0);
}
const ago = (today: string, n: number) => iso(new Date(at(today).getTime() - n * 864e5));

export function VisitorsPanel({ notify, active }: { notify: Notify; active: boolean }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [site, setSite] = useState("all");
  const [by, setBy] = useState<By>("day");
  const [selected, setSelected] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await call<Data>("/api/admin/visitors"));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);
  // Les chiffres sont relus à chaque ouverture de la page.
  useEffect(() => { if (active) load(); }, [active, load]);
  useEffect(() => { setSelected(null); }, [site, by]);

  if (!data) return <Loading error={error} retry={load} />;

  const { today, sites } = data;
  const current = sites.find((s) => s.id === site);
  const days = current ? current.days : together(sites);
  const earliest = (list: (string | null)[]) => list.filter(Boolean).sort()[0] ?? null;
  const since = current ? current.since : earliest(sites.map((s) => s.since));
  const visitorsSince = current ? current.visitorsSince : earliest(sites.map((s) => s.visitorsSince));
  const rows = buckets(days, today, since, by).map((r) => {
    // La période est entièrement antérieure au comptage des visiteurs : valeur inconnue.
    const end = by === "day" ? r.day : by === "week" ? iso(new Date(at(r.day).getTime() + 6 * 864e5)) : `${r.day.slice(0, 7)}-31`;
    return !visitorsSince || end < visitorsSince ? { ...r, visitors: null } : r;
  });
  const chosen = selected !== null ? rows[selected] : rows[rows.length - 1];

  const tiles = [
    ["Aujourd'hui", total(days, visitorsSince, today, today)],
    ["Hier", total(days, visitorsSince, ago(today, 1), ago(today, 1))],
    ["7 derniers jours", total(days, visitorsSince, ago(today, 6), today)],
    ["30 derniers jours", total(days, visitorsSince, ago(today, 29), today)],
  ] as const;

  const snippet = typeof window === "undefined" ? "" : `<script defer src="${window.location.origin}/m.js"></script>`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      notify("Code copié");
    } catch {
      notify("Copie impossible : appuyez longtemps sur le code", true);
    }
  };

  return (
    <div className="space-y-4">
      {error && <p className="text-[13px] text-[var(--bad)]">{error}</p>}

      <div role="group" aria-label="Site" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
        {[{ id: "all", name: "Tous les sites", since: earliest(sites.map((s) => s.since)) }, ...sites].map((s) => (
          <button key={s.id} type="button" aria-pressed={site === s.id} onClick={() => setSite(s.id)}
            className={`flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold ${site === s.id ? "border-transparent bg-[var(--panel)] text-[var(--panel-ink)]" : "border-line bg-card"}`}>
            {s.id !== "all" && <span aria-hidden className={`h-[7px] w-[7px] rounded-full ${s.since ? "bg-[var(--ok)]" : "bg-[var(--muted)] opacity-40"}`} />}
            {s.name}
          </button>
        ))}
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map(([text, n]) => (
          <div key={text} className="a-card p-4">
            <dt className="text-[12px] text-muted">{text}</dt>
            <dd className="a-num mt-1 text-[28px] font-bold leading-none">{shown(n)}</dd>
          </div>
        ))}
      </dl>

      {!since ? (
        <div className="a-card">
          <Empty icon={<Users size={22} />} title={current && current.id !== "portfolio" ? `${current.name} n'est pas encore branché` : "Aucune visite comptée"}>
            {current && current.id !== "portfolio" ? "Aucune visite reçue. Ajoutez le code ci-dessous sur ce site." : "Les chiffres apparaissent dès la première visite."}
          </Empty>
        </div>
      ) : (
        <>
          <Segmented<By> label="Regrouper" value={by} onChange={setBy} options={[["day", "Jour"], ["week", "Semaine"], ["month", "Mois"]]} />

          <section className="rounded-[24px] bg-[var(--panel)] p-5 text-[var(--panel-ink)]" aria-label="Visiteurs">
            <p className="text-[13px] text-[var(--panel-muted)] first-letter:uppercase">{chosen ? `Visiteurs · ${label(chosen.day, by)}` : "Visiteurs"}</p>
            <p className="a-title a-num mb-4 mt-1 text-[48px] !leading-none">{shown(chosen?.visitors ?? null)}</p>
            <VisitsChart series={rows.map((r) => ({ day: r.day, visits: r.visitors ?? 0 }))} selected={selected} onSelect={setSelected} name={(d) => label(d, by)} unit="visiteurs" />
          </section>

          <section className="a-card overflow-hidden">
            <table className="a-num w-full text-[13px]">
              <thead>
                <tr className="border-b border-line text-left text-[12px] text-muted">
                  <th className="py-3 pl-4 font-medium">{by === "day" ? "Jour" : by === "week" ? "Semaine" : "Mois"}</th>
                  <th className="py-3 text-right font-medium">Visiteurs</th>
                  <th className="py-3 text-right font-medium">Visites</th>
                  <th className="py-3 pr-4 text-right font-medium">Pages</th>
                </tr>
              </thead>
              <tbody>
                {[...rows].reverse().map((r) => (
                  <tr key={r.day} className="border-b border-line last:border-0">
                    <td className="py-2.5 pl-4 first-letter:uppercase">{label(r.day, by)}</td>
                    <td className="py-2.5 text-right text-[15px] font-bold">{shown(r.visitors)}</td>
                    <td className="py-2.5 text-right text-muted">{r.visits}</td>
                    <td className="py-2.5 pr-4 text-right text-muted">{r.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      {site === "all" && (
        <section className="a-card a-list overflow-hidden">
          <h2 className="a-h2 px-4 py-3.5">Par site</h2>
          {sites.map((s) => (
            <button key={s.id} type="button" onClick={() => { setSite(s.id); window.scrollTo(0, 0); }} className="a-row !py-3">
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold">{s.name}</span>
                <span className="block truncate text-[12px] text-muted">{s.since ? s.host : "Pas encore branché"}</span>
              </span>
              {s.since && (
                <>
                  <span className="a-num w-16 text-right"><b className="block text-[15px]">{shown(total(s.days, s.visitorsSince, today, today))}</b><span className="text-[11px] text-muted">auj.</span></span>
                  <span className="a-num w-16 text-right"><b className="block text-[15px]">{shown(total(s.days, s.visitorsSince, ago(today, 29), today))}</b><span className="text-[11px] text-muted">30 j</span></span>
                </>
              )}
            </button>
          ))}
        </section>
      )}

      {(site === "all" ? sites.some((s) => !s.since) : current && !current.since && current.id !== "portfolio") && (
        <section className="a-card p-4">
          <h2 className="a-h2">Brancher un site</h2>
          <p className="mt-1.5 text-[13px] leading-[20px] text-muted">Ajoutez cette ligne dans les pages du site, avant la fin de la balise head.</p>
          <code className="mt-3 block select-all rounded-[12px] bg-[var(--soft)] p-3 text-[12px] leading-[19px] [overflow-wrap:anywhere]">{snippet}</code>
          <button type="button" onClick={copy} className="a-btn a-ghost mt-3 w-full"><Copy size={16} />Copier le code</button>
          <p className="mt-3 text-[12px] leading-[18px] text-muted">Pour ne pas compter vos propres visites, ouvrez une fois chaque site avec ?moi=1 à la fin de son adresse.</p>
        </section>
      )}

      <p className="px-1 text-[12px] leading-[18px] text-muted">
        Un visiteur est un appareil compté une fois par jour. Sur une semaine ou un mois, les jours s'additionnent : revenir trois jours compte trois fois. « Tous les sites » additionne aussi les sites. Sur le portfolio, seuls ceux qui acceptent la bannière sont comptés.
        {visitorsSince && ` Visiteurs comptés depuis le ${fmt(visitorsSince, { day: "numeric", month: "long" })}.`}
      </p>
    </div>
  );
}
