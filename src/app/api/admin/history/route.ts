import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureHistoryTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Sans paramètre : la liste des versions. Avec ?id= : le contenu d'une version.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const id = new URL(req.url).searchParams.get("id");
  try {
    const sql = db();
    await ensureHistoryTable(sql);
    if (id !== null) {
      const [row] = await sql`SELECT key, value FROM portfolio_history WHERE id = ${Number(id) || 0}`;
      return row ? NextResponse.json(row) : fail("Version introuvable.", 404);
    }
    const items = await sql`SELECT id::int AS id, key, saved_at FROM portfolio_history ORDER BY id DESC LIMIT 60`;
    return NextResponse.json({ items });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire l'historique.", 500);
  }
}
