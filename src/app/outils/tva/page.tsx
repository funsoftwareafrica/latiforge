import type { Metadata } from "next";
import { Flame } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { TvaCalculator } from "@/components/outils/tva-calculator";

/* ════════════════════════════════════════════════════════════
   Outil TVA UEMOA — v1.4
   Calculateur HT ↔ TTC pour les 8 pays de l'UEMOA, montants
   en FCFA entiers. Page serveur (SEO) + calculateur client.
   ════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Calculatrice TVA UEMOA gratuite (8 pays) — Latiforge",
  description:
    "Calculez la TVA en un clic dans les 8 pays de l'UEMOA : Niger 19 %, Bénin 18 %, Sénégal 18 %, Côte d'Ivoire 18 %… Montants HT, TVA et TTC en FCFA, sans inscription. Un outil gratuit de l'agence Latiforge.",
  alternates: { canonical: "/outils/tva" },
};

export default function PageOutilTva() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Outil gratuit
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Calculatrice TVA UEMOA
            </h1>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Les taux des 8 pays de l&apos;union, un montant, un résultat
              immédiat. Sans inscription, en FCFA entiers.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Flame className="size-3.5 text-primary" aria-hidden />
              Construit par Latiforge · Niamey, Niger
            </p>
          </div>

          <div className="mt-10">
            <TvaCalculator />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
