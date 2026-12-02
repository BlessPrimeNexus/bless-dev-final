import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquant");
  return neon(url);
}

// Lecture : uniquement les avis validés.
export async function GET() {
  try {
    const sql = db();
    const rows = await sql`SELECT id, name, message, rating, created_at FROM comments WHERE approved = TRUE ORDER BY created_at DESC LIMIT 50`;
    return NextResponse.json({ items: rows });
  } catch {
    return NextResponse.json({ items: [] });
  }
}

// Écriture : l'avis est publié immédiatement (approved = true).
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Champ piège (invisible pour les visiteurs) : un robot le remplit, on fait semblant d'accepter.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 60);
  const message = String(body.message ?? "").trim().slice(0, 600);
  const rating = body.rating === null || body.rating === undefined || body.rating === 0 ? null : Number(body.rating);

  if (name.length < 2 || message.length < 5) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (rating !== null && !(Number.isInteger(rating) && rating >= 1 && rating <= 5)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const sql = db();
    await sql`INSERT INTO comments (name, message, rating, approved) VALUES (${name}, ${message}, ${rating}, TRUE)`;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
