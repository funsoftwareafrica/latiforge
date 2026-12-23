import Image from "next/image";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileMenu, type MobileMenuLink } from "@/components/mobile-menu";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV_LINKS } from "@/lib/site";

/* Liens de la navigation anglaise (même structure que la home /en). */
const NAV_LINKS_EN = [
  { label: "Services", homeHref: "#services", siteHref: "/en#services" },
  { label: "Products", homeHref: "#produits", siteHref: "/en#produits" },
  { label: "Demos", homeHref: "#labo", siteHref: "/en#labo" },
  { label: "Configurator", homeHref: "#configurateur", siteHref: "/en#configurateur" },
  { label: "FAQ", homeHref: "#faq", siteHref: "/en#faq" },
  { label: "Contact", homeHref: "#contact", siteHref: "/en#contact" },
] as const;

const DICTS = {
  fr: { cta: "Démarrer un projet", ariaMarque: "Latiforge — accueil", ariaNav: "Navigation principale" },
  en: { cta: "Start a project", ariaMarque: "Latiforge — home", ariaNav: "Main navigation" },
} as const;

/**
 * Navbar réutilisable bilingue (v3.0 — repositionnement international).
 * - locale="fr" (défaut) : liens FR, CTA vers /devis
 * - locale="en" : liens EN, CTA vers /en#contact (le funnel devis reste
 *   francophone pour l'instant)
 * - home=true : liens en ancres # ; sinon liens absolus /fr#… /en#…
 * Le sélecteur de langue FR/EN est intégré côté droit.
 */
export function SiteNav({
  home = false,
  locale = "fr",
}: {
  home?: boolean;
  locale?: "fr" | "en";
}) {
  const source = locale === "en" ? NAV_LINKS_EN : NAV_LINKS;
  const t = DICTS[locale];
  const ctaHref = locale === "en" ? "/en#contact" : "/devis";

  const links: MobileMenuLink[] = source.map((link) => ({
    href: home ? link.homeHref : link.siteHref,
    label: link.label,
  }));
  const homeHref = locale === "en" ? "/en" : "/fr";

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href={homeHref}
          className="group flex items-center gap-3"
          aria-label={t.ariaMarque}
        >
          <Image
            src="/emblem.png"
            alt="Monogramme LF de Latiforge"
            width={40}
            height={40}
            priority
            className="ignition-fast rounded-full ring-1 ring-primary/40 transition-all duration-300 group-hover:scale-105 group-hover:ring-2 group-hover:ring-primary/70"
          />
          <span className="text-lg font-bold tracking-tight">
            LATI<span className="text-primary">FORGE</span>
            <Flame
              className="nav-flame ml-1.5 inline-block align-baseline text-primary"
              aria-hidden
            />
          </span>
        </a>

        <nav
          aria-label={t.ariaNav}
          className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex"
        >
          {source.map((link) => (
            <a
              key={link.label}
              href={home ? link.homeHref : link.siteHref}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle locale={locale} />
          <Button asChild size="sm" className="btn-shine hidden sm:inline-flex">
            <a href={ctaHref}>{t.cta}</a>
          </Button>
          {/* Menu hamburger mobile */}
          <MobileMenu links={links} ctaHref={ctaHref} ctaLabel={t.cta} />
        </div>
      </div>
    </header>
  );
}
