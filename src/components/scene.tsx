"use client";

import { useState } from "react";

/* Une journée de fin de mois, avant et avec un logiciel adapté.
   Scénarios d'illustration : aucun client réel n'est représenté. */
const TEXTE = {
  fr: {
    label: "Une fin de mois ordinaire",
    titre: "La même journée, sans et avec le bon logiciel",
    note: "Exemples d'illustration, pas des clients réels. Ce que fait le logiciel dépend de ce que nous définissons ensemble.",
    avant: "Aujourd'hui",
    apres: "Avec un logiciel adapté",
    villes: [
      {
        id: "niamey",
        nom: "À Niamey",
        qui: "Une boutique de matériaux, trois employés.",
        moments: [
          { heure: "08 h", avant: "Le patron feuillette le cahier pour retrouver qui a pris à crédit.", apres: "La liste des clients qui doivent de l'argent est à l'écran, du plus ancien au plus récent." },
          { heure: "11 h", avant: "Un client affirme avoir déjà payé. Personne ne retrouve la trace.", apres: "Le paiement est noté avec sa date et son mode : espèces ou mobile money." },
          { heure: "15 h", avant: "Les factures sont recopiées à la main et la TVA recalculée.", apres: "La facture sort avec la TVA à 19 % et s'envoie sur WhatsApp." },
          { heure: "19 h", avant: "La caisse ne tombe pas juste. Il faudra recommencer demain.", apres: "La caisse est rapprochée des ventes du jour ; l'écart éventuel est visible." },
        ],
      },
      {
        id: "bruxelles",
        nom: "À Bruxelles",
        qui: "Une petite société de services, cinq personnes.",
        moments: [
          { heure: "08 h", avant: "Les heures prestées sont éparpillées entre des e-mails et un fichier Excel.", apres: "Les heures encodées dans la semaine sont déjà rattachées à chaque client." },
          { heure: "11 h", avant: "Les factures sont préparées une par une, à partir d'un modèle.", apres: "Les factures du mois sont proposées ; il reste à les relire et à les valider." },
          { heure: "15 h", avant: "Le comptable réclame des pièces qui manquent.", apres: "Les pièces sont classées et exportées pour le comptable." },
          { heure: "19 h", avant: "Personne n'a eu le temps de relancer les impayés.", apres: "Les relances des factures échues sont prêtes à partir." },
        ],
      },
    ],
  },
  en: {
    label: "An ordinary month end",
    titre: "The same day, without and with the right software",
    note: "Illustrative examples, not real clients. What the software does depends on what we define together.",
    avant: "Today",
    apres: "With suitable software",
    villes: [
      {
        id: "niamey",
        nom: "In Niamey",
        qui: "A building-materials shop, three employees.",
        moments: [
          { heure: "08:00", avant: "The owner leafs through a notebook to find who bought on credit.", apres: "The list of clients who owe money is on screen, oldest first." },
          { heure: "11:00", avant: "A client says they already paid. Nobody can find a trace.", apres: "The payment is recorded with its date and method: cash or mobile money." },
          { heure: "15:00", avant: "Invoices are copied by hand and VAT recalculated.", apres: "The invoice comes out with 19% VAT and is sent over WhatsApp." },
          { heure: "19:00", avant: "The till does not add up. It will have to be redone tomorrow.", apres: "The till is matched with the day's sales; any gap is visible." },
        ],
      },
      {
        id: "bruxelles",
        nom: "In Brussels",
        qui: "A small service company, five people.",
        moments: [
          { heure: "08:00", avant: "Billable hours are scattered between emails and a spreadsheet.", apres: "Hours logged during the week are already linked to each client." },
          { heure: "11:00", avant: "Invoices are prepared one by one from a template.", apres: "The month's invoices are drafted; they only need checking and approval." },
          { heure: "15:00", avant: "The accountant asks for missing documents.", apres: "Documents are filed and exported for the accountant." },
          { heure: "19:00", avant: "Nobody found time to chase unpaid invoices.", apres: "Reminders for overdue invoices are ready to send." },
        ],
      },
    ],
  },
} as const;

export function Scene({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  const [choix, setChoix] = useState(0);
  const ville = t.villes[choix];

  return (
    <section id="scene" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{t.label}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.titre}</h2>

      <div className="mt-8 flex gap-6 border-b border-border">
        {t.villes.map((v, index) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setChoix(index)}
            aria-pressed={index === choix}
            className={`-mb-px border-b-2 pb-3 text-lg font-semibold transition-colors ${
              index === choix
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {v.nom}
          </button>
        ))}
      </div>
      <p className="mt-4 text-muted-foreground">{ville.qui}</p>

      <ol className="mt-8">
        {ville.moments.map((moment) => (
          <li
            key={moment.heure}
            className="grid gap-3 border-t border-border/70 py-6 sm:grid-cols-[5rem_1fr_1fr] sm:gap-6"
          >
            <span className="font-mono text-lg font-semibold tabular-nums">{moment.heure}</span>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.avant}</p>
              <p className="mt-1.5 font-serif italic leading-relaxed text-muted-foreground">
                {moment.avant}
              </p>
            </div>
            <div className="border-l-2 border-primary pl-4">
              <p className="text-xs uppercase tracking-widest text-primary">{t.apres}</p>
              <p className="mt-1.5 leading-relaxed">{moment.apres}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="border-t border-border/70 pt-4 text-xs text-muted-foreground">{t.note}</p>
    </section>
  );
}
