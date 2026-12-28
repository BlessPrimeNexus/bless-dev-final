import { isAdmin, sameOrigin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { db, ensureStatsTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const done = () => new Response(null, { status: 204 });

// Mesure d'audience anonyme : appelée seulement si le visiteur a accepté.
// On ajoute 1 à un compteur du jour ; rien n'identifie la personne.
export async function POST(req: Request) {
  if (!sameOrigin(req) || !process.env.DATABASE_URL) return done();
  const agent = req.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|slurp|preview|headless|lighthouse/i.test(agent)) return done();
  if (await isAdmin()) return done(); // vos propres visites ne comptent pas

  const body = await req.json().catch(() => null);
  const kind = body?.kind;
  const name = typeof body?.name === "string" ? body.name.slice(0, 80) : "";
  if (kind !== "visit" && kind !== "view" && kind !== "click" && kind !== "visitor") return done();

  // Seuls les pages et boutons qui existent sont comptés.
  const slugs = new Set((await getContent()).projects.map((p) => p.slug));
  const known = kind === "click"
    ? ["whatsapp", "email", "chaine"].includes(name) || (name.startsWith("app:") && slugs.has(name.slice(4)))
    : name === "/" || name === "/confidentialite" || (name.startsWith("/projets/") && slugs.has(name.slice(9)));
  if (!known) return done();

  let source = "direct";
  try {
    const host = new URL(String(body.ref)).hostname.replace(/^www\./, "");
    if (/^[a-z0-9.-]{1,60}$/.test(host) && host !== new URL(req.headers.get("origin")!).hostname.replace(/^www\./, "")) source = host;
  } catch {}
  const device = /Mobi|Android|iPhone/i.test(agent) ? "mobile" : "ordinateur";

  try {
    const sql = db();
    await ensureStatsTable(sql);
    if (source !== "direct") {
      // Borne le nombre d'origines différentes par jour.
      const [n] = await sql`SELECT count(DISTINCT source)::int AS n, coalesce(bool_or(source = ${source}), false) AS seen FROM portfolio_stats WHERE day = (now() AT TIME ZONE 'Africa/Kinshasa')::date`;
      if (!n.seen && n.n >= 100) source = "autre";
    }
    await sql`INSERT INTO portfolio_stats (day, kind, name, source, device, count) VALUES ((now() AT TIME ZONE 'Africa/Kinshasa')::date, ${kind}, ${kind === "visitor" ? "*" : name}, ${kind === "visitor" ? "direct" : source}, ${device}, 1)
      ON CONFLICT (day, kind, name, source, device) DO UPDATE SET count = portfolio_stats.count + 1`;
  } catch (e) {
    console.error(e);
  }
  return done();
}
