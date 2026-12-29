"use client";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

// Une nouvelle page arrive depuis la profondeur (sauf au premier chargement, et là où le navigateur
// sait faire la transition complète : voir useNav).
let visited = false;

export default function Template({ children }: { children: ReactNode }) {
  const admin = usePathname()?.startsWith("/admin");
  const [enter] = useState(() => typeof document !== "undefined" && visited && !("startViewTransition" in document));
  useEffect(() => { visited = true; }, []);
  return <div className={enter && !admin ? "pg-in" : undefined}>{children}</div>;
}
