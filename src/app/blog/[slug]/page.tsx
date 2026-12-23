import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MarkdownProse } from "@/components/blog/markdown-prose";
import { articles, formaterDate, getArticle } from "@/lib/blog";
import { FAKTI_URL } from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   Article de blog — v1.4. Génération statique (SSG) depuis
   src/lib/blog.ts, 404 propre via notFound().
   ════════════════════════════════════════════════════════════ */

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article introuvable — Latiforge" };
  return {
    title: `${article.titre} — Blog Latiforge`,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.titre,
      description: article.description,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function PageArticle({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav />
      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
          {/* En-tête de l'article */}
          <header>
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Retour au blog
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <time dateTime={article.date}>{formaterDate(article.date)}</time>
              <span aria-hidden>·</span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden />
                {article.tempsLecture} de lecture
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {article.titre}
            </h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {article.description}
            </p>
            <div aria-hidden className="divider-forge mt-10" />
          </header>

          {/* Corps markdown */}
          <div className="mt-10">
            <MarkdownProse contenu={article.contenu} />
          </div>

          {/* Encadré CTA de fin d'article */}
          <aside className="mt-14 rounded-2xl border border-primary/40 bg-gradient-to-b from-primary/10 to-card p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">
              <Flame className="size-4" aria-hidden />
              Passez à la pratique
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Fakti applique tout ça automatiquement : numérotation
              séquentielle, TVA des 8 pays UEMOA, relances structurées,
              montants en FCFA. Testez la démo gratuite, sans inscription.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="btn-shine flex-1">
                <a href={FAKTI_URL} target="_blank" rel="noopener noreferrer">
                  Essayer Fakti gratuitement
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href="/devis">
                  Demander un devis
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </Button>
            </div>
          </aside>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
