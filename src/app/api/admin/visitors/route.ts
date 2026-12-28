import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureSiteStatsTable, ensureStatsTable } from "@/lib/db";
import { trackedSites } from "@/data/sites";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Row = { site: string; day: string; kind: string; count: number };
type Day = { day: string; visitors: number | null; visits: number; views: number };

// Visiteurs, visites et pages vues par site et par jour. Uniquement ce qui a été compté.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    const sql = db();
    await ensureStatsTable(sql);
    await ensureSiteStatsTable(sql);
    const [{ today }] = await sql`SELECT (now() AT TIME ZONE 'Africa/Kinshasa')::date::text AS today`;
    const rows = (await sql`
      SELECT 'portfolio' AS site, day::text AS day, kind, sum(count)::int AS count FROM portfolio_stats
        WHERE kind IN ('visit', 'view', 'visitor') AND day > (now() AT TIME ZONE 'Africa/Kinshasa')::date - 400 GROUP BY day, kind
      UNION ALL
      SELECT site, day::text AS day, kind, sum(count)::int AS count FROM portfolio_site_stats
        WHERE day > (now() AT TIME ZONE 'Africa/Kinshasa')::date - 400 GROUP BY site, day, kind`) as Row[];

    const sites = trackedSites.map((s) => {
      const mine = rows.filter((r) => r.site === s.id);
      // Les visiteurs ne sont comptés que depuis leur première ligne : avant, la valeur est inconnue.
      const visitorsSince = mine.filter((r) => r.kind === "visitor").map((r) => r.day).sort()[0] ?? null;
      const byDay = new Map<string, Day>();
      for (const r of mine) {
        const d = byDay.get(r.day) ?? { day: r.day, visitors: visitorsSince && r.day >= visitorsSince ? 0 : null, visits: 0, views: 0 };
        if (r.kind === "visitor") d.visitors = (d.visitors ?? 0) + r.count;
        else if (r.kind === "visit") d.visits += r.count;
        else d.views += r.count;
        byDay.set(r.day, d);
      }
      const days = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
      return { id: s.id, name: s.name, host: s.hosts[0], since: days[0]?.day ?? null, visitorsSince, days };
    });
    return NextResponse.json({ today, sites });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire les visiteurs.", 500);
  }
}
