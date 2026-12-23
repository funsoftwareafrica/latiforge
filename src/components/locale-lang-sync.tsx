"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Synchronise l'attribut lang de <html> avec la langue effective de la
 * page. Le layout racine est partagé entre /fr… et /en… (et rendu
 * statique) : cette correction côté client garantit lang="en" sur la
 * version anglaise pour les lecteurs d'écran et les moteurs.
 */
export function LocaleLangSync() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    document.documentElement.lang = pathname.startsWith("/en") ? "en" : "fr";
  }, [pathname]);

  return null;
}
