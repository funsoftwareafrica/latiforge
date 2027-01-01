import { ArrowRight, Check, Globe2, Boxes, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/spotlight-card";

/* ════════════════════════════════════════════════════════════
   NOS OFFRES — trois grandes catégories de prestations, sans
   tarifs inventés : chaque projet fait l'objet d'un devis
   personnalisé (périmètre, délai, tarif détaillés avant démarrage).
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Nos offres",
    title: "Trois façons de travailler ensemble",
    subtitle:
      "De la première page web à votre propre plateforme : choisissez la porte d'entrée qui correspond à votre besoin du moment. Chaque projet démarre après un devis personnalisé — périmètre, délai et tarif détaillés.",
    cta: "Configurer mon projet",
    devisNote: "Devis personnalisé avant tout démarrage",
    offres: [
      {
        numero: "01",
        titre: "Présence digitale",
        accroche:
          "Pour exister en ligne avec une image professionnelle et être trouvable par vos clients.",
        items: [
          "Site vitrine multi-pages, rapide et élégant",
          "Site e-commerce ou catalogue de produits",
          "Référencement de base et performance",
          "Formulaire de contact et WhatsApp intégrés",
        ],
      },
      {
        numero: "02",
        titre: "Digitalisation",
        accroche:
          "Pour remplacer Excel et le papier par un outil qui suit réellement vos opérations.",
        items: [
          "Logiciel métier sur mesure",
          "Comptabilité (SYSCOHADA, PCMN belge)",
          "Facturation, devis et documents commerciaux",
          "Gestion de stock, clients et fournisseurs",
          "Tableaux de bord et rapports d'activité",
          "Automatisation des tâches répétitives",
        ],
      },
      {
        numero: "03",
        titre: "Développement sur mesure",
        accroche:
          "Pour construire votre propre produit : SaaS, plateforme ou application, web et mobile.",
        items: [
          "Plateforme SaaS multi-comptes et abonnements",
          "Application web & mobile (PWA / Flutter)",
          "Intégrations paiement et mobile money",
          "Intelligence artificielle appliquée",
          "Évolution et maintenance au long cours",
        ],
      },
    ],
  },
  en: {
    label: "Our offers",
    title: "Three ways to work together",
    subtitle:
      "From your first web page to your own platform: choose the entry point that matches your current need. Every project starts after a personalized quote — scope, timeline and detailed pricing.",
    cta: "Configure my project",
    devisNote: "Personalized quote before any start",
    offres: [
      {
        numero: "01",
        titre: "Digital presence",
        accroche:
          "To exist online with a professional image and be found by your clients.",
        items: [
          "Multi-page showcase website, fast and elegant",
          "E-commerce or product catalogue website",
          "Basic SEO and performance",
          "Built-in contact form and WhatsApp",
        ],
      },
      {
        numero: "02",
        titre: "Digitalisation",
        accroche:
          "To replace Excel and paper with a tool that actually tracks your operations.",
        items: [
          "Custom business software",
          "Accounting (SYSCOHADA, Belgian PCMN)",
          "Invoicing, quotes and commercial documents",
          "Stock, clients and suppliers management",
          "Activity dashboards and reports",
          "Automation of repetitive tasks",
        ],
      },
      {
        numero: "03",
        titre: "Custom development",
        accroche:
          "To build your own product: SaaS, platform or application, web and mobile.",
        items: [
          "Multi-account SaaS platform with subscriptions",
          "Web & mobile application (PWA / Flutter)",
          "Payment and mobile money integrations",
          "Applied artificial intelligence",
          "Long-term evolution and maintenance",
        ],
      },
    ],
  },
} as const;

const ICONES = [Globe2, Boxes, Hammer];

export function Offers({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  return (
    <section id="offres" className="border-y border-border/60 bg-muted/30">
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

        <div className="grid gap-6 lg:grid-cols-3">
          {t.offres.map((offre, index) => {
            const Icone = ICONES[index];
            return (
              <SpotlightCard
                key={offre.titre}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icone className="size-6" aria-hidden />
                  </div>
                  <span aria-hidden className="font-mono text-xs tabular-nums text-muted-foreground/50">
                    {offre.numero}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{offre.titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {offre.accroche}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm" aria-label={offre.titre}>
                  {offre.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Button asChild className="btn-shine w-full">
                    <a href="#configurateur">
                      {t.cta}
                      <ArrowRight className="size-4" aria-hidden />
                    </a>
                  </Button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    {t.devisNote}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
