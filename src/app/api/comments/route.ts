import { NextResponse } from "next/server";
import { sameOrigin } from "@/lib/auth";
import { db } from "@/lib/db";
import { overLimit } from "@/lib/limits";
import { visitorHash } from "@/lib/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PER_HOUR = 3; // envois acceptés par visiteur et par heure
const MAX_TOTAL = 30; // et au total : un afflux automatisé ne remplit pas la base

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

// Écriture : l'avis attend la validation du propriétaire (approved = false).
export async function POST(req: Request) {
  // Un autre site ne peut pas faire envoyer des avis par le navigateur de ses visiteurs.
  if (!sameOrigin(req)) return NextResponse.json({ error: "refused" }, { status: 403 });
  const body = await req.json().catch(() => null);
  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Champ piège (invisible pour les visiteurs) : un robot le remplit, on fait semblant d'accepter.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Compté en caractères, comme la base : un emoji vaut un caractère (et n'est jamais coupé en deux).
  const name = Array.from(String(body.name ?? "").trim()).slice(0, 60);
  const message = Array.from(String(body.message ?? "").trim()).slice(0, 600);
  const rating = body.rating === null || body.rating === undefined || body.rating === 0 ? null : Number(body.rating);

  if (name.length < 2 || message.length < 5) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (rating !== null && !(Number.isInteger(rating) && rating >= 1 && rating <= 5)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const sql = db();
    if (await overLimit(sql, "comment", visitorHash(req), MAX_PER_HOUR, MAX_TOTAL)) {
      return NextResponse.json({ error: "limit" }, { status: 429 });
    }
    await sql`INSERT INTO comments (name, message, rating, approved) VALUES (${name.join("")}, ${message.join("")}, ${rating}, FALSE)`;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
