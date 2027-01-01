import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

/* Les marchés de Latiforge : Niger et Belgique d'abord, puis le monde. */
const TEXTE = {
  fr: {
    label: "Nos marchés",
    titre: "Un logiciel qui parle la comptabilité de votre pays",
    sousTitre:
      "Référentiel comptable, TVA, devise : nous partons des règles qui s'appliquent à votre entreprise.",
    cta: "Parler de mon projet",
    marches: [
      {
        code: "NE",
        pays: "Niger",
        accroche: "Notre base : Niamey.",
        reperes: [
          ["Référentiel", "SYSCOHADA (OHADA)"],
          ["TVA standard", "19 %"],
          ["Devise", "FCFA"],
        ],
      },
      {
        code: "BE",
        pays: "Belgique",
        accroche: "Notre marché européen.",
        reperes: [
          ["Référentiel", "PCMN belge"],
          ["TVA", "21 % · 12 % · 6 %"],
          ["Facturation", "Électronique (Peppol)"],
        ],
      },
      {
        code: "INT",
        pays: "Et ensuite, le monde",
        accroche: "D'autres pays, au cas par cas.",
        reperes: [
          ["Langues", "Français, anglais"],
          ["Devises", "Selon votre projet"],
          ["Suivi", "À distance, par jalons"],
        ],
      },
    ],
  },
  en: {
    label: "Our markets",
    titre: "Software that speaks your country's accounting",
    sousTitre:
      "Accounting framework, VAT, currency: we start from the rules that apply to your company.",
    cta: "Discuss my project",
    marches: [
      {
        code: "NE",
        pays: "Niger",
        accroche: "Our base: Niamey.",
        reperes: [
          ["Framework", "SYSCOHADA (OHADA)"],
          ["Standard VAT", "19%"],
          ["Currency", "FCFA"],
        ],
      },
      {
        code: "BE",
        pays: "Belgium",
        accroche: "Our European market.",
        reperes: [
          ["Framework", "Belgian PCMN"],
          ["VAT", "21% · 12% · 6%"],
          ["Invoicing", "Electronic (Peppol)"],
        ],
      },
      {
        code: "INT",
        pays: "Then, the world",
        accroche: "Other countries, case by case.",
        reperes: [
          ["Languages", "French, English"],
          ["Currencies", "To suit your project"],
          ["Follow-up", "Remote, by milestones"],
        ],
      },
    ],
  },
} as const;

export function Markets({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  return (
    <section id="marches" className="border-b border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {t.label}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.titre}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.sousTitre}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.marches.map((marche) => (
            <SpotlightCard
              key={marche.code}
              className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/50 sm:p-8"
            >
              <span
                aria-hidden
                className="text-gradient-forge font-mono text-4xl font-extrabold"
              >
                {marche.code}
              </span>
              <h3 className="mt-4 text-xl font-bold">{marche.pays}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{marche.accroche}</p>
              <dl className="mt-6 divide-y divide-border/60 text-sm">
                {marche.reperes.map(([terme, valeur]) => (
                  <div key={terme} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">{terme}</dt>
                    <dd className="text-right font-medium">{valeur}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:underline"
              >
                {t.cta}
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
