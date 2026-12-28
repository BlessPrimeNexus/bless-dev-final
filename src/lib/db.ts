import "server-only";
import { neon } from "@neondatabase/serverless";

export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquant");
  return neon(url);
}

/** Vrai si l'erreur vient d'une table qui n'existe pas encore. */
export function isMissingTable(e: unknown) {
  return typeof e === "object" && e !== null && (e as { code?: string }).code === "42P01";
}

// Tables du tableau de bord : créées au premier usage, rien n'est jamais supprimé.
export async function ensureContentTable(sql: ReturnType<typeof db>) {
  await sql`CREATE TABLE IF NOT EXISTS portfolio_content (key TEXT PRIMARY KEY, value JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
}
export async function ensureMediaTable(sql: ReturnType<typeof db>) {
  await sql`CREATE TABLE IF NOT EXISTS portfolio_media (id TEXT PRIMARY KEY, mime TEXT NOT NULL, data TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
}
export async function ensureLoginTable(sql: ReturnType<typeof db>) {
  await sql`CREATE TABLE IF NOT EXISTS portfolio_login_attempts (ip_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
}
export async function ensureCommentsHidden(sql: ReturnType<typeof db>) {
  await sql`ALTER TABLE comments ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE`;
}
