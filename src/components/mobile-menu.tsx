"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type MobileMenuLink = {
  href: string;
  label: string;
};

/**
 * Menu mobile v1.3 → v1.4 — hamburger + panneau déroulant (thème braise).
 * Fermeture au clic sur un lien, à la touche Échap et au redimensionnement ≥ md.
 * v1.4 : liens configurables (home / sous-pages) + CTA « Demander un devis ».
 */
export function MobileMenu({
  links,
  ctaHref,
  ctaLabel = "Demander un devis",
}: {
  links: MobileMenuLink[];
  ctaHref: string;
  ctaLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        className="flex size-10 items-center justify-center rounded-lg border border-border/70 bg-card text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        {open ? (
          <X className="size-5" aria-hidden />
        ) : (
          <Menu className="size-5" aria-hidden />
        )}
      </button>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="menu-panel absolute right-0 top-12 z-50 w-64 origin-top-right rounded-xl border border-border/70 bg-popover p-3 shadow-[0_18px_50px_-12px_oklch(0.7_0.19_45/0.35)]"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                >
                  {link.label}
                  <ArrowRight className="size-3.5 opacity-0 transition-opacity hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="sm" className="btn-shine mt-3 w-full">
            <a href={ctaHref} onClick={() => setOpen(false)}>
              {ctaLabel}
            </a>
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
