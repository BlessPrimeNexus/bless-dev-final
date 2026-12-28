"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, CONSENT_KEY } from "./CookieBanner";

const DAY_KEY = "bd-visit-day";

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
  const counted = useRef("");

  useEffect(() => {
    const view = () => {
      if (!accepted() || counted.current === path) return;
      counted.current = path;
      try {
        if (!sessionStorage.getItem("bd-visit")) {
          sessionStorage.setItem("bd-visit", "1");
          send("visit", path, document.referrer);
        }
        // Une seule fois par jour et par appareil : le navigateur retient la date, aucun identifiant.
        const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Kinshasa" });
        if (localStorage.getItem(DAY_KEY) !== today) {
          localStorage.setItem(DAY_KEY, today);
          send("visitor", path);
        }
      } catch {}
      send("view", path);
    };
    const changed = () => {
      // Choix retiré : la date gardée sur l'appareil est effacée.
      if (!accepted()) try { localStorage.removeItem(DAY_KEY); } catch {}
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
