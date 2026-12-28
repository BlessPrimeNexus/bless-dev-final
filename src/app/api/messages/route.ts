import { NextResponse } from "next/server";
import { fail, sameOrigin } from "@/lib/auth";
import { db, ensureMessagesTable } from "@/lib/db";
import { visitorHash } from "@/lib/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PER_HOUR = 3;

// Formulaire de contact du site : le message arrive dans le tableau de bord.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("refused", 403);
  const body = await req.json().catch(() => null);
  if (!body) return fail("invalid", 400);
  // Champ piège (invisible) : un robot le remplit, on fait semblant d'accepter.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 60);
  const contact = String(body.contact ?? "").trim().slice(0, 120);
  const message = String(body.message ?? "").trim().slice(0, 2000);
  const isMail = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(contact);
  const isPhone = /^\+?[\d\s().-]+$/.test(contact) && contact.replace(/\D/g, "").length >= 8;
  if (name.length < 2 || message.length < 5 || !(isMail || isPhone)) return fail("invalid", 400);

  try {
    const sql = db();
    await sql`CREATE TABLE IF NOT EXISTS comment_limits (ip_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
    const hash = `m:${visitorHash(req)}`;
    await sql`DELETE FROM comment_limits WHERE created_at < now() - INTERVAL '1 day'`;
    const [row] = await sql`SELECT count(*)::int AS n FROM comment_limits WHERE ip_hash = ${hash} AND created_at > now() - INTERVAL '1 hour'`;
    if (row.n >= PER_HOUR) return fail("limit", 429);
    await sql`INSERT INTO comment_limits (ip_hash) VALUES (${hash})`;
    await ensureMessagesTable(sql);
    await sql`INSERT INTO portfolio_messages (name, contact, message) VALUES (${name}, ${contact}, ${message})`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("server", 500);
  }
}
