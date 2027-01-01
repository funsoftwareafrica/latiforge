import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/spotlight-card";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { FaqSection } from "@/components/faq-section";
import { LogoReveal } from "@/components/logo-reveal";
import { InteractiveLab } from "@/components/interactive-lab";
import { ProjectConfigurator } from "@/components/project-configurator";
import { Founder } from "@/components/founder";
import { Scene } from "@/components/scene";
import { Markets } from "@/components/markets";
import Image from "next/image";
import type { Metadata } from "next";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Check,
  Croissant,
  FileText,
  Calculator,
  ReceiptText,
  Flame,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import {
  ANTELOPEPAY_DEMO_URL,
  BAOBAB_URL,
  ANTELOPEPAY_WHATSAPP_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  MAILTO,
  SITE_URL,
  WHATSAPP_DEFAULT_URL,
} from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   LATIFORGE — Home française v3.1 « crédibilité internationale »
   Studio logiciel indépendant : positionnement clair pour les
   dirigeants (Belgique, France, international), une seule section
   Produits (4 produits, statuts réels), logos technologies officiels.
   Affirmations non vérifiables supprimées (usage quotidien, équipe,
   délais de réponse) — tout ce qui est affiché est démontrable.
   ════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Latiforge — Logiciels métier et comptables, Niger & Belgique",
  description:
    "Latiforge crée des logiciels métier et comptables sur mesure pour les entreprises du Niger et de Belgique, puis du monde entier.",
  alternates: { canonical: "/fr", languages: { fr: "/fr", en: "/en", "x-default": "/" } },
  openGraph: {
    title: "Latiforge — Logiciels métier et comptables sur mesure",
    description:
      "Comptabilité, facturation, gestion : des logiciels fiables pour les entreprises du Niger et de Belgique.",
    url: `${SITE_URL}/fr`,
    siteName: "Latiforge",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Latiforge — logiciels métier et comptables",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latiforge — Logiciels métier et comptables sur mesure",
    description:
      "Comptabilité, facturation, gestion : des logiciels fiables pour les entreprises du Niger et de Belgique.",
    images: ["/og-image.png"],
  },
};

/* En-tête de section réutilisable : petit label + titre + sous-titre */
function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 leading-relaxed text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}

/* ══════════════════ 1. HERO ══════════════════ */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
        <div>
          <Badge
            variant="outline"
            className="gap-2 border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            <Flame className="size-3.5" aria-hidden />
            Agence de logiciels métier & comptables
          </Badge>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Votre gestion et votre comptabilité,{" "}
            <span className="text-gradient-forge">forgées sur mesure.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Latiforge crée des logiciels métier et comptables pour les
            entreprises du Niger et de Belgique : facturation, comptabilité,
            stocks et pilotage, adaptés aux règles de votre pays.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="btn-shine h-12 px-7 text-base font-semibold">
              <a href="/devis">
                Discuter de mon projet
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base"
            >
              <a href="#services">Voir nos solutions</a>
            </Button>
          </div>

          {/* Preuve rapide : à comprendre en moins de dix secondes */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {[
              "SYSCOHADA et PCMN",
              "TVA Niger et Belgique",
              "Devis configuré en ligne",
            ].map((preuve) => (
              <li key={preuve} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" aria-hidden />
                {preuve}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted-foreground">
            Basés à Niamey, au service du Niger et de la Belgique, puis du
            monde entier.
          </p>
        </div>

        {/* Visuel : reveal animé du monogramme (poster = lockup statique) */}
        <div className="relative">
          <div className="ignition relative mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-[#f5f1e8] ring-1 ring-primary/30 shadow-2xl shadow-primary/10">
            <LogoReveal className="block h-auto w-full" />
          </div>
        </div>
      </div>

      <div aria-hidden className="divider-forge" />
    </section>
  );
}

/* ══════════════════ 3. SERVICES ══════════════════ */
const SERVICES = [
  {
    icon: Calculator,
    title: "Logiciels comptables",
    description:
      "Tenue des écritures, journaux, grand livre et états financiers, conçus selon votre référentiel : SYSCOHADA au Niger, PCMN en Belgique.",
  },
  {
    icon: FileText,
    title: "Logiciels métier sur mesure",
    description:
      "Gestion commerciale, stocks, suivi d'activité et organisation administrative : des outils qui suivent vos processus réels.",
  },
  {
    icon: ReceiptText,
    title: "Facturation et TVA",
    description:
      "Devis, factures, relances et TVA paramétrée par pays, avec préparation à la facturation électronique structurée (Peppol) pour la Belgique.",
  },
  {
    icon: AppWindow,
    title: "Applications web et SaaS",
    description:
      "Des applications accessibles depuis un navigateur, avec comptes utilisateurs, permissions et abonnements.",
  },
  {
    icon: Layers,
    title: "Intégrations et reprise de données",
    description:
      "Connexion à vos outils existants, import depuis Excel ou un ancien logiciel, exports pour votre comptable.",
  },
  {
    icon: Smartphone,
    title: "Applications mobiles",
    description:
      "Applications Android et iOS avec Flutter, ou applications web installables (PWA) pour vos équipes de terrain.",
  },
  {
    icon: Sparkles,
    title: "Automatisation et IA",
    description:
      "Saisie et contrôles répétitifs automatisés, analyse de données et assistants intelligents.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance et sécurité",
    description:
      "Corrections, mises à jour, sauvegardes et sécurité renforcée : votre logiciel reste fiable dans la durée.",
  },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Services"
        title="Ce que nous construisons"
        subtitle="Des logiciels métier et comptables conçus autour des besoins réels de votre entreprise."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, index) => (
          <SpotlightCard
            key={service.title}
            className={`group rounded-2xl border ${index < 3 ? "border-primary/50 bg-gradient-to-b from-primary/10 to-card" : "border-border/70 bg-card"} p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_40px_-12px_oklch(0.7_0.19_45/0.3)]`}
          >
            <div className="flex items-start justify-between">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <service.icon className="size-6" aria-hidden />
              </div>
            </div>
            <h3 className="mt-5 font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════ 4. NOS PRODUITS (section unique) ══════════════════ */
/* Statuts réels, vérifiables :
   - Fakti : déployé et accessible en ligne (démo publique).
   - AntelopePay : déployé en démonstration, déploiement progressif.
   - Boulangerie & Clinique : développés par Latiforge, non déployés —
     aucune capture ni fonctionnalité affichée sans vérification. */
function Products() {
  return (
    <section id="produits" className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          label="Produits"
          title="Nos produits"
          subtitle="Des solutions logicielles conçues pour répondre aux besoins concrets des entreprises et des professionnels."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Produit : Le Baobab — application de restaurant en ligne. */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/50 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/baobab-capture.png"
                alt="Menu de l'application de restaurant Le Baobab"
                width={1280}
                height={800}
                className="h-auto w-full rounded-xl ring-1 ring-border/60"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary">
                  Logiciel métier · Restauration
                </Badge>
                <Badge variant="outline" className="gap-2 border-primary/40 bg-primary/10 text-primary">
                  <span className="pulse-dot" aria-hidden />
                  En ligne
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">Le Baobab — commande en ligne pour restaurant</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Le client consulte le menu, commande et suit sa livraison. Le restaurant et le livreur disposent chacun de leur espace.
              </p>
              <ul aria-label="Fonctionnalités de l'application Le Baobab" className="mt-4 flex flex-wrap gap-2">
                {["Menu par catégorie", "Panier et commande", "Suivi de commande", "Espace restaurant", "Espace livreur", "Zones de livraison", "Euro et FCFA", "WhatsApp"].map((feature) => (
                  <li key={feature} className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                    {feature}
                  </li>
                ))}
              </ul>
              <figure className="mt-5 border-l-2 border-primary pl-4">
                <blockquote className="text-sm font-medium italic leading-relaxed">
                  « Franchement, cette application de restauration est devenue un réflexe au quotidien. Les commandes passent en quelques secondes, le suivi en temps réel est fiable et les plats arrivent toujours chauds. Je la recommande les yeux fermés ! »
                </blockquote>
                <figcaption className="mt-1.5 text-xs text-muted-foreground">
                  Le propriétaire du restaurant La Caverne, Toulouse
                </figcaption>
              </figure>
              <div className="mt-auto pt-7">
                <Button asChild className="btn-shine">
                  <a href={BAOBAB_URL} target="_blank" rel="noopener noreferrer">
                    Voir l'application
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
              </div>
            </div>
          </article>

          {/* Produit 2 : AntelopePay — démonstration en ligne, déploiement progressif */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/antelopepay-capture.png"
                alt="Capture d'écran de la démo AntelopePay — gestion des encaissements"
                width={1280}
                height={800}
                className="h-auto w-full rounded-xl ring-1 ring-border/60"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/40 bg-primary/10 text-primary"
                >
                  Fintech · Gestion des paiements
                </Badge>
                <Badge
                  variant="outline"
                  className="gap-2 border-border bg-muted/60 text-muted-foreground"
                >
                  Déploiement progressif
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">AntelopePay</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                AntelopePay est une solution de gestion des encaissements et
                du suivi financier. Elle vise à centraliser les opérations de
                paiement et à améliorer la visibilité sur les flux financiers.
              </p>
              <ul
                aria-label="Fonctionnalités principales d'AntelopePay"
                className="mt-4 flex flex-wrap gap-2"
              >
                {[
                  "Encaissement multicanal",
                  "Rapprochement",
                  "Historiques & rapports",
                  "Tableau de bord financier",
                  "Suivi des opérations",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Conçu avec la stack du studio : Next.js · TypeScript ·
                PostgreSQL · Prisma
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a
                    href={ANTELOPEPAY_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Essayer la démo
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Déploiement progressif —{" "}
                  <a
                    href={ANTELOPEPAY_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-2 transition-opacity hover:opacity-80"
                  >
                    parlez-nous de votre cas d&apos;usage
                  </a>
                  .
                </p>
              </div>
            </div>
          </article>

          {/* Produit 3 : Boulangerie & pâtisserie — développé, non déployé.
              Pas de capture (pas de déploiement public) : panneau identité,
              jamais présenté comme une capture d'écran. */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div
              aria-hidden
              className="flex aspect-[16/9] items-center justify-center border-b border-border/60 bg-gradient-to-br from-primary/15 via-muted/30 to-transparent"
            >
              <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary/70 ring-1 ring-primary/20">
                <Croissant className="size-10" aria-hidden />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/40 bg-primary/10 text-primary"
                >
                  Logiciel métier · Commerce
                </Badge>
                <Badge
                  variant="outline"
                  className="border-border bg-muted/60 text-muted-foreground"
                >
                  Développé · Non déployé
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">
                Logiciel de gestion de boulangerie et pâtisserie
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Une application métier conçue pour accompagner la gestion des
                activités d&apos;une boulangerie et pâtisserie. Ce logiciel
                illustre notre capacité à développer des solutions adaptées
                aux besoins spécifiques des commerces.
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a href="#contact">Nous contacter</a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Projet développé par Latiforge — démonstration sur demande.
                </p>
              </div>
            </div>
          </article>

          {/* Produit 4 : Clinique & patients — développé, non déployé.
              Données de santé : aucune donnée réelle, aucune capture publique. */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div
              aria-hidden
              className="flex aspect-[16/9] items-center justify-center border-b border-border/60 bg-gradient-to-br from-primary/15 via-muted/30 to-transparent"
            >
              <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary/70 ring-1 ring-primary/20">
                <Stethoscope className="size-10" aria-hidden />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/40 bg-primary/10 text-primary"
                >
                  Logiciel métier · Santé
                </Badge>
                <Badge
                  variant="outline"
                  className="border-border bg-muted/60 text-muted-foreground"
                >
                  Développé · Non déployé
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">
                Logiciel de gestion clinique et des patients
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Une application métier destinée à faciliter l&apos;organisation
                des activités d&apos;une clinique et la gestion des
                informations patients. Ce projet illustre notre expérience
                dans le développement de solutions adaptées au secteur de la
                santé.
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a href="#contact">Nous contacter</a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Projet développé par Latiforge — démonstration sur demande.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ 8. CONTACT ══════════════════ */
const CONTACT_CHANNELS = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "Le canal le plus rapide",
    href: WHATSAPP_DEFAULT_URL,
    external: true,
  },
  {
    icon: Mail,
    title: "E-mail",
    detail: CONTACT_EMAIL,
    href: MAILTO,
    external: false,
  },
  {
    icon: Phone,
    title: "Téléphone",
    detail: CONTACT_PHONE_DISPLAY,
    href: `tel:${CONTACT_PHONE_DISPLAY.replace(/\s/g, "")}`,
    external: false,
  },
  {
    icon: Video,
    title: "Visioconférence",
    detail: "Rendez-vous en ligne sur demande",
    href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Demande de rendez-vous en visioconférence",
    )}`,
    external: false,
  },
];

function Contact() {
  return (
    <section id="contact" className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          label="Contact"
          title="Parlons de votre prochain projet."
          subtitle="Vous souhaitez développer une application, moderniser votre gestion ou automatiser certaines tâches ? Présentez-nous votre besoin. Nous étudierons ensemble une solution adaptée à vos objectifs."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="btn-shine h-12 px-7 text-base font-semibold">
            <a href="/devis">
              Demander un devis
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" aria-hidden />
              Discuter sur WhatsApp
            </a>
          </Button>
        </div>

        <div className="mx-auto mb-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.title}
              href={channel.href}
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/50"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <channel.icon className="size-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{channel.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {channel.detail}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div id="contact-form" className="relative mx-auto max-w-2xl scroll-mt-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ 9. CONFIGURATEUR DE PROJET ══════════════════ */
function ConfigurateurSection() {
  return (
    <section id="configurateur" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Configurateur intelligent"
        title="Configurez votre projet en 2 minutes"
        subtitle="Secteur, type de projet, fonctionnalités, budget et délai : décrivez votre besoin en quelques clics, nous reconstituerons le reste avec vous."
      />
      <ProjectConfigurator locale="fr" />
    </section>
  );
}

/* ══════════════════ PAGE ══════════════════ */
export default function HomeFr() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav home locale="fr" />
      <main className="flex-1">
        <Hero />
        <Scene locale="fr" />
        <Markets locale="fr" />
        <Services />
        <Products />
        <InteractiveLab locale="fr" />
        <Founder />
        <ConfigurateurSection />
        <FaqSection />
        <Contact />
      </main>
      <SiteFooter locale="fr" />
    </div>
  );
}
