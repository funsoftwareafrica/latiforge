import type { Metadata } from "next";
import { Flame } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DevisForm } from "@/components/devis-form";
import { CONTACT_EMAIL, WHATSAPP_DEFAULT_URL } from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   Page Devis — v1.4. Formulaire multi-étapes (projet →
   coordonnées → récapitulatif), envoi vers /api/contact.
   Page serveur (SEO) + formulaire client.
   ════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Demander un devis gratuit — Latiforge",
  description:
    "Obtenez un devis gratuit en 3 minutes : type de projet, budget, besoin. Réponse sous 48 h ouvrées avec périmètre, délai et tarif ferme. Latiforge, logiciels métier et comptables pour le Niger et la Belgique.",
  alternates: { canonical: "/devis" },
};

export default function PageDevis() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Devis en ligne
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Racontez-nous votre projet
            </h1>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Trois étapes, trois minutes. Vous recevez une réponse sous 48 h
              ouvrées, avec une proposition claire : périmètre, délai, tarif.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Flame className="size-3.5 text-primary" aria-hidden />
              Devis gratuit · Paiement en FCFA · Sans engagement
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
            <DevisForm />
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Une question rapide ?{" "}
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-colors hover:underline"
            >
              Écrivez-nous sur WhatsApp
            </a>{" "}
            ou à{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-primary transition-colors hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
