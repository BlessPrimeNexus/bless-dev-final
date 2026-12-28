import { fail, guard } from "@/lib/auth";
import { db, isMissingTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Sauvegarde téléchargeable : contenu, avis, messages et statistiques.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    const sql = db();
    const read = async (query: Promise<unknown>) => {
      try {
        return await query;
      } catch (e) {
        if (isMissingTable(e)) return [];
        throw e;
      }
    };
    const backup = {
      date: new Date().toISOString(),
      content: await read(sql`SELECT key, value, updated_at FROM portfolio_content`),
      comments: await read(sql`SELECT * FROM comments ORDER BY created_at`),
      messages: await read(sql`SELECT * FROM portfolio_messages ORDER BY created_at`),
      stats: await read(sql`SELECT day::text AS day, kind, name, source, device, count FROM portfolio_stats ORDER BY day`),
      siteStats: await read(sql`SELECT day::text AS day, site, kind, device, count FROM portfolio_site_stats ORDER BY day`),
    };
    return new Response(JSON.stringify(backup, null, 2), {
      headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="portfolio-sauvegarde-${backup.date.slice(0, 10)}.json"`, "Cache-Control": "no-store" },
    });
  } catch (e) {
    console.error(e);
    return fail("Sauvegarde impossible.", 500);
  }
}
