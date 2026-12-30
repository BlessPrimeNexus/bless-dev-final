import type { Metadata } from "next";
import { site } from "@/data/site";

// Aperçu de partage (WhatsApp, Facebook, LinkedIn, X…) propre à une page : sans lui, chaque page
// reprend le titre et l'adresse de l'accueil.
export const shareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Bless Dev — Software Engineer, Founder & Digital Creator" };

// Description courte, coupée entre deux mots.
export function summary(text: string, max = 180) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 30)).replace(/[\s,;:.]+$/, "")}…`;
}

export function pageShare(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", url: path, siteName: site.name, title, description, locale: "fr_FR", alternateLocale: ["en_US"], images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
