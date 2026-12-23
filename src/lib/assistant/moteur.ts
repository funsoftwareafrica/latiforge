/* ════════════════════════════════════════════════════════════
   LATIFORGE AI — moteur de qualification scripté (v1.0)
   Fallback déterministe quand aucun modèle de langage n'est
   configuré : la conversation est guidée par des questions
   fermées (chips) et la FAQ est servie par mots-clés. Le
   visiteur obtient toujours un cahier des charges structuré.
   ════════════════════════════════════════════════════════════ */

import { OPTIONS_SCRIPT, type Locale } from "./knowledge";

export type ReponseMoteur = {
  reponse: string;
  propositions: string[];
  resume: {
    secteur: string | null;
    typeProjet: string | null;
    fonctionnalites: string[];
    budget: string | null;
    delai: string | null;
    notes: string | null;
  } | null;
  proposerResume: boolean;
};

type Message = { role: "user" | "assistant"; content: string };

/* Mots-clés FAQ par thème — le libellé sert de clé commune FR/EN */
const MOTS_CLES_FAQ: { cle: string; fr: string[]; en: string[] }[] = [
  { cle: "Qui est Latiforge", fr: ["tu es qui", "qui es-tu", "qui êtes", "tu fais quoi", "vous faites quoi", "que faites", "c'est quoi latiforge", "c quoi latiforge", "présente-toi", "présente toi", "présentez"], en: ["who are you", "what do you do", "what is latiforge", "tell me about", "about you"] },
  { cle: "Devis et tarifs", fr: ["prix", "tarif", "coût", "combien", "budget ?", "cher", "gratuit"], en: ["price", "cost", "how much", "pricing", "expensive", "free"] },
  { cle: "Devis et tarifs", fr: ["devis"], en: ["quote"] },
  { cle: "European clients", fr: ["europe", "belgique", "france", "étranger"], en: ["europe", "belgium", "abroad"] },
  { cle: "Remote projects", fr: ["distance", "visio", "déroule", "déroulement", "remote"], en: ["remote", "how does a project", "process"] },
  { cle: "Payments", fr: ["payer", "acompte", "virement", "modalités", "échéancier", "comment se passe le paiement"], en: ["how do i pay", "deposit", "transfer", "payment terms", "instalments"] },
  { cle: "Source code", fr: ["code source", "propriété", "propriétaire", "appartient"], en: ["source code", "own the code", "ownership"] },
  { cle: "Maintenance", fr: ["maintenance", "mettre à jour", "évolution"], en: ["maintenance", "updates", "support"] },
  { cle: "Data security", fr: ["données", "sécurité", "rgpd", "confidential"], en: ["data", "security", "gdpr", "privacy"] },
  { cle: "Trying the products", fr: ["tester", "essayer", "démo", "démonstration"], en: ["try", "test", "demo"] },
  { cle: "Starting a project", fr: ["démarrer", "commencer", "lancer"], en: ["start", "begin", "kick off"] },
  { cle: "Software types", fr: ["quel logiciel", "quels logiciels", "type de logiciel", "que développez", "comptab"], en: ["what software", "what do you build", "accounting"] },
  { cle: "Salutation", fr: ["bonjour", "bonsoir", "salut", "coucou"], en: ["hello", "good morning", "good afternoon", "good evening"] },
];

function detecterFaq(dernier: string, locale: Locale): string | null {
  const texte = dernier.toLowerCase();
  for (const theme of MOTS_CLES_FAQ) {
    for (const mot of theme[locale]) {
      if (texte.includes(mot)) return theme.cle;
    }
  }
  return null;
}

function matcherOption(texte: string, options: readonly string[]): string | null {
  const t = texte.toLowerCase();
  for (const option of options) {
    if (t.includes(option.toLowerCase())) return option;
  }
  return null;
}

/* Secteur par mots-clés si le texte libre ne correspond à aucune chip */
function devinerSecteur(texte: string, locale: Locale): string | null {
  const t = texte.toLowerCase();
  const regles: [string[], number][] = [
    [["boulanger", "pâtissier", "restaurant", "hôtel", "food", "café", "bar"], 1],
    [["boutique", "magasin", "vente", "commerce", "shop", "retail", "store", "supermarket"], 0],
    [["clinique", "santé", "patient", "pharmacie", "clinic", "health", "medical", "pharmacy"], 2],
    [["école", "formation", "cours", "école", "school", "training", "education"], 3],
    [["livraison", "transport", "logistique", "flotte", "taxi", "vtc", "chauffeur", "delivery", "logistics", "fleet"], 4],
    [["conseil", "cabinet", "agence", "avocat", "comptable", "consulting", "agency", "law"], 5],
  ];
  for (const [mots, index] of regles) {
    if (mots.some((mot) => t.includes(mot))) return OPTIONS_SCRIPT[locale].secteurs[index];
  }
  return null;
}

function devinerType(texte: string, locale: Locale): string | null {
  const t = texte.toLowerCase();
  const o = OPTIONS_SCRIPT[locale];
  const regles: [string[], string][] = [
    [["vitrine", "site web", "site internet", "website", "showcase"], o.types[0]],
    [["mobile", "android", "ios", "flutter", "smartphone"], o.types[4]],
    [["saas", "plateforme", "abonnement", "platform", "subscription"], o.types[3]],
    [["fintech", "paiement", "encaissement", "mobile money", "payment"], o.types[5]],
    [["intelligence", "automatis", " ia ", " ai "], o.types[5]],
    [["facturation", "stock", "gestion", "inventaire", "erp", "management", "inventory"], o.types[2]],
    [["application", "app "], o.types[1]],
  ];
  for (const [mots, valeur] of regles) {
    if (mots.some((mot) => t.includes(mot))) return valeur;
  }
  return null;
}

function devinerFonctionnalites(texte: string, locale: Locale): string[] {
  const t = texte.toLowerCase();
  const o = OPTIONS_SCRIPT[locale];
  const regles: [string[], string][] = [
    [["factur", "devis", "invoice", "quote"], o.fonctionnalites[0]],
    [["paiement", "mobile money", "carte", "payment", "card"], o.fonctionnalites[1]],
    [["stock", "inventaire", "inventory"], o.fonctionnalites[2]],
    [["tableau", "rapport", "dashboard", "report", "kpi"], o.fonctionnalites[3]],
    [["utilisateur", "compte", "permission", "user", "account"], o.fonctionnalites[4]],
    [["notification", "sms", "e-mail", "email", "notification"], o.fonctionnalites[5]],
    [["pwa", "installable", "install"], o.fonctionnalites[6]],
    [["intelligence", "automatis", " ia ", " ai ", "artificial"], o.fonctionnalites[7]],
  ];
  const trouvees: string[] = [];
  for (const [mots, valeur] of regles) {
    if (mots.some((mot) => t.includes(mot)) && !trouvees.includes(valeur)) trouvees.push(valeur);
  }
  return trouvees;
}

/* Budget libre : « 800k fcfa », « 1,5 à 5 millions », « 2 300 € »…
   Les fourchettes du configurateur servent de repères ; le FCFA et
   l'euro sont liés par la parité fixe (1 € = 655,957 FCFA). */
function devinerBudget(texte: string, budgets: readonly string[]): string | null {
  const t = texte.toLowerCase().replace(/\u00a0/g, " ");
  if (!/\d/.test(t) || !/(fcfa|€|euros?|budget)/.test(t)) return null;
  const euro = !t.includes("fcfa") && (t.includes("€") || /\beuros?\b/.test(t));
  /* Colle les groupes de chiffres séparés par des espaces : « 1 500 000 » */
  const colle = t.replace(/(\d) (\d{3})/g, "$1$2").replace(/(\d) (\d{3})/g, "$1$2");
  const nombres: number[] = [];
  const motif = /(\d+(?:[.,]\d+)?)(\s*(?:millions?|m|k))?/g;
  let m: RegExpExecArray | null;
  while ((m = motif.exec(colle)) !== null) {
    let n = parseFloat(m[1].replace(",", "."));
    if (!Number.isFinite(n)) continue;
    if (m[2]?.includes("million") || m[2] === "m") n *= 1_000_000;
    else if (m[2] === "k") n *= 1_000;
    nombres.push(n);
  }
  const montants = nombres
    .filter((n) => (euro ? n >= 200 : n >= 100_000))
    .map((n) => (euro ? Math.round(n * 655.957) : n));
  if (montants.length === 0) return null;
  const milieu =
    montants.length >= 2 ? (montants[0] + montants[montants.length - 1]) / 2 : montants[0];
  if (/moins de|under|less than/.test(t) && montants.length === 1 && milieu <= 500_000)
    return budgets[0];
  if (milieu < 500_000) return budgets[0];
  if (milieu < 1_500_000) return budgets[1];
  if (milieu < 5_000_000) return budgets[2];
  return budgets[3];
}

/* Délai libre : « urgent », « dans 2 mois », « flexible »… */
function devinerDelai(texte: string, delais: readonly string[]): string | null {
  const t = texte.toLowerCase();
  /* « Depuis 3 mois je cherche… » n'est pas un délai */
  if (/depuis|since/.test(t)) return null;
  if (/urgent|au plus vite|dès que possible|asap|as soon as|rapidement|quickly|moins d(?:e |')?un mois|less than a month|under a month/.test(t))
    return delais[0];
  const mots: Record<string, number> = {
    un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6,
    one: 1, two: 2, three: 3, four: 4, five: 5,
  };
  const plage = t.match(/(\d+)\s*(?:à|-|to)\s*(\d+)\s*mois/);
  if (plage) {
    const premier = parseInt(plage[1], 10);
    if (premier <= 3) return delais[1];
    if (premier <= 6) return delais[2];
    return delais[3];
  }
  const simple = t.match(/(\d+)\s*(?:mois|months)/) ?? t.match(/\b(un|une|deux|trois|quatre|cinq|six|one|two|three|four|five)\s*mois/);
  if (simple) {
    const n = parseInt(simple[1], 10) || mots[simple[1]] || 0;
    if (n <= 3) return delais[1];
    if (n <= 6) return delais[2];
    return delais[3];
  }
  if (/flexible|pas press[ée]|no rush|plus tard|later|planifie|planning ahead/.test(t))
    return delais[3];
  return null;
}

export function reponseScriptee(messages: Message[], locale: Locale): ReponseMoteur {
  const t = OPTIONS_SCRIPT[locale];
  const fr = locale === "fr";

  const utilisateurs = messages.filter((m) => m.role === "user").map((m) => m.content.trim());
  const dernier = utilisateurs[utilisateurs.length - 1] ?? "";

  /* État courant déduit de l'historique (les chips envoient les libellés exacts) */
  const etat = {
    secteur: null as string | null,
    typeProjet: null as string | null,
    fonctionnalites: [] as string[],
    budget: null as string | null,
    delai: null as string | null,
  };

  /* Un seul message peut contenir plusieurs informations (secteur,
     budget et délai en même temps) : aucune info n'est ignorée. */
  let dernierReconnu = false;
  for (const contenu of utilisateurs) {
    const avant = JSON.stringify(etat);
    const secteur = matcherOption(contenu, t.secteurs) ?? devinerSecteur(contenu, locale);
    if (secteur && !etat.secteur) etat.secteur = secteur;
    const type = matcherOption(contenu, t.types) ?? devinerType(contenu, locale);
    if (type && !etat.typeProjet) etat.typeProjet = type;
    const budget = matcherOption(contenu, t.budgets) ?? devinerBudget(contenu, t.budgets);
    if (budget && !etat.budget) etat.budget = budget;
    const delai = matcherOption(contenu, t.delais) ?? devinerDelai(contenu, t.delais);
    if (delai && !etat.delai) etat.delai = delai;
    for (const fonctionnalite of devinerFonctionnalites(contenu, locale)) {
      if (!etat.fonctionnalites.includes(fonctionnalite)) etat.fonctionnalites.push(fonctionnalite);
    }
    if (contenu === dernier && JSON.stringify(etat) !== avant) dernierReconnu = true;
  }

  /* La FAQ du dernier message passe devant la qualification, sauf
     si ce message donne déjà un budget ou un délai : c'est alors
     une description de projet, pas une question. */
  if (utilisateurs.length > 0) {
    const cleFaq = detecterFaq(dernier, locale);
    const resteAQualifer = !etat.delai;
    const decritProjet =
      Boolean(matcherOption(dernier, t.budgets) ?? devinerBudget(dernier, t.budgets)) ||
      Boolean(matcherOption(dernier, t.delais) ?? devinerDelai(dernier, t.delais));
    if (cleFaq && (resteAQualifer || utilisateurs.length < 3) && !decritProjet) {
      const faqTrouvee = FAQ_PAR_CLE[locale][cleFaq];
      if (faqTrouvee) {
        return {
          reponse: faqTrouvee + (resteAQualifer ? "\n\n" + questionSuivante(etat, locale) : ""),
          propositions: propositionsSuivantes(etat, locale),
          resume: null,
          proposerResume: false,
        };
      }
    }
  }

  /* Message libre non reconnu : conservé pour l'équipe dans les notes */
  const cleFaqDernier = detecterFaq(dernier, locale);
  const nonCompris =
    !cleFaqDernier && !dernierReconnu && dernier.length >= 15 ? dernier.slice(0, 200) : null;

  /* Première interaction : accueil */
  if (utilisateurs.length === 0) {
    return {
      reponse: fr
        ? "Bonjour ! Je suis LATIFORGE AI, conseiller projet du studio. Je vous pose quelques questions pour comprendre votre besoin, puis je prépare un cahier des charges préliminaire que nous pourrons transmettre pour devis. Commençons : quel est votre secteur d'activité ?"
        : "Hello! I am LATIFORGE AI, the studio's project advisor. I will ask a few questions to understand your need, then prepare a preliminary specification we can send for a quote. Let's start: what is your industry?",
      propositions: [...t.secteurs],
      resume: null,
      proposerResume: false,
    };
  }

  /* Qualification complète → récapitulatif structuré */
  if (etat.delai) {
    const resume = {
      secteur: etat.secteur,
      typeProjet: etat.typeProjet,
      fonctionnalites: etat.fonctionnalites,
      budget: etat.budget,
      delai: etat.delai,
      notes: nonCompris,
    };
    const lignes = fr
      ? [
          "Parfait, j'ai tout ce qu'il faut. Voici le cahier des charges préliminaire :",
          `• Secteur : ${etat.secteur ?? "—"}`,
          `• Type de projet : ${etat.typeProjet ?? "—"}`,
          `• Fonctionnalités : ${etat.fonctionnalites.length > 0 ? etat.fonctionnalites.join(", ") : "—"}`,
          `• Budget estimé : ${etat.budget ?? "—"}`,
          `• Délai souhaité : ${etat.delai}`,
          "Vous pouvez le transmettre à Latiforge avec vos coordonnées : l'équipe reviendra vers vous avec une proposition claire, sans engagement.",
        ]
      : [
          "Great, I have everything I need. Here is the preliminary specification:",
          `• Industry: ${etat.secteur ?? "—"}`,
          `• Project type: ${etat.typeProjet ?? "—"}`,
          `• Features: ${etat.fonctionnalites.length > 0 ? etat.fonctionnalites.join(", ") : "—"}`,
          `• Estimated budget: ${etat.budget ?? "—"}`,
          `• Desired timeline: ${etat.delai}`,
          "You can send it to Latiforge with your contact details: the team will come back to you with a clear proposal, no commitment.",
        ];
    return {
      reponse: lignes.join("\n"),
      propositions: [],
      resume,
      proposerResume: true,
    };
  }

  /* Réponses courtes (« ok », « merci ») et messages non reconnus :
     on acquitte naturellement avant de poser la question suivante. */
  let enchainement = "";
  if (/merci|thanks|thank you/i.test(dernier)) {
    enchainement = fr ? "Avec plaisir ! " : "My pleasure! ";
  } else if (/^(ok|okay|oui|yes|d'accord|parfait|super|cool|bien|exact|noté)[\s!.?]*$/i.test(dernier.trim())) {
    enchainement = fr ? "Parfait ! " : "Great! ";
  } else if (!dernierReconnu) {
    enchainement = fr
      ? "Je note votre message pour l'équipe ! Pour préparer votre demande : "
      : "I'll pass your message to the team! To prepare your request: ";
  }
  return {
    reponse: enchainement + questionSuivante(etat, locale),
    propositions: propositionsSuivantes(etat, locale),
    resume: null,
    proposerResume: false,
  };
}

type Etat = {
  secteur: string | null;
  typeProjet: string | null;
  fonctionnalites: string[];
  budget: string | null;
  delai: string | null;
};

function questionSuivante(etat: Etat, locale: Locale): string {
  const fr = locale === "fr";
  if (!etat.secteur)
    return fr
      ? "Quel est votre secteur d'activité ? Vous pouvez aussi décrire votre activité en une phrase."
      : "What is your industry? You can also describe your business in one sentence.";
  if (!etat.typeProjet)
    return fr
      ? `Merci. Pour un besoin « ${etat.secteur} », quel type de projet envisagez-vous ?`
      : `Thank you. For a "${etat.secteur}" need, what kind of project do you have in mind?`;
  if (etat.fonctionnalites.length === 0)
    return fr
      ? "Très bien. Quelles fonctionnalités vous seraient utiles ? Sélectionnez ce qui vous intéresse — vous pouvez aussi les écrire librement."
      : "Great. Which features would be useful? Select what interests you — you can also type them freely.";
  if (!etat.budget)
    return fr
      ? "Noté. Quelle est votre fourchette de budget estimée ? (indicative, elle sert seulement à cadrer la proposition)"
      : "Noted. What is your estimated budget range? (indicative, it only helps us frame the proposal)";
  return fr
    ? "Et sous quel délai aimeriez-vous disposer de la solution ?"
    : "And by when would you like the solution to be ready?";
}

function propositionsSuivantes(etat: Etat, locale: Locale): string[] {
  const t = OPTIONS_SCRIPT[locale];
  if (!etat.secteur) return [...t.secteurs];
  if (!etat.typeProjet) return [...t.types];
  if (etat.fonctionnalites.length === 0) return [...t.fonctionnalites];
  if (!etat.budget) return [...t.budgets];
  return [...t.delais];
}

/* Accès direct aux réponses FAQ par clé (moteur scripté) */
const FAQ_PAR_CLE = {
  fr: {
    "Qui est Latiforge":
      "Latiforge est un studio logiciel indépendant basé à Niamey, au Niger, fondé par Hamadou Ali Abdoul Latif (Master 2 génie logiciel). L'équipe développe des sites web, des applications web et mobiles, des logiciels de gestion sur mesure, des plateformes SaaS et des solutions fintech et IA, pour des clients au Niger et en Europe (Belgique, France).",
    Salutation:
      "Bonjour et bienvenue, ravi de vous rencontrer !",
    "Devis et tarifs":
      "Après un premier cadrage, Latiforge envoie un devis détaillé et gratuit : périmètre exact, livrables, délai et prix. Sans engagement tant que le devis n'est pas validé. Les budgets indicatifs vont de moins de 500 000 FCFA (~750 €) à plus de 5 000 000 FCFA, à déterminer ensemble selon le périmètre.",
    "European clients":
      "Oui — Latiforge travaille à distance avec la Belgique, la France et le reste de l'Europe. Échanges en français ou en anglais (visio, e-mail, WhatsApp) ; le décalage horaire d'une à deux heures facilite les points réguliers.",
    "Remote projects":
      "Premier échange pour comprendre le besoin, proposition écrite, puis développement découpé en jalons : à chaque jalon vous testez une version utilisable et validez avant de poursuivre. L'avancement est suivi en continu.",
    Payments:
      "Généralement un acompte au démarrage, puis des échéances alignées sur les jalons validés, par virement bancaire. Échéancier, devise et facturation sont écrits dans le devis.",
    "Source code":
      "Le code source complet et documenté appartient au client à la livraison, dans un dépôt qu'il contrôle. Les données sont exportables à tout moment : aucun enfermement.",
    Maintenance:
      "Oui : corrections, mises à jour de sécurité, sauvegardes et évolutions progressives, au forfait ou à la demande. Chaque ajout fait l'objet d'un devis avant réalisation.",
    "Data security":
      "Bonnes pratiques du métier : HTTPS, comptes individuels protégés, mots de passe chiffrés, sauvegardes régulières, export des données. Aucune certification revendiquée ; les exigences particulières (données de santé, RGPD) sont discutées dès le cadrage.",
    "Trying the products":
      "Fakti et AntelopePay sont en démonstration gratuite en ligne, sans inscription. Pour un logiciel métier sur mesure, une démonstration personnalisée est organisée sur demande.",
    "Starting a project":
      "Décrire le besoin en quelques lignes (formulaire, e-mail ou WhatsApp), convenir d'un premier échange (visio ou appel), puis recevoir une proposition claire : périmètre, délai, budget.",
    "Software types":
      "Applications web sur mesure, plateformes SaaS, logiciels de gestion (facturation, stocks, suivi d'activité), automatisation, tableaux de bord et solutions de suivi financier. Fakti et AntelopePay illustrent ces domaines.",
  },
  en: {
    "Qui est Latiforge":
      "Latiforge is an independent software studio based in Niamey, Niger, founded by Hamadou Ali Abdoul Latif (Master's in software engineering). The team builds websites, web and mobile applications, custom management software, SaaS platforms and fintech/AI solutions, for clients in Niger and Europe (Belgium, France).",
    Salutation:
      "Hello and welcome, great to meet you!",
    "Devis et tarifs":
      "After an initial scoping, Latiforge sends a detailed, free quote: exact scope, deliverables, timeline and price. No commitment until the quote is approved. Indicative budgets range from under FCFA 500,000 (~€750) to over FCFA 5,000,000, to be decided together based on scope.",
    "European clients":
      "Yes — Latiforge works remotely with Belgium, France and the rest of Europe. Conversations in French or English (video calls, e-mail, WhatsApp); the one-to-two-hour time difference makes regular check-ins easy.",
    "Remote projects":
      "First conversation to understand the need, written proposal, then development split into milestones: at each milestone you test a usable version and validate before we continue. Progress is tracked continuously.",
    Payments:
      "Usually a deposit at kickoff, then instalments aligned with validated milestones, by bank transfer. Schedule, currency and invoicing are written in the quote.",
    "Source code":
      "The complete, documented source code belongs to the client on delivery, in a repository they control. Data is exportable at any time: no lock-in.",
    Maintenance:
      "Yes: fixes, security updates, backups and progressive enhancements, either fixed-price or on demand. Each addition gets a quote before being built.",
    "Data security":
      "Industry best practices: HTTPS, protected individual accounts, hashed passwords, regular backups, data export. No certification is claimed; specific requirements (health data, GDPR) are discussed during scoping.",
    "Trying the products":
      "Fakti and AntelopePay are available as free online demos, no sign-up. For custom business software, a personalized demo is arranged on request.",
    "Starting a project":
      "Describe the need in a few lines (form, e-mail or WhatsApp), agree on a first conversation (video call or phone), then receive a clear proposal: scope, timeline, budget.",
    "Software types":
      "Custom web applications, SaaS platforms, management software (invoicing, inventory, activity tracking), automation, dashboards and financial tracking solutions. Fakti and AntelopePay illustrate these areas.",
  },
} as const;
