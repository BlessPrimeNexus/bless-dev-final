import "server-only";
import type { db } from "./db";

/**
 * Limite les envois publics (avis et messages) par visiteur et au total, sur une heure.
 * L'envoi est inscrit avant d'être compté : des envois simultanés ne contournent pas la limite.
 */
export async function overLimit(sql: ReturnType<typeof db>, kind: "comment" | "message", visitor: string, perVisitor: number, total: number) {
  const isMessage = kind === "message";
  const key = isMessage ? `m:${visitor}` : visitor;
  await sql`CREATE TABLE IF NOT EXISTS comment_limits (ip_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`DELETE FROM comment_limits WHERE created_at < now() - INTERVAL '1 day'`;
  const [row] = await sql`INSERT INTO comment_limits (ip_hash) VALUES (${key}) RETURNING created_at::text AS at`;
  const [n] = await sql`SELECT count(*) FILTER (WHERE ip_hash = ${key})::int AS mine, count(*)::int AS everyone FROM comment_limits WHERE created_at > now() - INTERVAL '1 hour' AND (ip_hash LIKE 'm:%') = ${isMessage}`;
  if (n.mine <= perVisitor && n.everyone <= total) return false;
  // Un refus ne compte pas : sinon chaque nouvel essai prolongerait le blocage.
  await sql`DELETE FROM comment_limits WHERE ip_hash = ${key} AND created_at = ${row.at}::timestamptz`;
  return true;
}
