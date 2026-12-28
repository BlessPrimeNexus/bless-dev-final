import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { db, ensureMediaTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 1_500_000; // octets, après réduction dans le navigateur

// Le type est lu dans le fichier lui-même, pas dans ce que le navigateur annonce.
function sniff(b: Buffer) {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function POST(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const file = (await req.formData().catch(() => null))?.get("file");
  if (!(file instanceof Blob)) return fail("Aucune image reçue.", 400);
  if (file.size > MAX) return fail("Image trop lourde.", 413);
  const bytes = Buffer.from(await file.arrayBuffer());
  const mime = sniff(bytes);
  if (!mime) return fail("Format non pris en charge (JPG, PNG ou WebP).", 415);
  try {
    const sql = db();
    await ensureMediaTable(sql);
    const id = randomBytes(16).toString("hex");
    await sql`INSERT INTO portfolio_media (id, mime, data) VALUES (${id}, ${mime}, ${bytes.toString("base64")})`;
    return NextResponse.json({ src: `/api/media/${id}` });
  } catch (e) {
    console.error(e);
    return fail("Envoi de l'image impossible.", 500);
  }
}
