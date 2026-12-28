import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureCommentsHidden, ensureReplyColumn } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    const sql = db();
    await ensureCommentsHidden(sql);
    await ensureReplyColumn(sql);
    const items = await sql`SELECT id::int AS id, name, message, rating, approved, hidden, reply, created_at FROM comments ORDER BY created_at DESC LIMIT 300`;
    return NextResponse.json({ items });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire les avis.", 500);
  }
}

export async function PATCH(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const action = body?.action;
  if (!Number.isInteger(id) || (action !== "publish" && action !== "hide" && action !== "reply")) return fail("Demande invalide.", 400);
  try {
    const sql = db();
    if (action === "reply") {
      // Réponse vide : la réponse est retirée.
      const reply = String(body.reply ?? "").trim().slice(0, 600) || null;
      await ensureReplyColumn(sql);
      await sql`UPDATE comments SET reply = ${reply} WHERE id = ${id}`;
      return NextResponse.json({ ok: true });
    }
    await ensureCommentsHidden(sql);
    const publish = action === "publish";
    await sql`UPDATE comments SET approved = ${publish}, hidden = ${!publish} WHERE id = ${id}`;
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
    await db()`DELETE FROM comments WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Suppression impossible.", 500);
  }
}
