import Image from "next/image";
import {
  ANTELOPEPAY_DEMO_URL,
  ANTELOPEPAY_URL,
  FAKTI_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  MAILTO,
} from "@/lib/site";
import { LanguageSwitcher } from "@/components/language-switcher";

/* Icône GitHub en SVG inline (lucide ne fournit plus les icônes de marques) */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/* Icône LinkedIn en SVG inline (même approche que GitHub) */
export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H5.339V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

/* Dictionnaires FR / EN du footer v3.0 (repositionnement international).
   Les liens internes pointent vers la home de la langue courante. */
const TEXTE = {
  fr: {
    baseline:
      "Studio logiciel indépendant. Nous concevons des plateformes fintech, des SaaS et des logiciels métier — et nous éditons les nôtres : Fakti et AntelopePay.",
    produits: "Produits",
    fakti: "Fakti — facturation",
    antelopepay: "AntelopePay — paiements",
    demoFakti: "Démo Fakti",
    demoAp: "Démo AntelopePay",
    studio: "Studio",
    services: "Services",
    demos: "Démos interactives",
    fondateur: "Le fondateur",
    apropos: "À propos",
    blog: "Blog",
    tva: "Outil TVA UEMOA",
    devis: "Démarrer un projet",
    devisHref: "/devis",
    contact: "Contact",
    ville: "Niamey, Niger",
    droits: "© 2026 Latiforge. Tous droits réservés.",
    signature: "Forgé pour durer.",
  },
  en: {
    baseline:
      "Independent software studio. We design fintech platforms, SaaS products and business tools — and we build our own: Fakti and AntelopePay.",
    produits: "Products",
    fakti: "Fakti — invoicing",
    antelopepay: "AntelopePay — payments",
    demoFakti: "Fakti demo",
    demoAp: "AntelopePay demo",
    studio: "Studio",
    services: "Services",
    demos: "Interactive demos",
    fondateur: "The founder",
    apropos: "About",
    blog: "Blog",
    tva: "UEMOA VAT tool",
    devis: "Start a project",
    devisHref: "/en#contact",
    contact: "Contact",
    ville: "Niamey, Niger",
    droits: "© 2026 Latiforge. All rights reserved.",
    signature: "Forged to last.",
  },
} as const;

type Lien = { label: string; href: string; externe: boolean };

function colonnes(
  locale: "fr" | "en",
  t: (typeof TEXTE)["fr"] | (typeof TEXTE)["en"],
): { titre: string; liens: Lien[] }[] {
  const base = `/${locale}`;
  return [
    {
      titre: t.produits,
      liens: [
        { label: t.fakti, href: FAKTI_URL, externe: true },
        { label: t.demoFakti, href: `${FAKTI_URL}/demo`, externe: true },
        { label: t.antelopepay, href: ANTELOPEPAY_URL, externe: true },
        { label: t.demoAp, href: ANTELOPEPAY_DEMO_URL, externe: true },
      ],
    },
    {
      titre: t.studio,
      liens: [
        { label: t.services, href: `${base}#services`, externe: false },
        { label: t.demos, href: `${base}#labo`, externe: false },
        { label: t.fondateur, href: `${base}#fondateur`, externe: false },
        { label: t.apropos, href: `${base}#apropos`, externe: false },
        { label: t.blog, href: "/blog", externe: false },
        { label: t.tva, href: "/outils/tva", externe: false },
        { label: t.devis, href: t.devisHref, externe: false },
      ],
    },
  ];
}

/**
 * Footer réutilisable bilingue (v3.0) — colonnes Produits / Studio /
 * Contact. Le sélecteur de langue FR/EN figure dans la barre de bas de
 * page. Collé en bas (mt-auto) dans une racine flex min-h-screen.
 */
export function SiteFooter({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];

  return (
    <footer className="mt-auto">
      <div aria-hidden className="divider-forge" />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Marque */}
          <div>
            <a href={`/${locale}`} className="flex items-center gap-3" aria-label="Latiforge">
              <Image
                src="/emblem.png"
                alt="Monogramme LF de Latiforge"
                width={34}
                height={34}
                className="rounded-full ring-1 ring-primary/40"
              />
              <span className="text-lg font-bold tracking-tight">
                LATI<span className="text-primary">FORGE</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.baseline}
            </p>
          </div>

          {/* Colonnes de liens */}
          {colonnes(locale, t).map((colonne) => (
            <nav key={colonne.titre} aria-label={colonne.titre}>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                {colonne.titre}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {colonne.liens.map((lien) => (
                  <li key={lien.label}>
                    <a
                      href={lien.href}
                      {...(lien.externe
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {lien.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
              {t.contact}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={MAILTO}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  latiforgedev@gmail.com
                </a>
              </li>
              <li className="text-sm text-muted-foreground">+227 91 59 91 00</li>
              <li className="text-sm text-muted-foreground">{t.ville}</li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubIcon className="size-4" aria-hidden />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LinkedinIcon className="size-4" aria-hidden />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">{t.droits}</p>
          <p className="text-sm text-muted-foreground/70">{t.signature}</p>
          <LanguageSwitcher locale={locale} />
        </div>
      </div>
    </footer>
  );
}
