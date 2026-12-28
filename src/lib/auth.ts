import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const COOKIE = "bd_admin";
export const MAX_AGE = 7 * 24 * 3600; // 7 jours
export const MIN_PASSWORD = 10;

/** Sans mot de passe assez long dans les variables d'environnement, rien n'est ouvert. */
export function adminConfigured() {
  return password().length >= MIN_PASSWORD;
}

// Les espaces collés par erreur au début ou à la fin sont ignorés.
const password = () => (process.env.ADMIN_PASSWORD ?? "").trim();
const sha = (s: string) => createHash("sha256").update(s).digest();
// Changer le mot de passe déconnecte toutes les sessions ouvertes.
const sessionKey = () => sha(`bd-admin|${password()}|${process.env.DATABASE_URL ?? ""}`);
const mac = (payload: string) => createHmac("sha256", sessionKey()).update(payload).digest("base64url");

export function checkPassword(input: string) {
  return adminConfigured() && timingSafeEqual(sha(input.trim()), sha(password()));
}

export function newSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${exp}.${mac(exp)}`;
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!adminConfigured() || !token) return false;
  const [exp, signature] = token.split(".");
  if (!exp || !signature) return false;
  return timingSafeEqual(sha(signature), sha(mac(exp))) && Number(exp) > Date.now() / 1000;
}

/** Refuse les requêtes d'écriture venues d'un autre site. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export const cookieOptions = { httpOnly: true, sameSite: "strict" as const, secure: process.env.NODE_ENV === "production", path: "/" };

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** À appeler au début de chaque route du tableau de bord. */
export async function guard(req: Request) {
  if (!(await isAdmin())) return fail("Session expirée : reconnectez-vous.", 401);
  if (req.method !== "GET" && !sameOrigin(req)) return fail("Requête refusée.", 403);
  return null;
}
