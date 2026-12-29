import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { fail, guard } from "@/lib/auth";
import { build, defaultProjects, defaultShop, defaultSite, Invalid, parsers, parseTexts, type ContentKey } from "@/lib/content-schema";
import { db, ensureContentTable, ensureHistoryTable } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Lecture directe (sans cache). En cas d'erreur, on ne renvoie surtout pas les fichiers d'origine :
// les enregistrer par-dessus effacerait vos modifications.
export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  try {
    const sql = db();
    await ensureContentTable(sql);
    const rows = await sql`SELECT key, value, updated_at::text AS version FROM portfolio_content`;
    const stored = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    const content = build(stored);
    return NextResponse.json({
      projects: content.projects,
      site: content.site,
      shop: content.shop,
      texts: parseTexts(stored.texts),
      versions: Object.fromEntries(rows.map((r) => [r.key, r.version])),
    });
  } catch (e) {
    console.error(e);
    return fail("Impossible de lire le contenu.", 500);
  }
}

export async function PUT(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  const key = body?.key as ContentKey;
  if (!Object.hasOwn(parsers, key)) return fail("Demande invalide.", 400);
  let value: unknown;
  try {
    value = parsers[key](body.value);
  } catch (e) {
    return fail(e instanceof Invalid ? e.message : "Contenu invalide.", 400);
  }
  try {
    const sql = db();
    await ensureContentTable(sql);
    const json = JSON.stringify(value);
    const base = typeof body.version === "string" ? body.version : null;
    await ensureHistoryTable(sql);
    // La version remplacée est gardée pour pouvoir la restaurer.
    const [before] = await sql`SELECT value FROM portfolio_content WHERE key = ${key}`;
    const previous = JSON.stringify(before?.value ?? { projects: defaultProjects, site: defaultSite, texts: { fr: {}, en: {} }, products: defaultShop }[key]);
    // La version évite d'écraser une modification faite entre-temps sur un autre appareil.
    const rows = base
      ? await sql`UPDATE portfolio_content SET value = ${json}::jsonb, updated_at = now() WHERE key = ${key} AND updated_at::text = ${base} RETURNING updated_at::text AS version`
      : await sql`INSERT INTO portfolio_content (key, value) VALUES (${key}, ${json}::jsonb) ON CONFLICT (key) DO NOTHING RETURNING updated_at::text AS version`;
    if (!rows.length) return fail("Ce contenu a changé sur un autre appareil. Actualisez la page puis recommencez.", 409);
    await sql`INSERT INTO portfolio_history (key, value) VALUES (${key}, ${previous}::jsonb)`;
    await sql`DELETE FROM portfolio_history WHERE key = ${key} AND id NOT IN (SELECT id FROM portfolio_history WHERE key = ${key} ORDER BY id DESC LIMIT 30)`;
    revalidateTag("content");
    revalidatePath("/", "layout");
    return NextResponse.json({ value, version: rows[0].version });
  } catch (e) {
    console.error(e);
    return fail("Enregistrement impossible.", 500);
  }
}
