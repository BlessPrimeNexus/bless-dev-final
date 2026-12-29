"use client";
import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

// Lien interne avec transition 3D : la page actuelle est « photographiée », puis les deux images pivotent.
export function useNav() {
  const router = useRouter();
  const path = usePathname();
  const done = useRef<(() => void) | null>(null);
  const finish = useCallback(() => { const d = done.current; done.current = null; if (d) requestAnimationFrame(() => d()); }, []);
  useEffect(() => { finish(); }, [path, finish]);
  // Le composant du lien disparaît avec la page : on libère la transition à ce moment-là.
  useEffect(() => finish, [finish]);

  return useCallback((e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (href.split("#")[0] === path) return;
    e.preventDefault();
    const transition = doc.startViewTransition(() => new Promise<void>((resolve) => {
      done.current = resolve;
      window.setTimeout(resolve, 1500);
      router.push(href);
    })) as { ready?: Promise<void> };
    // Si le navigateur abandonne l'animation (écran tourné, etc.), la page change quand même.
    transition.ready?.catch(() => {});
  }, [router, path]);
}
