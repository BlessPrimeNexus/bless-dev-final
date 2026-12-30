import "server-only";
import { createHash } from "node:crypto";

// En IPv6, un seul abonné dispose d'un bloc /64 entier : on limite par bloc,
// sinon il suffit de changer d'adresse pour repartir de zéro.
function network(ip: string) {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [head, tail] = ip.split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const groups = tail === undefined ? start : [...start, ...Array<string>(Math.max(0, 8 - start.length - end.length)).fill("0"), ...end];
  return `${groups.slice(0, 4).map((g) => parseInt(g || "0", 16).toString(16)).join(":")}::/64`;
}

/** Empreinte non lisible de l'adresse IP, pour limiter les envois : l'adresse n'est jamais enregistrée. */
export function visitorHash(req: Request) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnu";
  return createHash("sha256").update(`${process.env.DATABASE_URL}:${network(ip)}`).digest("hex");
}
