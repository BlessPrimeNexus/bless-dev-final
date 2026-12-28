import "server-only";
import { createHash } from "node:crypto";

/** Empreinte non lisible de l'adresse IP, pour limiter les envois : l'adresse n'est jamais enregistrée. */
export function visitorHash(req: Request) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnu";
  return createHash("sha256").update(`${process.env.DATABASE_URL}:${ip}`).digest("hex");
}
