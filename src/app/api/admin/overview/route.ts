import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureStatsTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Chiffres de visites : uniquement ce qui a réellement été compté.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const asked = Number(new URL(req.url).searchParams.get("days"));
  const days = [7, 30, 90].includes(asked) ? asked : 30;
  try {
    const sql = db();
    await ensureStatsTable(sql);
    const [bounds] = await sql`SELECT (now() AT TIME ZONE 'Africa/Kinshasa')::date::text AS today, ((now() AT TIME ZONE 'Africa/Kinshasa')::date - ${days - 1}::int)::text AS start, ((now() AT TIME ZONE 'Africa/Kinshasa')::date - ${2 * days - 1}::int)::text AS before, min(day)::text AS first FROM portfolio_stats`;
    const rows = await sql`SELECT day::text AS day, kind, name, source, device, count::int AS count FROM portfolio_stats WHERE day >= ${bounds.before}::date`;

    const series: { day: string; visits: number; views: number }[] = [];
    for (let i = days - 1; i >= 0; i--) series.push({ day: new Date(Date.parse(bounds.today) - i * 864e5).toISOString().slice(0, 10), visits: 0, views: 0 });
    const byDay = new Map(series.map((d) => [d.day, d]));
    const sum = () => new Map<string, number>();
    const pages = sum(), sources = sum(), devices = sum(), clicks = sum();
    const add = (m: Map<string, number>, k: string, n: number) => m.set(k, (m.get(k) ?? 0) + n);
    let previousVisits = 0;

    for (const r of rows) {
      if (r.day < bounds.start) {
        if (r.kind === "visit") previousVisits += r.count;
        continue;
      }
      const d = byDay.get(r.day);
      if (r.kind === "visit") {
        if (d) d.visits += r.count;
        add(sources, r.source, r.count);
        add(devices, r.device, r.count);
      } else if (r.kind === "view") {
        if (d) d.views += r.count;
        add(pages, r.name, r.count);
      } else if (r.kind === "click") add(clicks, r.name, r.count);
    }
    const top = (m: Map<string, number>) => [...m].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8);
    return NextResponse.json({ days, series, previousVisits, hasPrevious: !!bounds.first && bounds.first < bounds.start, since: bounds.first, pages: top(pages), sources: top(sources), devices: top(devices), clicks: top(clicks) });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire les statistiques.", 500);
  }
}
