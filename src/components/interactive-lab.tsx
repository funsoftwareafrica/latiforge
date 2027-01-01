"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  FlaskConical,
  LayoutDashboard,
  Plus,
  Receipt,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ANTELOPEPAY_DEMO_URL,
} from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   LABORATOIRE INTERACTIF — « ce que nous savons construire »
   Deux démonstrations 100 % côté client, données fictives :
   1. Mini-facture Niger ou Belgique : lignes éditables, TVA,
      calculs HT / TVA / TTC en FCFA ou en euros.
   2. Mini tableau de bord : KPI calculés + graphique + mouvements.
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Laboratoire interactif",
    title: "Testez ce que nous savons construire",
    subtitle:
      "Deux démonstrations sécurisées, directement ici : manipulez-les, c'est fait pour. Les données sont fictives ; les calculs, eux, sont réels.",
    demoFacture: "Mini-facture",
    demoDashboard: "Tableau de bord financier",
    factureDesc:
      "Composez une facture : ajoutez des lignes, ajustez quantités et prix unitaires, choisissez le pays et le taux de TVA. Les totaux se recalculent instantanément.",
    dashboardDesc:
      "Un tableau de bord de suivi financier : recettes, dépenses, solde et marge calculés à partir des opérations. C'est la logique derrière AntelopePay.",
    factureTitre: "Facture",
    factureNo: "N° F-2026-0042",
    factureDate: "Émise le 01/12/2026",
    clientLabel: "Client",
    article: "Article",
    quantite: "Qté",
    prixUnitaire: "Prix unitaire",
    montant: "Montant",
    ajouterLigne: "Ajouter une ligne",
    totalHT: "Total HT",
    tva: "TVA",
    totalTTC: "Total TTC",
    tvaLabel: "Taux de TVA",
    paysLabel: "Pays",
    paysNE: "Niger",
    paysBE: "Belgique",
    entreprise: "Votre entreprise",
    devisCta: "Demander un logiciel comme celui-ci",
    dev: "Démo fictive — données d'exemple",
    kpiRecettes: "Recettes (12 mois)",
    kpiDepenses: "Dépenses (12 mois)",
    kpiSolde: "Solde net",
    kpiMarge: "Taux de marge",
    periode: "12 mois",
    legendeRecettes: "Recettes",
    legendeDepenses: "Dépenses",
    mouvements: "Mouvements récents",
    statutRegle: "Réglé",
    statutAttente: "En attente",
    essayerAp: "Ouvrir la démo AntelopePay",
    essayerApNote: "Démo en ligne · déploiement progressif",
    mois: ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"],
    transactions: [
      { date: "15/12", label: "Facture F-2026-0038 · Kanto SARL", montant: "+ 250 000", regle: true },
      { date: "12/12", label: "Encaissement mobile money · lot #12", montant: "+ 118 500", regle: true },
      { date: "09/12", label: "Facture F-2026-0037 · Ali Maïga", montant: "+ 92 000", regle: false },
      { date: "07/12", label: "Fournisseur · approvisionnement", montant: "− 145 000", regle: true },
      { date: "03/12", label: "Loyer équipement · décembre", montant: "− 60 000", regle: true },
    ],
  },
  en: {
    label: "Interactive lab",
    title: "Try what we know how to build",
    subtitle:
      "Two secure demos, right here: play with them, they are made for it. The data is fictional; the calculations are real.",
    demoFacture: "Mini-invoice",
    demoDashboard: "Financial dashboard",
    factureDesc:
      "Build an invoice: add lines, adjust quantities and unit prices, pick the country and VAT rate. Totals recalculate instantly.",
    dashboardDesc:
      "A financial tracking dashboard: revenue, expenses, balance and margin computed from operations. That is the logic behind AntelopePay.",
    factureTitre: "Invoice",
    factureNo: "No. F-2026-0042",
    factureDate: "Issued on 01 Dec 2026",
    clientLabel: "Client",
    article: "Item",
    quantite: "Qty",
    prixUnitaire: "Unit price",
    montant: "Amount",
    ajouterLigne: "Add a line",
    totalHT: "Total excl. VAT",
    tva: "VAT",
    totalTTC: "Total incl. VAT",
    tvaLabel: "VAT rate",
    paysLabel: "Country",
    paysNE: "Niger",
    paysBE: "Belgium",
    entreprise: "Your company",
    devisCta: "Request software like this",
    dev: "Fictional demo — sample data",
    kpiRecettes: "Revenue (12 months)",
    kpiDepenses: "Expenses (12 months)",
    kpiSolde: "Net balance",
    kpiMarge: "Margin rate",
    periode: "12 months",
    legendeRecettes: "Revenue",
    legendeDepenses: "Expenses",
    mouvements: "Recent transactions",
    statutRegle: "Settled",
    statutAttente: "Pending",
    essayerAp: "Open the AntelopePay demo",
    essayerApNote: "Online demo · progressive rollout",
    mois: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    transactions: [
      { date: "15 Dec", label: "Invoice F-2026-0038 · Kanto Ltd", montant: "+ 250,000", regle: true },
      { date: "12 Dec", label: "Mobile money collection · batch #12", montant: "+ 118,500", regle: true },
      { date: "09 Dec", label: "Invoice F-2026-0037 · Ali Maïga", montant: "+ 92,000", regle: false },
      { date: "07 Dec", label: "Supplier · restocking", montant: "− 145,000", regle: true },
      { date: "03 Dec", label: "Equipment lease · December", montant: "− 60,000", regle: true },
    ],
  },
} as const;

type Ligne = { description: string; quantite: number; prix: number };

/* Deux marchés : règles, devise et exemples propres à chacun. */
const MARCHES = {
  NE: {
    client: "Boutique Sahel SARL",
    taux: [19, 0],
    pas: 500,
    lignes: [
      { description: "Abonnement logiciel — 1 mois", quantite: 3, prix: 15_000 },
      { description: "Formation équipe (demi-journée)", quantite: 1, prix: 75_000 },
    ],
  },
  BE: {
    client: "Atelier Dupont SRL",
    taux: [21, 12, 6, 0],
    pas: 5,
    lignes: [
      { description: "Abonnement logiciel — 1 mois", quantite: 3, prix: 45 },
      { description: "Formation équipe (demi-journée)", quantite: 1, prix: 320 },
    ],
  },
} satisfies Record<string, { client: string; taux: number[]; pas: number; lignes: Ligne[] }>;

type CodeMarche = keyof typeof MARCHES;

/* Données mensuelles fictives (en milliers de FCFA), déterministes */
const RECETTES_MENSUELLES = [420, 380, 510, 460, 540, 590, 520, 610, 660, 700, 640, 760];
const DEPENSES_MENSUELLES = [310, 300, 360, 340, 390, 420, 380, 450, 480, 500, 460, 520];

export function InteractiveLab({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  const [onglet, setOnglet] = useState<"facture" | "dashboard">("facture");

  /* ── Formatage FCFA selon la langue ── */
  const fmt = useMemo(
    () =>
      new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
        maximumFractionDigits: 0,
      }),
    [locale],
  );
  const fcfa = (n: number) => `${fmt.format(n)} FCFA`;
  const euros = (n: number) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-BE" : "en-IE", {
      style: "currency",
      currency: "EUR",
    }).format(n);

  return (
    <section id="labo" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      {/* En-tête de section (même gabarit que les pages) */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {t.label}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Onglets de démonstration */}
      <div className="mx-auto mb-8 flex w-fit max-w-full items-center gap-1 rounded-full border border-border/70 bg-card p-1">
        <button
          type="button"
          onClick={() => setOnglet("facture")}
          aria-pressed={onglet === "facture"}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            onglet === "facture"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Receipt className="size-4" aria-hidden />
          {t.demoFacture}
        </button>
        <button
          type="button"
          onClick={() => setOnglet("dashboard")}
          aria-pressed={onglet === "dashboard"}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            onglet === "dashboard"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <LayoutDashboard className="size-4" aria-hidden />
          {t.demoDashboard}
        </button>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card p-1.5 shadow-xl shadow-primary/5">
        {onglet === "facture" ? (
          <DemoFacture t={t} fcfa={fcfa} euros={euros} />
        ) : (
          <DemoDashboard t={t} fcfa={fcfa} />
        )}
      </div>
    </section>
  );
}

/* ════════════════ DÉMO 1 : MINI-FACTURE ════════════════ */
type TexteLab = (typeof TEXTE)["fr"] | (typeof TEXTE)["en"];

function DemoFacture({
  t,
  fcfa,
  euros,
}: {
  t: TexteLab;
  fcfa: (n: number) => string;
  euros: (n: number) => string;
}) {
  const [pays, setPays] = useState<CodeMarche>("NE");
  const [lignes, setLignes] = useState<Ligne[]>(MARCHES.NE.lignes);
  const [tauxTva, setTauxTva] = useState(19);

  const marche = MARCHES[pays];
  const montantAffiche = pays === "BE" ? euros : fcfa;
  const totalHT = lignes.reduce((somme, l) => somme + l.quantite * l.prix, 0);
  const brut = (totalHT * tauxTva) / 100;
  const montantTva = pays === "BE" ? Math.round(brut * 100) / 100 : Math.round(brut);
  const totalTTC = totalHT + montantTva;

  function changerPays(code: CodeMarche) {
    setPays(code);
    setLignes(MARCHES[code].lignes);
    setTauxTva(MARCHES[code].taux[0]);
  }

  function majLigne(index: number, champ: keyof Ligne, valeur: string) {
    setLignes((anciennes) =>
      anciennes.map((ligne, i) => {
        if (i !== index) return ligne;
        if (champ === "description") return { ...ligne, description: valeur };
        const nombre = Number(valeur);
        return {
          ...ligne,
          [champ]: Number.isNaN(nombre) ? 0 : Math.max(0, nombre),
        };
      }),
    );
  }

  return (
    <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Éditeur */}
      <div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t.factureDesc}
        </p>

        <div className="mt-4 overflow-hidden rounded-xl border border-border/70">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">{t.article}</th>
                <th scope="col" className="w-16 px-2 py-2 font-semibold">{t.quantite}</th>
                <th scope="col" className="w-28 px-2 py-2 font-semibold">{t.prixUnitaire}</th>
                <th scope="col" className="w-28 px-2 py-2 text-right font-semibold">{t.montant}</th>
                <th scope="col" className="w-10 px-1 py-2">
                  <span className="sr-only">—</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, index) => (
                <tr key={index} className="border-t border-border/60">
                  <td className="px-2 py-1.5">
                    <input
                      type="text"
                      value={ligne.description}
                      onChange={(e) => majLigne(index, "description", e.target.value)}
                      aria-label={`${t.article} ${index + 1}`}
                      className="w-full rounded-md border border-transparent bg-transparent px-1.5 py-1.5 text-sm transition-colors hover:border-border focus:border-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      type="number"
                      min={0}
                      value={ligne.quantite}
                      onChange={(e) => majLigne(index, "quantite", e.target.value)}
                      aria-label={`${t.quantite} ${index + 1}`}
                      className="w-14 rounded-md border border-border/70 bg-background px-2 py-1.5 text-sm tabular-nums focus:border-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      type="number"
                      min={0}
                      step={marche.pas}
                      value={ligne.prix}
                      onChange={(e) => majLigne(index, "prix", e.target.value)}
                      aria-label={`${t.prixUnitaire} ${index + 1}`}
                      className="w-full rounded-md border border-border/70 bg-background px-2 py-1.5 text-sm tabular-nums focus:border-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-1.5 text-right font-medium tabular-nums">
                    {montantAffiche(ligne.quantite * ligne.prix)}
                  </td>
                  <td className="px-1 py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setLignes((anciennes) =>
                          anciennes.length > 1
                            ? anciennes.filter((_, i) => i !== index)
                            : anciennes,
                        )
                      }
                      aria-label={`Supprimer la ligne ${index + 1}`}
                      disabled={lignes.length <= 1}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setLignes((anciennes) => [
                ...anciennes,
                { description: "", quantite: 1, prix: 0 },
              ])
            }
          >
            <Plus className="size-4" aria-hidden />
            {t.ajouterLigne}
          </Button>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            {t.paysLabel}
            <select
              value={pays}
              onChange={(e) => changerPays(e.target.value as CodeMarche)}
              className="rounded-md border border-border/70 bg-background px-2 py-1.5 text-sm focus:border-primary focus:outline-none"
            >
              <option value="NE">{t.paysNE}</option>
              <option value="BE">{t.paysBE}</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            {t.tvaLabel}
            <select
              value={tauxTva}
              onChange={(e) => setTauxTva(Number(e.target.value))}
              className="rounded-md border border-border/70 bg-background px-2 py-1.5 text-sm focus:border-primary focus:outline-none"
            >
              {marche.taux.map((taux) => (
                <option key={taux} value={taux}>
                  {taux} %
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Aperçu facture */}
      <div className="flex flex-col rounded-xl border border-border/70 bg-background p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-base font-bold text-primary-foreground">
              LF
            </span>
            <div>
              <p className="text-sm font-bold">{t.entreprise}</p>
              <p className="text-xs text-muted-foreground">{t.factureNo}</p>
            </div>
          </div>
          <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            {t.factureDate}
          </span>
        </div>

        <div className="mt-4 rounded-lg bg-muted/50 px-3 py-2.5">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {t.clientLabel}
          </p>
          <p className="text-sm font-semibold">{marche.client}</p>
        </div>

        <dl className="mt-5 space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">{t.totalHT}</dt>
            <dd className="font-medium tabular-nums">{montantAffiche(totalHT)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">
              {t.tva} · {tauxTva} %
            </dt>
            <dd className="font-medium tabular-nums">{montantAffiche(montantTva)}</dd>
          </div>
          <div className="flex items-center justify-between border-t border-border/70 pt-3">
            <dt className="font-semibold">{t.totalTTC}</dt>
            <dd className="text-lg font-bold tabular-nums text-primary">
              {montantAffiche(totalTTC)}
            </dd>
          </div>
        </dl>

        <div className="mt-auto pt-6">
          <Button asChild className="btn-shine w-full">
            <a href="#contact">
              {t.devisCta}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════ DÉMO 2 : MINI TABLEAU DE BORD ════════════════ */
function DemoDashboard({ t, fcfa }: { t: TexteLab; fcfa: (n: number) => string }) {
  const totalRecettes = RECETTES_MENSUELLES.reduce((a, b) => a + b, 0);
  const totalDepenses = DEPENSES_MENSUELLES.reduce((a, b) => a + b, 0);
  const solde = totalRecettes - totalDepenses;
  const marge = Math.round((solde / totalRecettes) * 100);
  const maxValeur = Math.max(...RECETTES_MENSUELLES, ...DEPENSES_MENSUELLES);

  const kpis = [
    { label: t.kpiRecettes, valeur: fcfa(totalRecettes * 1000), icone: Banknote },
    { label: t.kpiDepenses, valeur: fcfa(totalDepenses * 1000), icone: Receipt },
    { label: t.kpiSolde, valeur: fcfa(solde * 1000), icone: TrendingUp },
    { label: t.kpiMarge, valeur: `${marge} %`, icone: FlaskConical },
  ];

  return (
    <div className="grid gap-6 p-4 sm:p-6">
      <p className="text-sm leading-relaxed text-muted-foreground">
        {t.dashboardDesc}
      </p>

      {/* KPI */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-border/70 bg-background p-4"
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <kpi.icone className="size-4" aria-hidden />
              <p className="text-xs font-medium">{kpi.label}</p>
            </div>
            <p className="mt-2 text-xl font-bold tabular-nums">{kpi.valeur}</p>
          </div>
        ))}
      </div>

      {/* Graphique à barres (recettes vs dépenses) */}
      <div className="rounded-xl border border-border/70 bg-background p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold">
            {t.kpiRecettes.split(" (")[0]} — {t.periode}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-full bg-primary" />
              {t.legendeRecettes}
            </span>
            <span className="flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-full bg-muted-foreground/60" />
              {t.legendeDepenses}
            </span>
          </div>
        </div>
        <div className="mt-4 flex h-40 items-end gap-1.5 sm:gap-2.5" role="img" aria-label={t.dashboardDesc}>
          {RECETTES_MENSUELLES.map((recette, index) => {
            const depense = DEPENSES_MENSUELLES[index];
            return (
              <div key={index} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-32 w-full items-end justify-center gap-0.5 sm:gap-1">
                  <span
                    className="w-1/2 max-w-6 rounded-t bg-primary/85"
                    style={{ height: `${Math.round((recette / maxValeur) * 100)}%` }}
                  />
                  <span
                    className="w-1/2 max-w-6 rounded-t bg-muted-foreground/50"
                    style={{ height: `${Math.round((depense / maxValeur) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground sm:text-xs">
                  {t.mois[index]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mouvements */}
      <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
        <p className="border-b border-border/60 px-4 py-3 text-sm font-semibold">
          {t.mouvements}
        </p>
        <ul className="divide-y divide-border/60">
          {t.transactions.map((transaction) => (
            <li
              key={transaction.label}
              className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {transaction.date}
                </span>
                <span className="truncate">{transaction.label}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    transaction.regle
                      ? "border border-primary/40 bg-primary/10 text-primary"
                      : "border border-border bg-muted/60 text-muted-foreground"
                  }`}
                >
                  {transaction.regle ? t.statutRegle : t.statutAttente}
                </span>
                <span
                  className={`w-24 text-right font-medium tabular-nums ${
                    transaction.montant.startsWith("+")
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {transaction.montant}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <Button asChild className="btn-shine">
          <a href={ANTELOPEPAY_DEMO_URL} target="_blank" rel="noopener noreferrer">
            {t.essayerAp}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          {t.dev} · {t.essayerApNote}
        </p>
      </div>
    </div>
  );
}
