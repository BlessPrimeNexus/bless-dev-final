"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, CONSENT_KEY } from "./CookieBanner";

const DAY_KEY = "bd-visit-day";
const PAGES_KEY = "bd-visit-pages";

const accepted = () => {
  try { return localStorage.getItem(CONSENT_KEY) === "accepted"; } catch { return false; }
};

function send(kind: "visit" | "view" | "click" | "visitor", name: string, ref = "") {
  if (!accepted()) return;
  fetch("/api/visit", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, name, ref }) }).catch(() => {});
}

// Mesure d'audience anonyme, uniquement après « Accepter ».
export function Tracker() {
  const path = usePathname();

  useEffect(() => {
    const view = () => {
      if (!accepted()) return;
      // Une personne compte une seule fois par jour : le navigateur retient la date et les pages déjà comptées, aucun identifiant.
      try {
        const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Kinshasa" });
        if (localStorage.getItem(DAY_KEY) !== today) {
          localStorage.setItem(DAY_KEY, today);
          localStorage.removeItem(PAGES_KEY);
          send("visit", path, document.referrer);
          send("visitor", path);
        }
        const seen: string[] = JSON.parse(localStorage.getItem(PAGES_KEY) || "[]");
        if (!seen.includes(path)) {
          localStorage.setItem(PAGES_KEY, JSON.stringify([...seen, path]));
          send("view", path);
        }
      } catch {}
    };
    const changed = () => {
      // Choix retiré : ce qui est gardé sur l'appareil est effacé.
      if (!accepted()) try { localStorage.removeItem(DAY_KEY); localStorage.removeItem(PAGES_KEY); } catch {}
      view();
    };
    view();
    window.addEventListener(CONSENT_EVENT, changed);
    return () => window.removeEventListener(CONSENT_EVENT, changed);
  }, [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href")!;
      const name = a.dataset.track
        ?? (href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("mailto:") ? "email" : href.includes("whatsapp.com/channel/") ? "chaine" : null);
      if (name) send("click", name);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
