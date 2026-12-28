import { db, ensureSiteStatsTable } from "@/lib/db";
import { trackedSites } from "@/data/sites";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const done = () => new Response(null, { status: 204 });

// Compte les visites des autres sites (script public/m.js). Rien n'identifie la personne :
// on ajoute 1 à des compteurs par jour, par site et par type d'appareil.
export async function POST(req: Request) {
  if (!process.env.DATABASE_URL) return done();
  const agent = req.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|slurp|preview|headless|lighthouse/i.test(agent)) return done();

  // Seuls les sites de la liste sont comptés.
  let host = "";
  try {
    host = new URL(req.headers.get("origin") ?? "").hostname;
  } catch {}
  const site = trackedSites.find((s) => s.id !== "portfolio" && s.hosts.includes(host));
  if (!site) return done();

  const body = await req.text().then((t) => JSON.parse(t.slice(0, 200))).catch(() => null);
  // Seul le premier passage du jour est compté (une ancienne copie de m.js pouvait envoyer plus).
  if (body?.visitor !== true) return done();
  const kinds = ["view", "visit", "visitor"];
  const device = /Mobi|Android|iPhone/i.test(agent) ? "mobile" : "ordinateur";

  try {
    const sql = db();
    await ensureSiteStatsTable(sql);
    for (const kind of kinds) {
      await sql`INSERT INTO portfolio_site_stats (day, site, kind, device, count) VALUES ((now() AT TIME ZONE 'Africa/Kinshasa')::date, ${site.id}, ${kind}, ${device}, 1)
        ON CONFLICT (day, site, kind, device) DO UPDATE SET count = portfolio_site_stats.count + 1`;
    }
  } catch (e) {
    console.error(e);
  }
  return done();
}
