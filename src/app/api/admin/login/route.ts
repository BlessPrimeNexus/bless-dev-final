import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { adminConfigured, checkPassword, COOKIE, cookieOptions, fail, MAX_AGE, newSession, sameOrigin } from "@/lib/auth";
import { db, ensureLoginTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PER_VISITOR = 5; // essais ratés par visiteur sur 15 minutes
const GLOBAL = 60; // essais ratés au total sur 15 minutes

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Requête refusée.", 403);
  if (!adminConfigured()) return fail("Le tableau de bord n'est pas encore activé.", 503);
  const body = await req.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnu";
  const hash = createHash("sha256").update(`${process.env.DATABASE_URL}:${ip}`).digest("hex");

  try {
    const sql = db();
    await ensureLoginTable(sql);
    await sql`DELETE FROM portfolio_login_attempts WHERE created_at < now() - INTERVAL '15 minutes'`;
    // L'essai est compté avant la vérification : des envois simultanés ne contournent pas la limite.
    await sql`INSERT INTO portfolio_login_attempts (ip_hash) VALUES (${hash})`;
    // Un même visiteur pèse au plus 6 essais dans le total : il ne peut pas bloquer le propriétaire à lui seul.
    const [n] = await sql`SELECT coalesce(sum(c) FILTER (WHERE ip_hash = ${hash}), 0)::int AS mine, coalesce(sum(least(c, ${PER_VISITOR + 1})), 0)::int AS total FROM (SELECT ip_hash, count(*) AS c FROM portfolio_login_attempts GROUP BY ip_hash) t`;
    if (n.mine > PER_VISITOR || n.total > GLOBAL) return fail("Trop d'essais. Réessayez dans 15 minutes.", 429);
    if (!checkPassword(password)) return fail("Mot de passe incorrect.", 401);
    await sql`DELETE FROM portfolio_login_attempts WHERE ip_hash = ${hash}`;
  } catch (e) {
    console.error(e);
    return fail("Base de données indisponible.", 500);
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, newSession(), { ...cookieOptions, maxAge: MAX_AGE });
  return res;
}
