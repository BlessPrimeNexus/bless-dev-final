import { createHash } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PER_HOUR = 3; // envois acceptés par visiteur et par heure

function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquant");
  return neon(url);
}

// Lecture : uniquement les avis validés.
export async function GET() {
  try {
    const sql = db();
    const rows = await sql`SELECT id, name, message, rating, created_at, to_jsonb(comments)->>'reply' AS reply FROM comments WHERE approved = TRUE ORDER BY created_at DESC LIMIT 50`;
    return NextResponse.json({ items: rows });
  } catch {
    return NextResponse.json({ items: [] });
  }
}

// Empreinte de l'adresse IP : on ne stocke jamais l'adresse elle-même.
function visitorHash(req: Request) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnu";
  return createHash("sha256").update(`${process.env.DATABASE_URL}:${ip}`).digest("hex");
}

// Vrai si ce visiteur a dépassé la limite. La table est créée automatiquement.
async function tooMany(sql: ReturnType<typeof db>, hash: string) {
  await sql`CREATE TABLE IF NOT EXISTS comment_limits (ip_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`DELETE FROM comment_limits WHERE created_at < now() - INTERVAL '1 day'`;
  const rows = await sql`SELECT count(*)::int AS n FROM comment_limits WHERE ip_hash = ${hash} AND created_at > now() - INTERVAL '1 hour'`;
  if (Number(rows[0]?.n ?? 0) >= MAX_PER_HOUR) return true;
  await sql`INSERT INTO comment_limits (ip_hash) VALUES (${hash})`;
  return false;
}

// Écriture : l'avis attend la validation du propriétaire (approved = false).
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
    if (await tooMany(sql, visitorHash(req))) {
      return NextResponse.json({ error: "limit" }, { status: 429 });
    }
    await sql`INSERT INTO comments (name, message, rating, approved) VALUES (${name}, ${message}, ${rating}, FALSE)`;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
