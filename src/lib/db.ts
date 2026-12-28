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
export async function ensureHistoryTable(sql: ReturnType<typeof db>) {
  await sql`CREATE TABLE IF NOT EXISTS portfolio_history (id BIGSERIAL PRIMARY KEY, key TEXT NOT NULL, value JSONB NOT NULL, saved_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
}
export async function ensureMessagesTable(sql: ReturnType<typeof db>) {
  await sql`CREATE TABLE IF NOT EXISTS portfolio_messages (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, contact TEXT NOT NULL, message TEXT NOT NULL, read BOOLEAN NOT NULL DEFAULT FALSE, archived BOOLEAN NOT NULL DEFAULT FALSE, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
}
// Compteurs anonymes par jour : aucune adresse IP ni identifiant de visiteur.
export async function ensureStatsTable(sql: ReturnType<typeof db>) {
  // Deux premières visites simultanées peuvent se gêner à la création : on réessaie une fois.
  const create = () => sql`CREATE TABLE IF NOT EXISTS portfolio_stats (day DATE NOT NULL, kind TEXT NOT NULL, name TEXT NOT NULL, source TEXT NOT NULL, device TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, kind, name, source, device))`;
  await create().catch(create);
}
export async function ensureSiteStatsTable(sql: ReturnType<typeof db>) {
  // Deux premières visites simultanées peuvent se gêner à la création : on réessaie une fois.
  const create = () => sql`CREATE TABLE IF NOT EXISTS portfolio_site_stats (day DATE NOT NULL, site TEXT NOT NULL, kind TEXT NOT NULL, device TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, site, kind, device))`;
  await create().catch(create);
}
export async function ensureReplyColumn(sql: ReturnType<typeof db>) {
  await sql`ALTER TABLE comments ADD COLUMN IF NOT EXISTS reply TEXT`;
}
