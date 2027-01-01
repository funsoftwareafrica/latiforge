import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Lightbulb, Wrench, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ANTELOPEPAY_DEMO_URL } from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   ÉTUDES DE CAS — ce que chaque application résout réellement.
   Uniquement des faits vérifiables : fonctionnalités implémentées
   dans les produits, défis techniques correspondants. Aucun
   témoignage inventé, aucune statistique fictive.
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Études de cas",
    title: "Un cas réel, du problème à la solution",
    subtitle:
      "Voici ce que résout l'un de nos produits, comment il est construit, et où l'essayer.",
    probleme: "Le problème",
    solution: "La solution développée",
    defis: "Les défis techniques surmontés",
    fonctionnalites: "Fonctionnalités réalisées",
    essayer: "Essayer la démo",
    apTitre: "AntelopePay — la visibilité sur les flux financiers",
    apProbleme:
      "Quand les paiements arrivent par plusieurs canaux — espèces, mobile money, virements — le rapprochement se fait à la main. Difficile de savoir qui a payé quoi et quand, et le tableau de bord de l'activité reste flou.",
    apSolution:
      "AntelopePay centralise les encaissements et le suivi financier : chaque opération est tracée, le rapprochement devient lisible et un tableau de bord présente les flux de manière exploitable. La solution est déployée en démonstration publique et avance vers une mise en service progressive.",
    apDefis: [
      "Garantir la traçabilité de chaque opération : qui, quoi, quand, par quel canal.",
      "Concevoir un rapprochement lisible entre les paiements reçus et les dossiers en cours.",
      "Présenter des indicateurs financiers qu'un dirigeant comprend en un coup d'œil.",
    ],
    apStatuts: ["Fintech · Paiements", "Démo en ligne"],
    apFonctionnalites: [
      "Encaissement multicanal",
      "Rapprochement",
      "Historiques & rapports",
      "Tableau de bord financier",
    ],
    apNote:
      "Déploiement progressif — parlons de votre cas d'usage pour une démonstration guidée.",
  },
  en: {
    label: "Case studies",
    title: "A real case, from problem to solution",
    subtitle:
      "Here is what one of our products solves, how it is built, and where to try it.",
    probleme: "The problem",
    solution: "The developed solution",
    defis: "Technical challenges overcome",
    fonctionnalites: "Delivered features",
    essayer: "Try the demo",
    apTitre: "AntelopePay — visibility over financial flows",
    apProbleme:
      "When payments arrive through several channels — cash, mobile money, transfers — reconciliation is done by hand. It is hard to know who paid what and when, and the business dashboard stays blurry.",
    apSolution:
      "AntelopePay centralises collections and financial tracking: every operation is traceable, reconciliation becomes readable, and a dashboard presents the flows in an actionable way. The solution is deployed as a public demo and is progressing towards a staged rollout.",
    apDefis: [
      "Guaranteeing traceability of every operation: who, what, when, through which channel.",
      "Designing a readable reconciliation between received payments and open files.",
      "Presenting financial indicators a business owner understands at a glance.",
    ],
    apStatuts: ["Fintech · Payments", "Online demo"],
    apFonctionnalites: [
      "Multi-channel collections",
      "Reconciliation",
      "History & reports",
      "Financial dashboard",
    ],
    apNote:
      "Progressive rollout — tell us about your use case for a guided demonstration.",
  },
} as const;

type TexteCase = (typeof TEXTE)["fr"] | (typeof TEXTE)["en"];

function BlocCase({
  icone: Icone,
  titre,
  children,
}: {
  icone: typeof AlertCircle;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="flex items-center gap-2 text-sm font-bold">
        <Icone className="size-4 text-primary" aria-hidden />
        {titre}
      </h4>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

function EtudeCas({
  t,
  image,
  imageAlt,
  titre,
  probleme,
  solution,
  defis,
  statuts,
  fonctionnalites,
  ctaHref,
  note,
  inverse,
}: {
  t: TexteCase;
  image: string;
  imageAlt: string;
  titre: string;
  probleme: string;
  solution: string;
  defis: readonly string[];
  statuts: readonly string[];
  fonctionnalites: readonly string[];
  ctaHref: string;
  note?: string;
  inverse?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border/70 bg-card">
      <div
        className={`grid lg:grid-cols-2 ${inverse ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        {/* Capture authentique */}
        <div className="flex items-center border-b border-border/60 bg-muted/40 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <Image
            src={image}
            alt={imageAlt}
            width={1280}
            height={800}
            className="h-auto w-full rounded-xl ring-1 ring-border/60"
          />
        </div>

        {/* Contenu */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {statuts.map((statut, index) => (
              <Badge
                key={statut}
                variant="outline"
                className={
                  index === 0
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "gap-2 border-primary/40 bg-primary/10 text-primary"
                }
              >
                {index === 1 ? <span className="pulse-dot" aria-hidden /> : null}
                {statut}
              </Badge>
            ))}
          </div>
          <h3 className="mt-4 text-xl font-bold sm:text-2xl">{titre}</h3>

          <div className="mt-6 space-y-5">
            <BlocCase icone={AlertCircle} titre={t.probleme}>
              {probleme}
            </BlocCase>
            <BlocCase icone={Lightbulb} titre={t.solution}>
              {solution}
            </BlocCase>
            <BlocCase icone={Wrench} titre={t.defis}>
              <ul className="space-y-1.5">
                {defis.map((defi) => (
                  <li key={defi} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    {defi}
                  </li>
                ))}
              </ul>
            </BlocCase>
            <BlocCase icone={CheckCircle2} titre={t.fonctionnalites}>
              <ul className="flex flex-wrap gap-2" aria-label={t.fonctionnalites}>
                {fonctionnalites.map((fonctionnalite) => (
                  <li
                    key={fonctionnalite}
                    className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs"
                  >
                    {fonctionnalite}
                  </li>
                ))}
              </ul>
            </BlocCase>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button asChild variant="default">
              <a href={ctaHref} target="_blank" rel="noopener noreferrer">
                {t.essayer}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Button>
            {note ? (
              <p className="text-xs text-muted-foreground">{note}</p>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudies({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  return (
    <section id="etudes-de-cas" className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {t.label}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="space-y-8">
          <EtudeCas
            t={t}
            image="/produits/antelopepay-capture.png"
            imageAlt="Capture d'écran de la démo AntelopePay — gestion des encaissements"
            titre={t.apTitre}
            probleme={t.apProbleme}
            solution={t.apSolution}
            defis={t.apDefis}
            statuts={t.apStatuts}
            fonctionnalites={t.apFonctionnalites}
            ctaHref={ANTELOPEPAY_DEMO_URL}
            note={t.apNote}
            inverse={true}
          />
        </div>
      </div>
    </section>
  );
}
