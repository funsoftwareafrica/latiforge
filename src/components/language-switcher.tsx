"use client";

import { usePathname } from "next/navigation";

/**
 * Sélecteur de langue FR / EN.
 *
 * - La langue active est mise en avant ; l'autre est affichée dans sa
 *   propre langue (bonne pratique i18n : « EN » sur le site français,
 *   « FR » sur le site anglais).
 * - Le choix est mémorisé dans le cookie NEXT_LOCALE (1 an) : la
 *   prochaine visite sur / arrive directement dans la bonne langue.
 * - Les pages internes (devis, blog, outil TVA) n'existent qu'en
 *   français pour l'instant : on redirige vers la home de la langue
 *   cible plutôt que vers une page manquante.
 */
export function LanguageSwitcher({ locale }: { locale: "fr" | "en" }) {
  const pathname = usePathname() || "/";

  function switchTo(target: "fr" | "en") {
    if (target === locale) return;
    document.cookie = `NEXT_LOCALE=${target};path=/;max-age=31536000;SameSite=Lax`;
    const translated = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);
    // Sous-page sans traduction → home de la langue cible.
    const dest = /^\/(fr|en)(?=\/|$)/.test(pathname) ? translated : `/${target}`;
    // Navigation complète pour que le serveur reçoive le cookie à jour.
    window.location.href = dest;
  }

  const actif = "text-foreground";
  const inactif =
    "text-muted-foreground transition-colors hover:text-primary";

  return (
    <div
      className="flex items-center gap-0.5 text-xs font-semibold"
      role="group"
      aria-label={locale === "fr" ? "Choix de la langue" : "Language selector"}
    >
      <button
        type="button"
        onClick={() => switchTo("fr")}
        aria-label="Version française"
        aria-current={locale === "fr" ? "true" : undefined}
        className={`rounded px-1 py-0.5 ${locale === "fr" ? actif : inactif}`}
      >
        FR
      </button>
      <span aria-hidden className="text-muted-foreground/40">
        /
      </span>
      <button
        type="button"
        onClick={() => switchTo("en")}
        aria-label="Switch to English"
        aria-current={locale === "en" ? "true" : undefined}
        className={`rounded px-1 py-0.5 ${locale === "en" ? actif : inactif}`}
      >
        EN
      </button>
    </div>
  );
}
