import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureMessagesTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    const sql = db();
    await ensureMessagesTable(sql);
    const items = await sql`SELECT id::int AS id, name, contact, message, read, archived, created_at FROM portfolio_messages ORDER BY created_at DESC LIMIT 500`;
    return NextResponse.json({ items });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire les messages.", 500);
  }
}

export async function PATCH(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return fail("Demande invalide.", 400);
  try {
    const sql = db();
    if (typeof body.read === "boolean") await sql`UPDATE portfolio_messages SET read = ${body.read} WHERE id = ${id}`;
    if (typeof body.archived === "boolean") await sql`UPDATE portfolio_messages SET archived = ${body.archived} WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Modification impossible.", 500);
  }
}

export async function DELETE(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return fail("Demande invalide.", 400);
  try {
    await db()`DELETE FROM portfolio_messages WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Suppression impossible.", 500);
  }
}
