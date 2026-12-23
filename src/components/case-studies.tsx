import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Lightbulb, Wrench, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ANTELOPEPAY_DEMO_URL, FAKTI_URL } from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   ÉTUDES DE CAS — ce que chaque application résout réellement.
   Uniquement des faits vérifiables : fonctionnalités implémentées
   dans les produits, défis techniques correspondants. Aucun
   témoignage inventé, aucune statistique fictive.
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Études de cas",
    title: "Des cas réels, du problème à la solution",
    subtitle:
      "Nos produits sont la meilleure preuve de ce que nous savons faire. Voici ce qu'ils résolvent, comment ils sont construits, et où les essayer.",
    probleme: "Le problème",
    solution: "La solution développée",
    defis: "Les défis techniques surmontés",
    fonctionnalites: "Fonctionnalités réalisées",
    essayer: "Essayer la démo",
    faktiTitre: "Fakti — la facturation sans friction",
    faktiProbleme:
      "Beaucoup de PME facturent encore à la main : documents Word ou papier, montants recalculés au crayon, paiements difficiles à suivre et relances qui n'arrivent jamais. Résultat : des encaissements lents et des malentendus avec les clients.",
    faktiSolution:
      "Fakti regroupe devis, factures et encaissements dans une application web simple, pensée pour le FCFA. Le dirigeant crée un document professionnel en quelques minutes, suit chaque paiement et relance automatiquement les clients en retard.",
    faktiDefis: [
      "Produire des factures PDF fidèles et prêtes à envoyer, directement depuis le navigateur.",
      "Modéliser une TVA paramétrable : les taux et mentions changent selon les pays et les régimes.",
      "Rendre l'application légère et installable sur un téléphone (PWA), utilisable sur des connexions lentes.",
    ],
    faktiStatuts: ["SaaS · Facturation", "En ligne"],
    faktiFonctionnalites: [
      "Devis & factures PDF",
      "Suivi des encaissements",
      "Relances automatiques",
      "TVA paramétrable",
      "Export des données",
      "Installable (PWA)",
      "Démo publique sans inscription",
    ],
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
    title: "Real cases, from problem to solution",
    subtitle:
      "Our products are the best proof of what we can do. Here is what they solve, how they are built, and where to try them.",
    probleme: "The problem",
    solution: "The developed solution",
    defis: "Technical challenges overcome",
    fonctionnalites: "Delivered features",
    essayer: "Try the demo",
    faktiTitre: "Fakti — frictionless invoicing",
    faktiProbleme:
      "Many SMEs still invoice by hand: Word or paper documents, amounts recalculated with a pencil, payments that are hard to track and reminders that never arrive. The result: slow collections and misunderstandings with clients.",
    faktiSolution:
      "Fakti brings quotes, invoices and collections together in a simple web application, designed for FCFA. The business owner creates a professional document in minutes, tracks every payment and automatically reminds late clients.",
    faktiDefis: [
      "Producing accurate, ready-to-send PDF invoices directly in the browser.",
      "Modelling configurable VAT: rates and mentions change per country and regime.",
      "Making the application light and installable on a phone (PWA), usable on slow connections.",
    ],
    faktiStatuts: ["SaaS · Invoicing", "Online"],
    faktiFonctionnalites: [
      "Quotes & PDF invoices",
      "Collections tracking",
      "Automatic reminders",
      "Configurable VAT",
      "Data export",
      "Installable (PWA)",
      "Public demo, no sign-up",
    ],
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
  cas,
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
  cas: "fakti" | "antelopepay";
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
            <Button asChild variant={cas === "fakti" ? "default" : "outline"}>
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
            cas="fakti"
            image="/produits/fakti-capture.png"
            imageAlt="Capture d'écran de la démo Fakti — interface de facturation"
            titre={t.faktiTitre}
            probleme={t.faktiProbleme}
            solution={t.faktiSolution}
            defis={t.faktiDefis}
            statuts={t.faktiStatuts}
            fonctionnalites={t.faktiFonctionnalites}
            ctaHref={`${FAKTI_URL}/demo?utm_source=latiforge&utm_medium=etudes-de-cas&utm_campaign=demo`}
            inverse={false}
          />
          <EtudeCas
            t={t}
            cas="antelopepay"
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
