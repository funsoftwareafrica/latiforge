"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

/* Couleurs de barre de navigateur, synchronisées avec --background */
const THEME_COLOR = { light: "#faf7f1", dark: "#121317" } as const;

/* Le « store » est simplement la classe `dark` sur <html> ; les
   abonnés sont notifiés après chaque bascule. */
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function syncMetaThemeColor(dark: boolean) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? THEME_COLOR.dark : THEME_COLOR.light);
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  // Sans choix explicite en localStorage, on suit la préférence système,
  // y compris à chaud (changement OS, réglage « crépuscule » automatique).
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    let hasChoice = false;
    try {
      hasChoice = Boolean(localStorage.getItem("latiforge-theme"));
    } catch {
      /* stockage indisponible : on suit le système */
    }
    if (hasChoice) return;
    document.documentElement.classList.toggle("dark", mq.matches);
    syncMetaThemeColor(mq.matches);
    onChange();
  };
  mq.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(onChange);
    mq.removeEventListener("change", onSystemChange);
  };
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false; // rendu serveur = thème clair

/**
 * Bascule mode clair / mode sombre.
 *
 * - La palette est portée par les variables CSS de globals.css
 *   (:root = clair, .dark = sombre) ; ce composant ne fait que
 *   poser / retirer la classe `dark` sur <html>.
 * - Le choix est mémorisé dans localStorage (« latiforge-theme »).
 * - Un script anti-flash dans layout.tsx applique le thème avant le
 *   premier rendu, ce bouton ne fait que prendre le relais.
 */
export function ThemeToggle({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const next = !getSnapshot();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("latiforge-theme", next ? "dark" : "light");
    } catch {
      /* stockage indisponible : le choix ne sera simplement pas persisté */
    }
    syncMetaThemeColor(next);
    notify();
  }

  const label =
    locale === "en"
      ? dark
        ? "Switch to light mode"
        : "Switch to dark mode"
      : dark
        ? "Passer en mode clair"
        : "Passer en mode sombre";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="flex size-10 items-center justify-center rounded-lg border border-border/70 bg-card text-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      {dark ? (
        <Sun className="size-5" aria-hidden />
      ) : (
        <Moon className="size-5" aria-hidden />
      )}
    </button>
  );
}
