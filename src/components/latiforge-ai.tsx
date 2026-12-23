"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OPTIONS_SCRIPT } from "@/lib/assistant/knowledge";

/* ════════════════════════════════════════════════════════════
   LATIFORGE AI — conseiller commercial conversationnel (v1.0)
   Accueille le visiteur, comprend son besoin, recommande les
   services et produits réels du studio, prépare un cahier des
   charges préliminaire puis transmet une demande de devis avec
   l'accord explicite du visiteur (via POST /api/contact).
   La conversation reste dans la session du navigateur ; rien
   n'est transmis sans la case de consentement cochée.
   ════════════════════════════════════════════════════════════ */

type Bulle = { role: "user" | "assistant"; content: string };

type Resume = {
  secteur: string | null;
  typeProjet: string | null;
  fonctionnalites: string[];
  budget: string | null;
  delai: string | null;
  notes: string | null;
};

const TEXTE = {
  fr: {
    badge: "LATIFORGE AI",
    role: "Conseiller projet · Studio Latiforge",
    accueil:
      "Bonjour, moi c'est LATIFORGE AI, conseiller projet chez Latiforge. Je comprends tout ce qu'on me dit : parlez-moi librement, avec vos mots, fautes comprises. Racontez-moi votre projet… ou posez-moi n'importe quelle question — culture générale, curiosités, on peut aussi simplement discuter. Je prépare votre cahier des charges quand vous serez prêt.",
    erreurApi: "L'assistant est momentanément indisponible. Réessayez dans un instant.",
    erreurServeur: "Impossible de joindre l'assistant. Vérifiez votre connexion.",
    placeholder: "Décrivez votre besoin… (max 1 500 caractères)",
    envoyer: "Envoyer",
    refuser: "Non, merci",
    cdcTitre: "Cahier des charges préliminaire",
    cdc: {
      secteur: "Secteur",
      typeProjet: "Type de projet",
      fonctionnalites: "Fonctionnalités",
      budget: "Budget estimé",
      delai: "Délai",
      notes: "Précisions",
    },
    cdcVide: "À préciser avec l'équipe",
    transmettre: "Transmettre ma demande de devis",
    coordonnees: "Où pouvons-nous vous répondre ?",
    consentement:
      "J'autorise la transmission de ce cahier des charges à Latiforge pour être recontacté(e). *",
    joindreConversation:
      "Joindre l'historique de cette conversation (facultatif — aide l'équipe à comprendre votre besoin)",
    notePrivee:
      "Votre conversation reste dans votre navigateur et n'est transmise que si vous l'acceptez.",
    recommencer: "Recommencer la conversation",
    retourChoix: "Configurateur guidé",
    succesTitre: "Demande transmise",
    succesTexte:
      "Merci ! Votre cahier des charges préparé avec l'assistant nous est parvenu. Nous revenons vers vous avec une première proposition, sans engagement.",
    succesWhatsApp: "Poursuivre sur WhatsApp",
    obligatoireNom: "Indiquez votre nom (2 caractères minimum).",
    obligatoireTel: "Indiquez un téléphone valide (8 chiffres minimum).",
    obligatoireConsentement: "Cochez la case de consentement pour transmettre.",
    erreurGenerique: "Une erreur est survenue. Réessayez.",
  },
  en: {
    badge: "LATIFORGE AI",
    role: "Project advisor · Latiforge studio",
    accueil:
      "Hello, I'm LATIFORGE AI, project advisor at Latiforge. I understand everything you tell me: talk freely, in your own words, typos included. Tell me about your project… or ask me anything — general knowledge, fun facts, we can also just chat. I'll prepare your specification whenever you're ready.",
    erreurApi: "The assistant is temporarily unavailable. Please try again in a moment.",
    erreurServeur: "Cannot reach the assistant. Check your connection.",
    placeholder: "Describe your need… (max 1,500 characters)",
    envoyer: "Send",
    refuser: "No, thanks",
    cdcTitre: "Preliminary specification",
    cdc: {
      secteur: "Industry",
      typeProjet: "Project type",
      fonctionnalites: "Features",
      budget: "Estimated budget",
      delai: "Timeline",
      notes: "Details",
    },
    cdcVide: "To be confirmed with the team",
    transmettre: "Send my quote request",
    coordonnees: "Where can we reach you?",
    consentement:
      "I agree to send this specification to Latiforge so they can contact me. *",
    joindreConversation:
      "Attach this conversation's history (optional — helps the team understand your need)",
    notePrivee:
      "Your conversation stays in your browser and is only sent if you agree.",
    recommencer: "Restart the conversation",
    retourChoix: "Guided configurator",
    succesTitre: "Request sent",
    succesTexte:
      "Thank you! The specification prepared with the assistant has reached us. We will come back to you with a first proposal, no commitment.",
    succesWhatsApp: "Continue on WhatsApp",
    obligatoireNom: "Enter your name (2 characters minimum).",
    obligatoireTel: "Enter a valid phone number (8 digits minimum).",
    obligatoireConsentement: "Tick the consent box to send the request.",
    erreurGenerique: "Something went wrong. Please try again.",
  },
} as const;

export function LatiforgeAI({
  locale = "fr",
  onRetourChoix,
}: {
  locale?: "fr" | "en";
  onRetourChoix?: () => void;
}) {
  const t = TEXTE[locale];
  const [messages, setMessages] = useState<Bulle[]>([]);
  const [propositions, setPropositions] = useState<string[]>([...OPTIONS_SCRIPT[locale].secteurs]);
  const [resume, setResume] = useState<Resume | null>(null);
  const [proposerResume, setProposerResume] = useState(false);
  const [saisie, setSaisie] = useState("");
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  /* Transmission de la demande */
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [consentement, setConsentement] = useState(false);
  const [inclureConversation, setInclureConversation] = useState(false);
  const [statut, setStatut] = useState<"repos" | "envoi" | "succes">("repos");
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [erreursChamp, setErreursChamp] = useState<Record<string, string>>({});

  const zoneRef = useRef<HTMLDivElement>(null);
  const conversationRef = useRef<Bulle[]>([]);

  /* Message d'accueil affiché localement (sans appel API) */
  useEffect(() => {
    setMessages([{ role: "assistant", content: t.accueil }]);
  }, [locale]);

  /* Défilement automatique vers la dernière bulle */
  useEffect(() => {
    zoneRef.current?.scrollTo({ top: zoneRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, chargement]);

  async function envoyer(contenu: string) {
    const texte = contenu.trim().slice(0, 1500);
    if (!texte || chargement) return;
    setErreur(null);
    setSaisie("");

    const historique = [...conversationRef.current, { role: "user" as const, content: texte }];
    setMessages(historique);
    conversationRef.current = historique;
    setChargement(true);
    setPropositions([]);

    try {
      const reponse = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: historique }),
      });
      const donnees = (await reponse.json()) as {
        ok: boolean;
        message?: string;
        reponse?: string;
        propositions?: string[];
        resume?: Resume | null;
        proposerResume?: boolean;
      };

      if (!reponse.ok || !donnees.ok || !donnees.reponse) {
        setErreur(donnees.message ?? t.erreurApi);
        return;
      }

      const nouvelle = [...conversationRef.current, { role: "assistant" as const, content: donnees.reponse }];
      conversationRef.current = nouvelle;
      setMessages(nouvelle);
      setPropositions(donnees.propositions ?? []);
      if (donnees.resume) setResume(donnees.resume);
      if (donnees.proposerResume) setProposerResume(true);
    } catch {
      setErreur(t.erreurServeur);
    } finally {
      setChargement(false);
    }
  }

  function recommencer() {
    conversationRef.current = [];
    setMessages([{ role: "assistant", content: t.accueil }]);
    setPropositions([...OPTIONS_SCRIPT[locale].secteurs]);
    setResume(null);
    setProposerResume(false);
    setErreur(null);
    setConsentement(false);
    setInclureConversation(false);
    setStatut("repos");
  }

  /* Message de devis construit depuis le cahier des charges */
  function messageDevis(): string {
    const cdc = resume;
    if (!cdc) return "";
    if (locale === "fr") {
      return [
        "Bonjour Latiforge, voici le cahier des charges préliminaire préparé avec votre assistant IA.",
        `Secteur : ${cdc.secteur ?? "à préciser"}.`,
        `Type de projet : ${cdc.typeProjet ?? "à préciser"}.`,
        `Fonctionnalités : ${cdc.fonctionnalites.length > 0 ? cdc.fonctionnalites.join(", ") : "à préciser"}.`,
        `Budget estimé : ${cdc.budget ?? "à déterminer ensemble"}.`,
        `Délai souhaité : ${cdc.delai ?? "à définir"}.`,
        cdc.notes ? `Précisions : ${cdc.notes}.` : "",
        "Merci de me proposer une solution adaptée.",
      ]
        .filter(Boolean)
        .join("\n");
    }
    return [
      "Hello Latiforge, here is the preliminary specification prepared with your AI assistant.",
      `Industry: ${cdc.secteur ?? "to be confirmed"}.`,
      `Project type: ${cdc.typeProjet ?? "to be confirmed"}.`,
      `Features: ${cdc.fonctionnalites.length > 0 ? cdc.fonctionnalites.join(", ") : "to be confirmed"}.`,
      `Estimated budget: ${cdc.budget ?? "to be decided together"}.`,
      `Desired timeline: ${cdc.delai ?? "to be defined"}.`,
      cdc.notes ? `Details: ${cdc.notes}.` : "",
      "Please suggest a suitable solution.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function transmettre(evenement: FormEvent<HTMLFormElement>) {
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
    if (!consentement) {
      setErreur(t.obligatoireConsentement);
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
          message: messageDevis(),
          details: {
            source: "assistant-ia",
            resume,
            ...(inclureConversation ? { conversation: conversationRef.current } : {}),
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
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {whatsappUrl ? (
            <Button asChild className="btn-shine">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" aria-hidden />
                {t.succesWhatsApp}
              </a>
            </Button>
          ) : null}
          <Button variant="outline" onClick={recommencer}>
            <RotateCcw className="size-4" aria-hidden />
            {t.recommencer}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-border/70 bg-card">
        {/* En-tête de l'assistant */}
        <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-muted/40 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-primary/30">
              <Sparkles className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight">{t.badge}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {onRetourChoix ? (
              <Button variant="ghost" size="sm" onClick={onRetourChoix} className="px-2.5 text-xs sm:px-3">
                {t.retourChoix}
              </Button>
            ) : null}
            <Button variant="ghost" size="sm" onClick={recommencer} aria-label={t.recommencer}>
              <RotateCcw className="size-4" aria-hidden />
            </Button>
          </div>
        </div>

        {/* Fil de conversation */}
        <div
          ref={zoneRef}
          className="max-h-[26rem] space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
          aria-live="polite"
        >
          {messages.map((bulle, index) => (
            <div
              key={index}
              className={`flex gap-3 ${bulle.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {bulle.role === "assistant" ? (
                <span
                  aria-hidden
                  className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
                >
                  <Sparkles className="size-3.5" />
                </span>
              ) : null}
              <div
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  bulle.role === "user"
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border border-border/60 bg-background text-foreground"
                }`}
              >
                {bulle.content}
              </div>
            </div>
          ))}
          {chargement ? (
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary"
              >
                <Sparkles className="size-3.5" />
              </span>
              <span className="rounded-2xl rounded-bl-sm border border-border/60 bg-background px-4 py-2.5">
                <Loader2 className="size-4 animate-spin text-muted-foreground" aria-hidden />
              </span>
            </div>
          ) : null}

          {/* Cahier des charges préliminaire */}
          {resume ? (
            <div className="rounded-2xl border border-primary/40 bg-primary/5 p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                {t.cdcTitre}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {(
                  [
                    [t.cdc.secteur, resume.secteur],
                    [t.cdc.typeProjet, resume.typeProjet],
                    [t.cdc.fonctionnalites, resume.fonctionnalites.join(", ") || null],
                    [t.cdc.budget, resume.budget],
                    [t.cdc.delai, resume.delai],
                    [t.cdc.notes, resume.notes],
                  ] as const
                ).map(([label, valeur]) => (
                  <li key={label} className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground">{label}</span>
                    <span className="text-right font-medium">{valeur ?? t.cdcVide}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Formulaire de transmission (avec consentement) */}
          {proposerResume && resume ? (
            <form
              onSubmit={transmettre}
              noValidate
              className="rounded-2xl border border-border/70 bg-background p-4 sm:p-5"
            >
              <p className="text-sm font-bold">{t.coordonnees}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ai-nom">Nom / Name *</Label>
                  <Input
                    id="ai-nom"
                    autoComplete="name"
                    placeholder={locale === "fr" ? "Votre nom" : "Your name"}
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    aria-invalid={Boolean(erreursChamp.nom)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ai-telephone">Téléphone / Phone (WhatsApp) *</Label>
                  <Input
                    id="ai-telephone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+32 470 00 00 00"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    aria-invalid={Boolean(erreursChamp.telephone)}
                    required
                  />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Label htmlFor="ai-email">E-mail ({locale === "fr" ? "facultatif" : "optional"})</Label>
                <Input
                  id="ai-email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <input
                  type="checkbox"
                  checked={consentement}
                  onChange={(e) => setConsentement(e.target.checked)}
                  className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]"
                />
                {t.consentement}
              </label>
              <label className="mt-2.5 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <input
                  type="checkbox"
                  checked={inclureConversation}
                  onChange={(e) => setInclureConversation(e.target.checked)}
                  className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]"
                />
                {t.joindreConversation}
              </label>
              <p className="mt-3 text-[11px] text-muted-foreground/80">{t.notePrivee}</p>
              <Button
                type="submit"
                size="lg"
                className="btn-shine mt-5 w-full sm:w-auto"
                disabled={statut === "envoi"}
              >
                {statut === "envoi" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    …
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden />
                    {t.transmettre}
                  </>
                )}
              </Button>
            </form>
          ) : null}
        </div>

        {/* Suggestions cliquables */}
        {propositions.length > 0 && !chargement ? (
          <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-6">
            {propositions.map((proposition) => (
              <button
                key={proposition}
                type="button"
                onClick={() => envoyer(proposition)}
                className="rounded-full border border-primary/40 bg-primary/5 px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {proposition}
              </button>
            ))}
          </div>
        ) : null}

        {/* Saisie */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            envoyer(saisie);
          }}
          className="flex items-center gap-2 border-t border-border/60 bg-muted/40 px-4 py-3 sm:px-6"
        >
          <Input
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            placeholder={t.placeholder}
            maxLength={1500}
            aria-label={t.placeholder}
            className="flex-1"
          />
          <Button type="submit" size="icon" aria-label={t.envoyer} disabled={chargement || !saisie.trim()}>
            {chargement ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <Send className="size-4" aria-hidden />
            )}
          </Button>
        </form>
      </div>

      {erreur ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {erreur}
        </p>
      ) : null}
    </div>
  );
}
