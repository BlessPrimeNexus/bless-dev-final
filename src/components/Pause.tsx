"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Les animations qui tournent en boucle s'arrêtent quand leur section est hors de l'écran (voir globals.css,
// « data-off ») : le téléphone ne travaille que pour ce que l'on voit.
export function Pause() {
  const path = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-off", !e.isIntersecting);
    }, { rootMargin: "120px" });
    document.querySelectorAll("main section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [path]);
  return null;
}
