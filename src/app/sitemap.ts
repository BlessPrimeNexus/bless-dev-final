import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }, { url: `${site.url}/confidentialite`, changeFrequency: "yearly", priority: 0.3 }, ...projects.map((p) => ({ url: `${site.url}/projets/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 }))];
}
