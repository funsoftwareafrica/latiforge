/* ════════════════════════════════════════════════════════════
   LATIFORGE AI — base de connaissances (v1.0)
   Contenu 100 % issu du site réel (services, produits, offres,
   FAQ) : l'assistant ne doit JAMAIS inventer de fonctionnalité.
   La version anglaise est une traduction fidèle des mêmes faits.
   ════════════════════════════════════════════════════════════ */

export type Locale = "fr" | "en";

export type Produit = {
  nom: string;
  categorie: string;
  statut: string;
  description: string;
  fonctionnalites: string[];
};

const PRODUITS: Record<Locale, Produit[]> = {
  fr: [
    {
      nom: "Le Baobab (application de restaurant)",
      categorie: "Logiciel métier · Restauration",
      statut: "En ligne : https://restaurant-baobab.vercel.app",
      description:
        "Commande en ligne pour restaurant : le client consulte le menu, commande et suit sa livraison ; le restaurant et le livreur ont chacun leur espace.",
      fonctionnalites: [
        "Menu par catégorie",
        "Panier et commande",
        "Suivi de commande",
        "Espace restaurant",
        "Espace livreur",
        "Zones de livraison",
        "Paiement à la livraison",
        "Euro et FCFA",
        "WhatsApp",
      ],
    },
    {
      nom: "AntelopePay",
      categorie: "Fintech · Gestion des paiements",
      statut: "Déployé en démonstration (déploiement progressif)",
      description:
        "Solution de gestion des encaissements et du suivi financier : centralise les opérations de paiement et améliore la visibilité sur les flux financiers.",
      fonctionnalites: [
        "Encaissement multicanal",
        "Rapprochement",
        "Historiques & rapports",
        "Tableau de bord financier",
        "Suivi des opérations",
      ],
    },
    {
      nom: "Logiciel de gestion de boulangerie et pâtisserie",
      categorie: "Logiciel métier · Commerce",
      statut: "Développé par Latiforge, non déployé (démonstration sur demande)",
      description:
        "Application métier conçue pour accompagner la gestion des activités d'une boulangerie et pâtisserie ; illustre la capacité du studio à développer des solutions adaptées aux commerces.",
      fonctionnalites: [],
    },
    {
      nom: "Logiciel de gestion clinique et des patients",
      categorie: "Logiciel métier · Santé",
      statut: "Développé par Latiforge, non déployé (démonstration sur demande)",
      description:
        "Application métier destinée à faciliter l'organisation des activités d'une clinique et la gestion des informations patients ; illustre l'expérience du studio dans le secteur de la santé.",
      fonctionnalites: [],
    },
  ],
  en: [
    {
      nom: "Le Baobab (restaurant app)",
      categorie: "Business software · Food service",
      statut: "Online: https://restaurant-baobab.vercel.app",
      description:
        "Online ordering for restaurants: customers browse the menu, order and track their delivery; the restaurant and the driver each have their own space.",
      fonctionnalites: [
        "Menu by category",
        "Cart and ordering",
        "Order tracking",
        "Restaurant space",
        "Driver space",
        "Delivery zones",
        "Payment on delivery",
        "Euro and FCFA",
        "WhatsApp",
      ],
    },
    {
      nom: "AntelopePay",
      categorie: "Fintech · Payment management",
      statut: "Deployed as a demo (progressive rollout)",
      description:
        "Payment collection and financial tracking solution: centralises payment operations and improves visibility on cash flows.",
      fonctionnalites: [
        "Multichannel collection",
        "Reconciliation",
        "History & reports",
        "Financial dashboard",
        "Operations tracking",
      ],
    },
    {
      nom: "Bakery and pastry management software",
      categorie: "Business software · Retail",
      statut: "Built by Latiforge, not deployed (demo on request)",
      description:
        "Business application designed to support the day-to-day management of a bakery and pastry shop; showcases the studio's ability to build tailored solutions for retailers.",
      fonctionnalites: [],
    },
    {
      nom: "Clinic and patient management software",
      categorie: "Business software · Healthcare",
      statut: "Built by Latiforge, not deployed (demo on request)",
      description:
        "Business application that streamlines clinic operations and patient information management; showcases the studio's experience in the healthcare sector.",
      fonctionnalites: [],
    },
  ],
};

const SERVICES: Record<Locale, string[]> = {
  fr: [
    "Création de sites web professionnels (vitrine, e-commerce)",
    "Développement d'applications web sur mesure",
    "Applications mobiles Android et iOS (Flutter) et PWA",
    "Logiciels comptables (SYSCOHADA, PCMN belge)",
    "Logiciels métier sur mesure (facturation, stocks, suivi d'activité)",
    "Plateformes SaaS (comptes utilisateurs, permissions, abonnements)",
    "Solutions fintech (suivi des encaissements, rapprochement, reporting)",
    "Intelligence artificielle et automatisation des tâches répétitives",
    "Maintenance et sécurité des applications",
  ],
  en: [
    "Professional website creation (showcase, e-commerce)",
    "Custom web application development",
    "Android and iOS mobile apps (Flutter) and PWAs",
    "Accounting software (SYSCOHADA, Belgian PCMN)",
    "Custom business software (invoicing, inventory, activity tracking)",
    "SaaS platforms (user accounts, permissions, subscriptions)",
    "Fintech solutions (collections tracking, reconciliation, reporting)",
    "Artificial intelligence and automation of repetitive tasks",
    "Application maintenance and security",
  ],
};

const OFFRES: Record<Locale, { titre: string; accroche: string; items: string[] }[]> = {
  fr: [
    {
      titre: "Présence digitale",
      accroche: "Exister en ligne avec une image professionnelle et être trouvable.",
      items: [
        "Site vitrine multi-pages, rapide et élégant",
        "Site e-commerce ou catalogue de produits",
        "Référencement de base et performance",
        "Formulaire de contact et WhatsApp intégrés",
      ],
    },
    {
      titre: "Digitalisation",
      accroche: "Remplacer Excel et le papier par un outil qui suit vos opérations.",
      items: [
        "Logiciel de gestion sur mesure",
        "Facturation, devis et documents commerciaux",
        "Gestion de stock, clients et fournisseurs",
        "Tableaux de bord et rapports d'activité",
        "Automatisation des tâches répétitives",
      ],
    },
    {
      titre: "Développement sur mesure",
      accroche: "Construire votre propre produit : SaaS, plateforme ou application.",
      items: [
        "Plateforme SaaS multi-comptes et abonnements",
        "Application web & mobile (PWA / Flutter)",
        "Intégrations paiement et mobile money",
        "Intelligence artificielle appliquée",
        "Évolution et maintenance au long cours",
      ],
    },
  ],
  en: [
    {
      titre: "Digital presence",
      accroche: "Exist online with a professional image and be found.",
      items: [
        "Multi-page showcase website, fast and elegant",
        "E-commerce site or product catalogue",
        "Basic SEO and performance",
        "Contact form and WhatsApp integration",
      ],
    },
    {
      titre: "Digitalisation",
      accroche: "Replace Excel and paper with a tool that tracks your operations.",
      items: [
        "Custom management software",
        "Invoicing, quotes and commercial documents",
        "Inventory, customer and supplier management",
        "Dashboards and activity reports",
        "Automation of repetitive tasks",
      ],
    },
    {
      titre: "Custom development",
      accroche: "Build your own product: SaaS, platform or application.",
      items: [
        "Multi-account SaaS platform with subscriptions",
        "Web & mobile application (PWA / Flutter)",
        "Payment and mobile money integrations",
        "Applied artificial intelligence",
        "Long-term evolution and maintenance",
      ],
    },
  ],
};

const FAQ: Record<Locale, { question: string; reponse: string }[]> = {
  fr: [
    {
      question: "Clients européens",
      reponse:
        "Oui — Latiforge travaille à distance avec la Belgique, la France et le reste de l'Europe. Échanges en français ou en anglais (visio, e-mail, WhatsApp) ; le décalage horaire d'une à deux heures facilite les points réguliers.",
    },
    {
      question: "Projet à distance",
      reponse:
        "Premier échange pour comprendre le besoin, proposition écrite, puis développement découpé en jalons : à chaque jalon vous testez une version utilisable et validez avant de poursuivre. L'avancement est suivi en continu.",
    },
    {
      question: "Devis et tarifs",
      reponse:
        "Après un premier cadrage, Latiforge envoie un devis détaillé et gratuit : périmètre exact, livrables, délai et prix. Sans engagement tant que le devis n'est pas validé. Les budgets indicatifs vont de moins de 500 000 FCFA (~750 €) à plus de 5 000 000 FCFA, à déterminer ensemble selon le périmètre.",
    },
    {
      question: "Types de logiciels",
      reponse:
        "Applications web sur mesure, plateformes SaaS, logiciels de gestion (facturation, stocks, suivi d'activité), automatisation, tableaux de bord et solutions de suivi financier. Logiciels comptables et métier en priorité.",
    },
    {
      question: "Paiements",
      reponse:
        "Généralement un acompte au démarrage, puis des échéances alignées sur les jalons validés, par virement bancaire. Échéancier, devise et facturation sont écrits dans le devis.",
    },
    {
      question: "Code source",
      reponse:
        "Le code source complet et documenté appartient au client à la livraison, dans un dépôt qu'il contrôle. Les données sont exportables à tout moment : aucun enfermement.",
    },
    {
      question: "Maintenance",
      reponse:
        "Oui : corrections, mises à jour de sécurité, sauvegardes et évolutions progressives, au forfait ou à la demande. Chaque ajout fait l'objet d'un devis avant réalisation.",
    },
    {
      question: "Sécurité des données",
      reponse:
        "Bonnes pratiques du métier : HTTPS, comptes individuels protégés, mots de passe chiffrés, sauvegardes régulières, export des données. Aucune certification revendiquée ; les exigences particulières (données de santé, RGPD) sont discutées dès le cadrage.",
    },
    {
      question: "Tester les produits",
      reponse:
        "AntelopePay est en démonstration gratuite en ligne, sans inscription. Pour un logiciel métier sur mesure, une démonstration personnalisée est organisée sur demande.",
    },
    {
      question: "Démarrer un projet",
      reponse:
        "Décrire le besoin en quelques lignes (formulaire, e-mail ou WhatsApp), convenir d'un premier échange (visio ou appel), puis recevoir une proposition claire : périmètre, délai, budget.",
    },
  ],
  en: [
    {
      question: "European clients",
      reponse:
        "Yes — Latiforge works remotely with Belgium, France and the rest of Europe. Conversations in French or English (video calls, e-mail, WhatsApp); the one-to-two-hour time difference makes regular check-ins easy.",
    },
    {
      question: "Remote projects",
      reponse:
        "First conversation to understand the need, written proposal, then development split into milestones: at each milestone you test a usable version and validate before we continue. Progress is tracked continuously.",
    },
    {
      question: "Quotes and pricing",
      reponse:
        "After an initial scoping, Latiforge sends a detailed, free quote: exact scope, deliverables, timeline and price. No commitment until the quote is approved. Indicative budgets range from under FCFA 500,000 (~€750) to over FCFA 5,000,000, to be decided together based on scope.",
    },
    {
      question: "Software types",
      reponse:
        "Custom web applications, SaaS platforms, management software (invoicing, inventory, activity tracking), automation, dashboards and financial tracking solutions. Accounting and business software come first.",
    },
    {
      question: "Payments",
      reponse:
        "Usually a deposit at kickoff, then instalments aligned with validated milestones, by bank transfer. Schedule, currency and invoicing are written in the quote.",
    },
    {
      question: "Source code",
      reponse:
        "The complete, documented source code belongs to the client on delivery, in a repository they control. Data is exportable at any time: no lock-in.",
    },
    {
      question: "Maintenance",
      reponse:
        "Yes: fixes, security updates, backups and progressive enhancements, either fixed-price or on demand. Each addition gets a quote before being built.",
    },
    {
      question: "Data security",
      reponse:
        "Industry best practices: HTTPS, protected individual accounts, hashed passwords, regular backups, data export. No certification is claimed; specific requirements (health data, GDPR) are discussed during scoping.",
    },
    {
      question: "Trying the products",
      reponse:
        "AntelopePay is available as a free online demo, no sign-up. For custom business software, a personalized demo is arranged on request.",
    },
    {
      question: "Starting a project",
      reponse:
        "Describe the need in a few lines (form, e-mail or WhatsApp), agree on a first conversation (video call or phone), then receive a clear proposal: scope, timeline, budget.",
    },
  ],
};

/* Positionnement et coordonnées — identiques dans les deux langues */
const POSITIONNEMENT = {
  fr: {
    qui: "Latiforge est une agence de création de logiciels métier et comptables basée à Niamey, au Niger, porté par son fondateur Hamadou Ali Abdoul Latif (Master 2 génie logiciel). Interlocuteur direct, expertise technique, solutions construites avec exigence.",
    marche: "Marchés prioritaires : Niger (SYSCOHADA, TVA 19 %, FCFA) et Belgique (PCMN, TVA 21/12/6 %, euros, facturation électronique Peppol), puis le monde. Travail à distance en visioconférence, échanges en français ou en anglais.",
    stack: "Next.js, React, TypeScript, PostgreSQL, Prisma, Flutter, PWA, intelligence artificielle appliquée.",
    contact: "E-mail latiforgedev@gmail.com, WhatsApp +227 91 59 91 00. Le configurateur du site transmet une demande structurée.",
  },
  en: {
    qui: "Latiforge is a business and accounting software agency based in Niamey, Niger, led by its founder Hamadou Ali Abdoul Latif (Master's in software engineering). A direct point of contact, technical expertise, solutions built with care.",
    marche: "Priority markets: Niger (SYSCOHADA, 19% VAT, FCFA) and Belgium (PCMN, 21/12/6% VAT, euros, Peppol e-invoicing), then the world. Remote work via video calls, in French or English.",
    stack: "Next.js, React, TypeScript, PostgreSQL, Prisma, Flutter, PWA, applied artificial intelligence.",
    contact: "E-mail latiforgedev@gmail.com, WhatsApp +227 91 59 91 00. The site's configurator sends a structured request.",
  },
};

export function connaissances(locale: Locale): string {
  const t = POSITIONNEMENT[locale];
  const produits = PRODUITS[locale]
    .map((p) =>
      [
        `- ${p.nom} (${p.categorie} — ${p.statut})`,
        `  ${p.description}`,
        p.fonctionnalites.length > 0
          ? `  Fonctionnalités réelles : ${p.fonctionnalites.join(", ")}`
          : "  (fonctionnalités détaillées non publiées — ne rien inventer)",
      ].join("\n"),
    )
    .join("\n");
  const services = SERVICES[locale].map((s) => `- ${s}`).join("\n");
  const offres = OFFRES[locale]
    .map((o) => `- ${o.titre} : ${o.accroche} (${o.items.join(" ; ")})`)
    .join("\n");
  const faq = FAQ[locale].map((f) => `- ${f.question} : ${f.reponse}`).join("\n");

  return [
    `QUI EST LATIFORGE : ${t.qui}`,
    `MARCHÉ ET MODE DE TRAVAIL : ${t.marche}`,
    `STACK TECHNIQUE : ${t.stack}`,
    `CONTACT : ${t.contact}`,
    ``,
    `SERVICES (8) :`,
    services,
    ``,
    `PRODUITS (4) — statuts réels :`,
    produits,
    ``,
    `OFFRES (3 portes d'entrée) :`,
    offres,
    ``,
    `FAQ :`,
    faq,
  ].join("\n");
}

/* Questions fermées du moteur de qualification scripté (fallback sans LLM).
   Libellés identiques à ceux du configurateur manuel. */
export const OPTIONS_SCRIPT = {
  fr: {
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
