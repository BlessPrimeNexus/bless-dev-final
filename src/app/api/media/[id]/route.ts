import { db } from "@/lib/db";

export const runtime = "nodejs";

// Images ajoutées depuis le tableau de bord. Une image ne change jamais : cache d'un an.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{32}$/.test(id)) return new Response(null, { status: 404 });
  try {
    const rows = await db()`SELECT mime, data FROM portfolio_media WHERE id = ${id}`;
    if (!rows.length) return new Response(null, { status: 404 });
    return new Response(new Uint8Array(Buffer.from(rows[0].data, "base64")), {
      headers: { "Content-Type": rows[0].mime, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
