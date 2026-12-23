"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Globe,
  Hammer,
  Layers,
  Loader2,
  MessageCircle,
  Send,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LatiforgeAI } from "@/components/latiforge-ai";

/* ════════════════════════════════════════════════════════════
   CONFIGURATEUR INTELLIGENT DE PROJET — v2.0
   Deux chemins vers la même demande structurée :
   - LATIFORGE AI : conversation avec le conseiller IA, qui
     prépare un cahier des charges préliminaire transmis avec
     l'accord du visiteur ;
   - Mode manuel : Secteur → Type de projet → Fonctionnalités →
     Budget & délai → Coordonnées.
   Les fourchettes de budget sont déclarées par le visiteur — elles
   servent à cadrer la discussion, ce ne sont pas des tarifs.
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Configurateur intelligent",
    title: "Configurez votre projet en 2 minutes",
    subtitle:
      "Décrivez ce que vous imaginez — à l'assistant IA ou étape par étape : vous obtenez une demande structurée et une proposition claire. Sans engagement.",
    modeTitre: "Comment souhaitez-vous démarrer ?",
    modeIaTitre: "Décrire mon projet à l'assistant IA",
    modeIaTexte:
      "Échangez avec LATIFORGE AI : il comprend votre besoin, recommande la solution adaptée et prépare un cahier des charges préliminaire, transmissible avec votre accord.",
    modeIaBadge: "Nouveau",
    modeManuelTitre: "Configurer moi-même",
    modeManuelTexte:
      "Cinq étapes guidées : secteur, type de projet, fonctionnalités, budget & délai, coordonnées.",
    changerMethode: "Changer de méthode",
    etape: "Étape",
    sur: "sur",
    etapes: ["Secteur", "Type de projet", "Fonctionnalités", "Budget & délai", "Contact"],
    questionSecteur: "Votre secteur d'activité",
    questionType: "Quel type de projet ?",
    questionFonctionnalites: "Fonctionnalités souhaitées",
    questionFonctionnalitesNote: "Sélectionnez tout ce qui vous intéresse — même les idées de plus tard.",
    questionBudget: "Budget estimé",
    questionBudgetNote:
      "Fourchettes indicatives, à titre personnel : elles nous aident à cadrer la proposition, rien n'est figé.",
    questionDelai: "Délai souhaité",
    recapTitre: "Vos choix",
    coordonneesTitre: "Où pouvons-nous vous répondre ?",
    resumeTitre: "Résumé de votre projet",
    modifier: "Modifier",
    messageLabel: "Votre demande (modifiable)",
    envoyer: "Envoyer ma demande de devis",
    envoiEnCours: "Envoi en cours…",
    succesTitre: "Demande bien reçue",
    succesTexte:
      "Merci ! Votre projet configuré nous est parvenu avec tous les détails. Nous revenons vers vous avec une première proposition.",
    succesWhatsApp: "Poursuivre sur WhatsApp",
    erreurGenerique: "Une erreur est survenue. Réessayez.",
    erreurServeur: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    suivant: "Continuer",
    retour: "Retour",
    obligatoireNom: "Indiquez votre nom (2 caractères minimum).",
    obligatoireTel: "Indiquez un téléphone valide (8 chiffres minimum).",
    selectionMin: "Sélectionnez au moins une fonctionnalité.",
    secteurs: [
      "Commerce & retail",
      "Restauration & hôtellerie",
      "Santé & clinique",
      "Éducation & formation",
      "Logistique & transport",
      "Services professionnels",
      "Autre secteur",
    ],
    types: [
      "Site web professionnel",
      "Application web",
      "Logiciel de gestion sur mesure",
      "Plateforme SaaS",
      "Application mobile",
      "Solution fintech ou IA",
      "Je ne sais pas encore — conseillez-moi",
    ],
    fonctionnalites: [
      "Facturation & devis",
      "Paiement en ligne (mobile money, carte)",
      "Gestion de stock & inventaire",
      "Tableaux de bord & rapports",
      "Comptes utilisateurs & permissions",
      "Notifications (SMS, e-mail)",
      "Application installable (PWA)",
      "Intelligence artificielle & automatisation",
    ],
    budgets: [
      "Moins de 500 000 FCFA (~750 €)",
      "500 000 à 1 500 000 FCFA (~750 à 2 300 €)",
      "1 500 000 à 5 000 000 FCFA (~2 300 à 7 600 €)",
      "Plus de 5 000 000 FCFA (> 7 600 €)",
      "À déterminer ensemble",
    ],
    delais: [
      "Dès que possible (moins d'un mois)",
      "1 à 3 mois",
      "3 à 6 mois",
      "Flexible — je planifie à l'avance",
    ],
  },
  en: {
    label: "Smart project configurator",
    title: "Configure your project in 2 minutes",
    subtitle:
      "Describe what you have in mind — with the AI advisor or step by step: you end up with a structured request and a clear proposal. No commitment.",
    modeTitre: "How would you like to start?",
    modeIaTitre: "Describe my project to the AI advisor",
    modeIaTexte:
      "Talk with LATIFORGE AI: it understands your need, recommends the right solution and prepares a preliminary specification you can send with your consent.",
    modeIaBadge: "New",
    modeManuelTitre: "Configure it myself",
    modeManuelTexte:
      "Five guided steps: industry, project type, features, budget & timeline, contact details.",
    changerMethode: "Change method",
    etape: "Step",
    sur: "of",
    etapes: ["Sector", "Project type", "Features", "Budget & timeline", "Contact"],
    questionSecteur: "Your industry",
    questionType: "What kind of project?",
    questionFonctionnalites: "Desired features",
    questionFonctionnalitesNote: "Select everything that interests you — even later ideas.",
    questionBudget: "Estimated budget",
    questionBudgetNote:
      "Indicative personal ranges: they help us frame the proposal, nothing is fixed.",
    questionDelai: "Desired timeline",
    recapTitre: "Your choices",
    coordonneesTitre: "Where can we reach you?",
    resumeTitre: "Project summary",
    modifier: "Edit",
    messageLabel: "Your request (editable)",
    envoyer: "Send my quote request",
    envoiEnCours: "Sending…",
    succesTitre: "Request received",
    succesTexte:
      "Thank you! Your configured project has reached us with all the details. We will come back to you with a first proposal.",
    succesWhatsApp: "Continue on WhatsApp",
    erreurGenerique: "Something went wrong. Please try again.",
    erreurServeur: "Cannot reach the server. Check your connection and try again.",
    suivant: "Continue",
    retour: "Back",
    obligatoireNom: "Enter your name (2 characters minimum).",
    obligatoireTel: "Enter a valid phone number (8 digits minimum).",
    selectionMin: "Select at least one feature.",
    secteurs: [
      "Commerce & retail",
      "Restaurants & hospitality",
      "Health & clinics",
      "Education & training",
      "Logistics & transport",
      "Professional services",
      "Other industry",
    ],
    types: [
      "Professional website",
      "Web application",
      "Custom management software",
      "SaaS platform",
      "Mobile application",
      "Fintech or AI solution",
      "Not sure yet — advise me",
    ],
    fonctionnalites: [
      "Invoicing & quotes",
      "Online payments (mobile money, card)",
      "Inventory & stock management",
      "Dashboards & reports",
      "User accounts & permissions",
      "Notifications (SMS, e-mail)",
      "Installable app (PWA)",
      "Artificial intelligence & automation",
    ],
    budgets: [
      "Under FCFA 500,000 (~€750)",
      "FCFA 500,000–1,500,000 (~€750–2,300)",
      "FCFA 1,500,000–5,000,000 (~€2,300–7,600)",
      "Over FCFA 5,000,000 (> €7,600)",
      "To be decided together",
    ],
    delais: [
      "As soon as possible (under a month)",
      "1 to 3 months",
      "3 to 6 months",
      "Flexible — planning ahead",
    ],
  },
} as const;

const ICONES_SECTEUR = [Store, Store, Sparkles, Globe, Layers, Wrench, Wrench];
const ICONES_TYPES = [Globe, Layers, Hammer, Layers, Smartphone, Sparkles, Sparkles];

export function ProjectConfigurator({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  const [mode, setMode] = useState<"choix" | "ia" | "manuel">("choix");
  const [etape, setEtape] = useState(0);
  const [secteur, setSecteur] = useState<number | null>(null);
  const [typeProjet, setTypeProjet] = useState<number | null>(null);
  const [fonctionnalites, setFonctionnalites] = useState<number[]>([]);
  const [budget, setBudget] = useState<number | null>(null);
  const [delai, setDelai] = useState<number | null>(null);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [messageModifie, setMessageModifie] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [statut, setStatut] = useState<"repos" | "envoi" | "succes">("repos");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [erreursChamp, setErreursChamp] = useState<Record<string, string>>({});

  /* Message de demande généré à partir des choix (éditable ensuite) */
  const messageGenere = useMemo(() => {
    if (locale === "fr") {
      return [
        "Bonjour Latiforge, je souhaite un devis pour un projet.",
        `Secteur d'activité : ${secteur !== null ? t.secteurs[secteur] : "—"}.`,
        `Type de projet : ${typeProjet !== null ? t.types[typeProjet] : "—"}.`,
        `Fonctionnalités souhaitées : ${
          fonctionnalites.length > 0
            ? fonctionnalites.map((i) => t.fonctionnalites[i]).join(", ")
            : "—"
        }.`,
        `Budget estimé : ${budget !== null ? t.budgets[budget] : "—"}.`,
        `Délai souhaité : ${delai !== null ? t.delais[delai] : "—"}.`,
        "Merci de me proposer une solution adaptée.",
      ].join("\n");
    }
    return [
      "Hello Latiforge, I would like a quote for a project.",
      `Industry: ${secteur !== null ? t.secteurs[secteur] : "—"}.`,
      `Project type: ${typeProjet !== null ? t.types[typeProjet] : "—"}.`,
      `Desired features: ${
        fonctionnalites.length > 0
          ? fonctionnalites.map((i) => t.fonctionnalites[i]).join(", ")
          : "—"
      }.`,
      `Estimated budget: ${budget !== null ? t.budgets[budget] : "—"}.`,
      `Desired timeline: ${delai !== null ? t.delais[delai] : "—"}.`,
      "Please suggest a suitable solution.",
    ].join("\n");
  }, [locale, t, secteur, typeProjet, fonctionnalites, budget, delai]);

  const message = messageModifie ?? messageGenere;

  const recap = [
    { label: t.etapes[0], valeur: secteur !== null ? t.secteurs[secteur] : null, retour: 0 },
    { label: t.etapes[1], valeur: typeProjet !== null ? t.types[typeProjet] : null, retour: 1 },
    {
      label: t.etapes[2],
      valeur:
        fonctionnalites.length > 0
          ? fonctionnalites.map((i) => t.fonctionnalites[i]).join(", ")
          : null,
      retour: 2,
    },
    {
      label: t.etapes[3],
      valeur:
        budget !== null && delai !== null
          ? `${t.budgets[budget]} · ${t.delais[delai]}`
          : budget !== null
            ? t.budgets[budget]
            : delai !== null
              ? t.delais[delai]
              : null,
      retour: 3,
    },
  ];

  function basculerFonctionnalite(index: number) {
    setFonctionnalites((anciennes) =>
      anciennes.includes(index)
        ? anciennes.filter((i) => i !== index)
        : [...anciennes, index],
    );
  }

  function continuer() {
    setErreur(null);
    if (etape === 2 && fonctionnalites.length === 0) {
      setErreur(t.selectionMin);
      return;
    }
    setEtape((e) => Math.min(e + 1, 4));
  }

  async function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    setErreur(null);
    setErreursChamp({});

    if (nom.trim().length < 2) {
      setErreur(t.obligatoireNom);
      return;
    }
    if ((telephone.match(/\d/g) ?? []).length < 8) {
      setErreur(t.obligatoireTel);
      return;
    }

    setStatut("envoi");
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "devis",
          nom,
          telephone,
          email,
          message,
          details: {
            source: "configurateur",
            secteur: secteur !== null ? t.secteurs[secteur] : null,
            typeProjet: typeProjet !== null ? t.types[typeProjet] : null,
            fonctionnalites: fonctionnalites.map((i) => t.fonctionnalites[i]),
            budget: budget !== null ? t.budgets[budget] : null,
            delai: delai !== null ? t.delais[delai] : null,
          },
        }),
      });
      const donnees = (await reponse.json()) as {
        ok: boolean;
        whatsappUrl?: string;
        errors?: Record<string, string>;
        message?: string;
      };

      if (reponse.ok && donnees.ok) {
        setWhatsappUrl(donnees.whatsappUrl ?? null);
        setStatut("succes");
        return;
      }

      setErreursChamp(donnees.errors ?? {});
      setErreur(donnees.message ?? t.erreurGenerique);
      setStatut("repos");
    } catch {
      setErreur(t.erreurServeur);
      setStatut("repos");
    }
  }

  /* ── Écran de confirmation ── */
  if (statut === "succes") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-primary/40 bg-card p-8 text-center sm:p-10"
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" aria-hidden />
        </div>
        <h3 className="mt-5 text-xl font-bold">{t.succesTitre}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t.succesTexte}
        </p>
        {whatsappUrl ? (
          <Button asChild className="btn-shine mt-7">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" aria-hidden />
              {t.succesWhatsApp}
            </a>
          </Button>
        ) : null}
      </div>
    );
  }

  /* ── Mode assistant IA : LATIFORGE AI prend le relais ── */
  if (mode === "ia") {
    return <LatiforgeAI locale={locale} onRetourChoix={() => setMode("choix")} />;
  }

  /* ── Écran de choix de méthode ── */
  if (mode === "choix") {
    return (
      <div className="mx-auto max-w-3xl">
        <h3 className="text-center text-lg font-bold">{t.modeTitre}</h3>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMode("ia")}
            className="group relative flex flex-col rounded-2xl border border-primary/50 bg-primary/5 p-6 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_40px_-12px_oklch(0.7_0.19_45/0.35)]"
          >
            <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
              {t.modeIaBadge}
            </span>
            <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-primary/30">
              <Sparkles className="size-5" aria-hidden />
            </span>
            <span className="mt-4 font-bold">{t.modeIaTitre}</span>
            <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.modeIaTexte}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMode("manuel")}
            className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <SlidersHorizontal className="size-5" aria-hidden />
            </span>
            <span className="mt-4 font-bold">{t.modeManuelTitre}</span>
            <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.modeManuelTexte}
            </span>
          </button>
        </div>
      </div>
    );
  }

  const carteOption =
    "flex items-center gap-3 rounded-xl border border-border/70 bg-background p-4 text-left text-sm transition-colors hover:border-primary/50";
  const carteActive = "border-primary bg-primary/10 text-foreground";

  return (
    <div className="mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => setMode("choix")}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronLeft className="size-3.5" aria-hidden />
        {t.changerMethode}
      </button>

      {/* Indicateur d'étapes */}
      <ol className="mb-8 flex items-center justify-between gap-1" aria-label={t.etape}>
        {t.etapes.map((nomEtape, index) => (
          <li key={nomEtape} className="flex flex-1 flex-col items-center gap-1.5">
            <span
              aria-current={index === etape ? "step" : undefined}
              className={`flex size-8 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                index < etape
                  ? "border-primary bg-primary text-primary-foreground"
                  : index === etape
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground"
              }`}
            >
              {index < etape ? <CheckCircle2 className="size-4" aria-hidden /> : index + 1}
            </span>
            <span
              className={`hidden text-center text-[11px] leading-tight sm:block ${
                index === etape ? "font-semibold text-foreground" : "text-muted-foreground"
              }`}
            >
              {nomEtape}
            </span>
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t.etape} {etape + 1} {t.sur} 5
        </p>

        {/* ÉTAPE 1 : secteur */}
        {etape === 0 ? (
          <div className="mt-4">
            <h3 className="text-lg font-bold">{t.questionSecteur}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.secteurs.map((libelle, index) => (
                <button
                  key={libelle}
                  type="button"
                  onClick={() => {
                    setSecteur(index);
                    setEtape(1);
                  }}
                  aria-pressed={secteur === index}
                  className={`${carteOption} ${secteur === index ? carteActive : ""}`}
                >
                  <IconeRonde icone={ICONES_SECTEUR[index]} />
                  {libelle}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* ÉTAPE 2 : type de projet */}
        {etape === 1 ? (
          <div className="mt-4">
            <h3 className="text-lg font-bold">{t.questionType}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.types.map((libelle, index) => (
                <button
                  key={libelle}
                  type="button"
                  onClick={() => {
                    setTypeProjet(index);
                    setEtape(2);
                  }}
                  aria-pressed={typeProjet === index}
                  className={`${carteOption} ${typeProjet === index ? carteActive : ""}`}
                >
                  <IconeRonde icone={ICONES_TYPES[index]} />
                  {libelle}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* ÉTAPE 3 : fonctionnalités */}
        {etape === 2 ? (
          <div className="mt-4">
            <h3 className="text-lg font-bold">{t.questionFonctionnalites}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.questionFonctionnalitesNote}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {t.fonctionnalites.map((libelle, index) => (
                <button
                  key={libelle}
                  type="button"
                  onClick={() => basculerFonctionnalite(index)}
                  aria-pressed={fonctionnalites.includes(index)}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    fonctionnalites.includes(index)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {libelle}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* ÉTAPE 4 : budget + délai */}
        {etape === 3 ? (
          <div className="mt-4">
            <h3 className="text-lg font-bold">{t.questionBudget}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t.questionBudgetNote}</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {t.budgets.map((libelle, index) => (
                <button
                  key={libelle}
                  type="button"
                  onClick={() => setBudget(index)}
                  aria-pressed={budget === index}
                  className={`${carteOption} ${budget === index ? carteActive : ""}`}
                >
                  <IconeRonde icone={Hammer} />
                  {libelle}
                </button>
              ))}
            </div>
            <h3 className="mt-8 text-lg font-bold">{t.questionDelai}</h3>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {t.delais.map((libelle, index) => (
                <button
                  key={libelle}
                  type="button"
                  onClick={() => setDelai(index)}
                  aria-pressed={delai === index}
                  className={`${carteOption} ${delai === index ? carteActive : ""}`}
                >
                  <IconeRonde icone={Wrench} />
                  {libelle}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* ÉTAPE 5 : récap + coordonnées */}
        {etape === 4 ? (
          <form onSubmit={envoyer} noValidate className="mt-4">
            <h3 className="text-lg font-bold">{t.coordonneesTitre}</h3>

            {/* Récapitulatif des choix */}
            <div className="mt-5 rounded-xl border border-border/70 bg-background p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t.resumeTitre}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {recap.map((ligne) =>
                  ligne.valeur ? (
                    <li key={ligne.label} className="flex items-start justify-between gap-3">
                      <span className="shrink-0 text-muted-foreground">{ligne.label}</span>
                      <span className="flex items-center gap-2 text-right font-medium">
                        <span className="max-w-[16rem] sm:max-w-xs truncate" title={ligne.valeur}>
                          {ligne.valeur}
                        </span>
                        <button
                          type="button"
                          onClick={() => setEtape(ligne.retour)}
                          className="text-xs font-semibold text-primary underline-offset-2 hover:underline"
                        >
                          {t.modifier}
                        </button>
                      </span>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="config-nom">Nom / Name *</Label>
                <Input
                  id="config-nom"
                  autoComplete="name"
                  placeholder={locale === "fr" ? "Votre nom" : "Your name"}
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  aria-invalid={Boolean(erreursChamp.nom)}
                  required
                />
                {erreursChamp.nom ? (
                  <p className="text-xs text-destructive">{erreursChamp.nom}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="config-telephone">Téléphone / Phone (WhatsApp) *</Label>
                <Input
                  id="config-telephone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+227 90 00 00 00"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  aria-invalid={Boolean(erreursChamp.telephone)}
                  required
                />
                {erreursChamp.telephone ? (
                  <p className="text-xs text-destructive">{erreursChamp.telephone}</p>
                ) : null}
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <Label htmlFor="config-email">E-mail ({locale === "fr" ? "facultatif" : "optional"})</Label>
              <Input
                id="config-email"
                type="email"
                autoComplete="email"
                placeholder="vous@entreprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(erreursChamp.email)}
              />
              {erreursChamp.email ? (
                <p className="text-xs text-destructive">{erreursChamp.email}</p>
              ) : null}
            </div>

            <div className="mt-5 space-y-2">
              <Label htmlFor="config-message">{t.messageLabel}</Label>
              <textarea
                id="config-message"
                rows={6}
                value={message}
                onChange={(e) => setMessageModifie(e.target.value)}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="submit"
                size="lg"
                className="btn-shine"
                disabled={statut === "envoi"}
              >
                {statut === "envoi" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    {t.envoiEnCours}
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden />
                    {t.envoyer}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEtape(3)}
                className="justify-start"
              >
                <ChevronLeft className="size-4" aria-hidden />
                {t.retour}
              </Button>
            </div>
          </form>
        ) : null}

        {erreur ? (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {erreur}
          </p>
        ) : null}

        {/* Navigation des étapes 1-3 */}
        {etape >= 1 && etape <= 3 ? (
          <div className="mt-8 flex items-center justify-between">
            <Button type="button" variant="ghost" onClick={() => setEtape((e) => e - 1)}>
              <ChevronLeft className="size-4" aria-hidden />
              {t.retour}
            </Button>
            <Button type="button" onClick={continuer} className="btn-shine">
              {t.suivant}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* Petit rond d'icône réutilisé dans les cartes d'option */
function IconeRonde({ icone: Icone }: { icone: typeof Globe }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Icone className="size-4.5" aria-hidden />
    </span>
  );
}
