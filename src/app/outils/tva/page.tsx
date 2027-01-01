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
  title: "Calculatrice TVA gratuite : Niger, Belgique, UEMOA — Latiforge",
  description:
    "Calculez la TVA en un clic : Belgique (21, 12, 6 %), Niger (19 %) et les autres pays de l'UEMOA. Montants HT, TVA et TTC, sans inscription.",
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
              Calculatrice TVA
            </h1>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Belgique, Niger et pays de l&apos;UEMOA : un montant, un
              résultat immédiat, sans inscription.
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
