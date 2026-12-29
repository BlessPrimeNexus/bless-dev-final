import "server-only";
import { unstable_cache } from "next/cache";
import { db, isMissingTable } from "./db";
import { build, type Content, type ContentKey } from "./content-schema";

type Stored = Partial<Record<ContentKey, unknown>>;

// Les erreurs ne sont pas mises en cache : on réessaie au prochain passage.
const readStored = unstable_cache(
  async (): Promise<Stored> => {
    const sql = db();
    try {
      const rows = await sql`SELECT key, value FROM portfolio_content`;
      return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Stored;
    } catch (e) {
      if (isMissingTable(e)) return {};
      throw e;
    }
  },
  ["portfolio-content"],
  { tags: ["content"], revalidate: 300 },
);

/** Contenu du site public. Ne lève jamais d'erreur : les fichiers du site servent de secours. */
export async function getContent(): Promise<Content> {
  let stored: Stored = {};
  if (process.env.DATABASE_URL) {
    try {
      stored = await readStored();
    } catch (e) {
      console.error("Base indisponible, fichiers du site utilisés", e);
    }
  }
  const content = build(stored);
  // Les applications et produits masqués ne sont jamais envoyés aux visiteurs.
  const { visible, items } = content.shop;
  return { ...content, projects: content.projects.filter((p) => !p.hidden), shop: { visible, items: visible ? items.filter((p) => !p.hidden) : [] } };
}
