import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { articles, formaterDate } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════
   Blog — v1.4. Liste des articles (markdown en dur dans
   src/lib/blog.ts). Design : cartes spotlight du thème Braise.
   ════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Blog Latiforge — facturation, TVA UEMOA et gestion pour PME",
  description:
    "Conseils concrets pour les PME de la zone UEMOA : factures conformes, TVA par pays, relances d'impayés, outils métier. Par Latiforge, logiciels métier et comptables (Niamey, Niger).",
  alternates: { canonical: "/blog" },
};

export default function PageBlog() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Blog
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Le journal du studio
            </h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Méthodes et conseils concrets pour les PME de la zone UEMOA :
              facturation, TVA, trésorerie, outils métier. Écrit par
              l&apos;équipe, sans jargon inutile.
            </p>
          </div>

          <div className="reveal-scroll mt-14 grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <SpotlightCard
                key={article.slug}
                className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_40px_-12px_oklch(0.7_0.19_45/0.3)]"
              >
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <time dateTime={article.date}>{formaterDate(article.date)}</time>
                  <span aria-hidden>·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5" aria-hidden />
                    {article.tempsLecture} de lecture
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold leading-snug">
                  <a href={`/blog/${article.slug}`} className="hover:text-primary">
                    {article.titre}
                  </a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {article.description}
                </p>

                <a
                  href={`/blog/${article.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary transition-colors hover:underline"
                >
                  Lire l&apos;article
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
