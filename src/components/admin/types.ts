import type { Project } from "@/data/projects";
import type { ContentKey, Shop, SiteInfo, TextOverrides } from "@/lib/content-schema";

export type Review = { id: number; name: string; message: string; rating: number | null; approved: boolean; hidden: boolean; reply: string | null; created_at: string };
export type Message = { id: number; name: string; contact: string; message: string; read: boolean; archived: boolean; created_at: string };
export type Data = { projects: Project[]; site: SiteInfo; shop: Shop; texts: TextOverrides; versions: Partial<Record<ContentKey, string>> };
export type Version = { id: number; key: ContentKey; saved_at: string };
export type View = "accueil" | "messages" | "avis" | "applications" | "produits" | "textes" | "profil" | "historique" | "reglages" | "visiteurs";

export const reviewState = (r: Review) => (r.approved ? "published" : r.hidden ? "hidden" : "pending");
export const contentLabel: Record<ContentKey, string> = { projects: "Applications", texts: "Textes", site: "Contacts et photo", products: "Produits" };
export const go = (hash: string) => { window.location.hash = hash; };
