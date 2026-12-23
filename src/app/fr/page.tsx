import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/spotlight-card";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { FaqSection } from "@/components/faq-section";
import { LogoReveal } from "@/components/logo-reveal";
import { CaseStudies } from "@/components/case-studies";
import { InteractiveLab } from "@/components/interactive-lab";
import { Offers } from "@/components/offers";
import { ProjectConfigurator } from "@/components/project-configurator";
import { Founder } from "@/components/founder";
import { TECH_LOGOS, type TechSlug } from "@/components/tech-icons";
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Croissant,
  FileText,
  Flame,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import {
  ANTELOPEPAY_DEMO_URL,
  ANTELOPEPAY_WHATSAPP_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  FAKTI_URL,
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
  title: "Latiforge — Studio logiciel : fintech, SaaS & logiciels métier",
  description:
    "Latiforge conçoit des applications web, des plateformes SaaS et des logiciels métier sur mesure. Studio logiciel indépendant basé à Niamey, disponible pour des projets à distance en Europe et à l'international.",
  alternates: { canonical: "/fr", languages: { fr: "/fr", en: "/en", "x-default": "/" } },
  openGraph: {
    title: "Latiforge — Des logiciels fiables, forgés pour durer",
    description:
      "Applications web, plateformes SaaS et logiciels métier sur mesure : fiables, évolutifs et faciles à utiliser. Studio logiciel indépendant, projets à distance en Europe et à l'international.",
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
        alt: "Latiforge — studio logiciel : fintech, SaaS & logiciels métier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latiforge — Des logiciels fiables, forgés pour durer",
    description:
      "Applications web, plateformes SaaS et logiciels métier sur mesure. Studio logiciel indépendant, projets à distance en Europe et à l'international.",
    images: ["/og-image.png"],
  },
};

/* Étincelles montantes du hero — valeurs fixes (déterministes) pour
   éviter tout écart d'hydratation. */
const EMBER_PARTICLES: Array<{
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}> = [
  { left: "8%", size: 5, duration: "8s", delay: "0s", drift: "24px", opacity: 0.7 },
  { left: "16%", size: 3, duration: "11s", delay: "2.5s", drift: "-18px", opacity: 0.5 },
  { left: "24%", size: 4, duration: "9s", delay: "1.2s", drift: "30px", opacity: 0.6 },
  { left: "37%", size: 3, duration: "12s", delay: "4s", drift: "-26px", opacity: 0.45 },
  { left: "49%", size: 5, duration: "8.5s", delay: "0.8s", drift: "18px", opacity: 0.65 },
  { left: "58%", size: 3, duration: "10s", delay: "3.2s", drift: "-32px", opacity: 0.5 },
  { left: "67%", size: 4, duration: "9.5s", delay: "1.8s", drift: "22px", opacity: 0.6 },
  { left: "76%", size: 3, duration: "11.5s", delay: "5s", drift: "-20px", opacity: 0.45 },
  { left: "85%", size: 5, duration: "8.8s", delay: "2.8s", drift: "26px", opacity: 0.6 },
  { left: "93%", size: 4, duration: "10.5s", delay: "3.8s", drift: "-24px", opacity: 0.5 },
];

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

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-180px] -z-10 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-[130px] animate-ember-pulse"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {EMBER_PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="ember-particle"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              "--ember-duration": particle.duration,
              "--ember-delay": particle.delay,
              "--ember-drift": particle.drift,
              "--ember-opacity": particle.opacity,
            } as CSSProperties}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
        <div>
          <Badge
            variant="outline"
            className="gap-2 border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            <Flame className="size-3.5" aria-hidden />
            Studio logiciel indépendant
          </Badge>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Des logiciels fiables,{" "}
            <span className="text-gradient-forge">forgés pour durer.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Latiforge conçoit des applications web, des plateformes SaaS et
            des logiciels métier sur mesure pour les entreprises qui
            souhaitent simplifier leurs opérations et accélérer leur
            transformation numérique.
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
              <a href="#produits">Découvrir nos produits</a>
            </Button>
          </div>

          {/* Preuve rapide : à comprendre en moins de dix secondes */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {[
              "4 produits forgés en interne",
              "Démos interactives à essayer",
              "Devis configuré en ligne",
            ].map((preuve) => (
              <li key={preuve} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" aria-hidden />
                {preuve}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted-foreground">
            Basé à Niamey, Niger. Disponible pour des projets à distance en
            Europe et à l&apos;international.
          </p>
        </div>

        {/* Visuel : reveal animé du monogramme (poster = lockup statique) */}
        <div className="relative animate-ember-float">
          <div
            aria-hidden
            className="absolute inset-10 rounded-full bg-primary/25 blur-3xl"
          />
          <div className="ignition relative mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-[#f5f1e8] ring-1 ring-primary/30 shadow-2xl shadow-primary/10">
            <LogoReveal className="block h-auto w-full" />
          </div>
        </div>
      </div>

      <div aria-hidden className="divider-forge" />
    </section>
  );
}

/* ══════════════════ 2. POURQUOI LATIFORGE ══════════════════ */
const VALUE_PROPS = [
  {
    title: "Des produits concrets",
    text: "Nous développons nos propres applications, ce qui nous permet d'appliquer nos méthodes sur des projets réels avant de les proposer à d'autres entreprises.",
  },
  {
    title: "Une approche structurée",
    text: "Chaque projet commence par une compréhension des besoins, suivie d'une conception claire, d'un développement progressif et de tests.",
  },
  {
    title: "Un accompagnement durable",
    text: "Nous privilégions des solutions maintenables, documentées et capables d'évoluer avec les besoins de votre activité.",
  },
];

function ValueProp() {
  return (
    <section aria-label="Pourquoi Latiforge" className="border-b border-border/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3">
        {VALUE_PROPS.map((prop, index) => (
          <div key={prop.title} className="flex flex-col">
            <span className="font-mono text-xs tabular-nums text-primary">
              0{index + 1}
            </span>
            <h2 className="mt-2 text-lg font-semibold">{prop.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {prop.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════ 3. SERVICES ══════════════════ */
const SERVICES = [
  {
    icon: Globe,
    title: "Création de sites web professionnels",
    description:
      "Sites vitrines et sites e-commerce rapides et élégants, pensés pour donner confiance et convertir vos visiteurs en clients.",
  },
  {
    icon: AppWindow,
    title: "Développement d'applications web",
    description:
      "Des applications professionnelles adaptées à vos processus métier, accessibles depuis un navigateur et simples à utiliser.",
  },
  {
    icon: Smartphone,
    title: "Applications mobiles Android et iOS",
    description:
      "Applications cross-platform avec Flutter ou applications web installables (PWA) : vos outils dans la poche de vos équipes et de vos clients.",
  },
  {
    icon: FileText,
    title: "Logiciels de gestion sur mesure",
    description:
      "Facturation, gestion commerciale, stocks, suivi d'activité et organisation administrative : des outils adaptés à votre manière de travailler.",
  },
  {
    icon: Layers,
    title: "Plateformes SaaS",
    description:
      "Des plateformes en ligne intégrant les comptes utilisateurs, les permissions, les abonnements et les fonctionnalités nécessaires à votre activité.",
  },
  {
    icon: CreditCard,
    title: "Solutions fintech",
    description:
      "Des outils de suivi des encaissements, de rapprochement et de reporting financier, conçus selon les besoins du projet.",
  },
  {
    icon: Sparkles,
    title: "Intelligence artificielle et automatisation",
    description:
      "Automatisation des tâches répétitives, analyse de données et assistants intelligents : l'IA appliquée là où elle vous fait réellement gagner du temps.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance et sécurité des applications",
    description:
      "Corrections, mises à jour, sauvegardes et durcissement de la sécurité : votre application reste fiable dans la durée.",
  },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Services"
        title="Ce que nous construisons"
        subtitle="Des solutions numériques conçues autour des besoins réels de votre entreprise."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, index) => (
          <SpotlightCard
            key={service.title}
            className="group rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_40px_-12px_oklch(0.7_0.19_45/0.3)]"
          >
            <div className="flex items-start justify-between">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <service.icon className="size-6" aria-hidden />
              </div>
              <span
                aria-hidden
                className="font-mono text-xs tabular-nums text-muted-foreground/50"
              >
                0{index + 1}
              </span>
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
          {/* Produit 1 : Fakti — déployé, démo publique */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/fakti-capture.png"
                alt="Capture d'écran de la démo Fakti — interface de facturation"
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
                  SaaS · Facturation
                </Badge>
                <Badge
                  variant="outline"
                  className="gap-2 border-primary/40 bg-primary/10 text-primary"
                >
                  <span className="pulse-dot" aria-hidden />
                  En ligne
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">Fakti</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Fakti simplifie la gestion des devis, des factures et des
                encaissements. Conçu pour les petites et moyennes entreprises,
                il permet de mieux organiser la facturation et de suivre les
                paiements.
              </p>
              <ul
                aria-label="Fonctionnalités principales de Fakti"
                className="mt-4 flex flex-wrap gap-2"
              >
                {[
                  "Devis & factures PDF",
                  "Suivi des encaissements",
                  "Relances automatiques",
                  "TVA paramétrable",
                  "Export des données",
                  "Installable (PWA)",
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
                Conçu avec la stack du studio : Next.js · React · TypeScript ·
                PostgreSQL · PWA
              </p>
              <div className="mt-auto pt-7">
                <Button asChild className="btn-shine">
                  <a href={FAKTI_URL} target="_blank" rel="noopener noreferrer">
                    Essayer la démo
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Aucune inscription requise · Démo interactive complète
                </p>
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

/* ══════════════════ 5. TECHNOLOGIES (logos officiels) ══════════════════ */
const TECH_GROUPS: Array<{ label: string; slugs: TechSlug[] }> = [
  { label: "Frontend", slugs: ["nextdotjs", "react", "typescript", "javascript", "tailwindcss"] },
  { label: "Backend & bases de données", slugs: ["nodedotjs", "postgresql", "prisma"] },
  { label: "Mobile & desktop", slugs: ["flutter", "dart"] },
];

/* PWA et IA appliquée : pictogrammes génériques (pas des marques),
   même traitement visuel que les logos officiels. */
const TECH_PICTOGRAMS = [
  { name: "PWA", icon: MonitorSmartphone },
  { name: "Intelligence artificielle appliquée", icon: Sparkles },
];

function TechSection() {
  return (
    <section id="technologies" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Technologies"
        title="Les technologies derrière nos solutions"
        subtitle="Des technologies éprouvées pour construire des applications fiables, performantes et faciles à maintenir."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {TECH_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </p>
            <ul className="mt-4 flex flex-wrap gap-4" aria-label={group.label}>
              {group.slugs.map((slug) => {
                const logo = TECH_LOGOS[slug];
                return (
                  <li
                    key={slug}
                    className="group/tech flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground/90 transition-colors duration-200 hover:border-primary/50"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                      className="size-8 shrink-0 text-muted-foreground transition-colors duration-200 group-hover/tech:text-[var(--brand)]"
                      style={{ "--brand": logo.color } as CSSProperties}
                    >
                      <path d={logo.d} />
                    </svg>
                    {logo.name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Autres
          </p>
          <ul className="mt-4 flex flex-wrap gap-4" aria-label="Autres compétences">
            {TECH_PICTOGRAMS.map((pictogram) => (
              <li
                key={pictogram.name}
                className="group/tech flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground/90 transition-colors duration-200 hover:border-primary/50"
              >
                <pictogram.icon
                  aria-hidden
                  className="size-8 shrink-0 text-muted-foreground transition-colors duration-200 group-hover/tech:text-primary"
                />
                {pictogram.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
        Pas de technologie de mode pour faire joli : chaque choix se justifie
        par la stabilité, la vitesse et le coût de maintenance à trois à cinq
        ans. Les logos affichés sont les identités officielles des
        technologies ; PWA et Intelligence artificielle appliquée sont
        représentées par des pictogrammes génériques.
      </p>
    </section>
  );
}

/* ══════════════════ 6. NOTRE APPROCHE (différenciation) ══════════════════ */
const ADVANTAGES = [
  {
    title: "Solutions sur mesure",
    text: "Chaque application est conçue selon les besoins du projet — pas de gabarit imposé : les fonctionnalités suivent vos processus réels.",
  },
  {
    title: "Communication directe",
    text: "Des échanges clairs avec la personne responsable du développement. Pas d'intermédiaire, pas de jargon : vous parlez à qui construit.",
  },
  {
    title: "Devis transparents",
    text: "Un périmètre et des coûts définis avant le démarrage du projet. Vous savez ce que vous payez, et pour quoi faire.",
  },
  {
    title: "Développement par étapes",
    text: "Des jalons permettant de suivre l'avancement du travail : ce qui est livré, ce qui reste, ce qui vient ensuite.",
  },
  {
    title: "Code maintenable",
    text: "Une architecture organisée et documentée pour faciliter les évolutions — par nous, ou par n'importe quel développeur qui vous succède.",
  },
  {
    title: "Accompagnement",
    text: "Possibilité de maintenance et d'améliorations après livraison : votre outil continue d'évoluer avec votre activité.",
  },
];

function Approche() {
  return (
    <section id="approche" className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          label="Notre approche"
          title="Pourquoi travailler avec Latiforge ?"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((advantage, index) => (
            <SpotlightCard
              key={advantage.title}
              className="rounded-2xl border border-border/70 bg-card p-6"
            >
              <span
                aria-hidden
                className="font-mono text-xs tabular-nums text-primary"
              >
                0{index + 1}
              </span>
              <h3 className="mt-3 font-semibold">{advantage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {advantage.text}
              </p>
            </SpotlightCard>
          ))}

          {/* 7e argument, mise en avant pleine largeur */}
          <SpotlightCard className="rounded-2xl border border-primary/40 bg-card p-6 sm:col-span-2 lg:col-span-3">
            <span aria-hidden className="font-mono text-xs tabular-nums text-primary">
              07
            </span>
            <h3 className="mt-3 font-semibold">Collaboration à distance</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Nous travaillons depuis Niamey avec des clients au Niger, en
              Belgique, en France et ailleurs : points d&apos;avancement
              réguliers en visioconférence, démonstrations en ligne à chaque
              jalon, échanges quotidiens par WhatsApp ou e-mail. La distance
              n&apos;empêche ni la clarté ni le rythme — et un accès de test
              vous permet de suivre le produit pendant qu&apos;il se construit.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ 7. À PROPOS ══════════════════ */
const PILLARS = [
  {
    icon: FileText,
    title: "L'exigence de l'artisan",
    text: "Chaque écran, chaque requête, chaque message d'erreur est travaillé. Le détail n'est pas un luxe : c'est ce qui distingue un outil qu'on supporte d'un outil qu'on aime utiliser.",
  },
  {
    icon: ShieldCheck,
    title: "La fiabilité avant la démo",
    text: "Nous opérons nos propres produits. Quand quelque chose casse, c'est nous qui le réparons — le week-end compris. Cette responsabilité façonne notre manière de coder.",
  },
  {
    icon: MessageCircle,
    title: "Des réponses humaines",
    text: "Pas de ticket sans réponse, pas de jargon pour noyer le poisson. Vous parlez directement à la personne qui construit votre logiciel.",
  },
];

function About() {
  return (
    <section id="apropos" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="À propos"
        title="Un studio indépendant, une approche exigeante."
      />
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Latiforge est un studio logiciel indépendant basé à Niamey, au
          Niger. Nous développons des applications web, des plateformes SaaS
          et des logiciels métier avec une attention particulière portée à la
          fiabilité, à la simplicité d&apos;utilisation et à la maintenabilité.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Notre approche repose sur une conviction : un bon logiciel doit
          résoudre un problème concret et rester utile dans la durée.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Le studio est porté par un parcours de génie logiciel et une vision
          entrepreneuriale : maîtriser chaque couche — données, backend,
          interface — pour concevoir, construire et faire évoluer des produits
          soi-même, sans dépendance. Notre ambition : forger depuis Niamey des
          logiciels utilisés bien au-delà de nos frontières.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Nous accompagnons les projets à distance, avec une communication
          claire et un suivi adapté aux besoins de chaque client — au Niger,
          en Europe et à l&apos;international.
        </p>
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.title} className="flex flex-col items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <pillar.icon className="size-5" aria-hidden />
            </div>
            <h3 className="mt-4 font-semibold">{pillar.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {pillar.text}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-14 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Basé à Niamey, Niger · Projets à distance en Europe et à
        l&apos;international
      </p>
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
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-120px] -z-10 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-primary/25 blur-[100px] animate-ember-pulse"
          />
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
        <ValueProp />
        <Services />
        <Products />
        <CaseStudies />
        <InteractiveLab locale="fr" />
        <TechSection />
        <Founder />
        <Offers locale="fr" />
        <Approche />
        <ConfigurateurSection />
        <About />
        <FaqSection />
        <Contact />
      </main>
      <SiteFooter locale="fr" />
    </div>
  );
}
