import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { site } from "@/data/site";
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getContent();
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }, { url: `${site.url}/confidentialite`, changeFrequency: "yearly", priority: 0.3 }, ...projects.map((p) => ({ url: `${site.url}/projets/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 }))];
}
