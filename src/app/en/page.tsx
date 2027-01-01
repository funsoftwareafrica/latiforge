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
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  MAILTO,
  SITE_URL,
  whatsappUrl,
} from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   LATIFORGE — English home page v3.1 (international credibility)
   Native English copy — not a word-for-word translation.
   Only verifiable claims: live demos, real product statuses.
   ════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Latiforge — Business & accounting software, Niger & Belgium",
  description:
    "Latiforge builds custom business and accounting software for companies in Niger and Belgium, and then worldwide.",
  alternates: { canonical: "/en", languages: { fr: "/fr", en: "/en", "x-default": "/" } },
  openGraph: {
    title: "Latiforge — Custom business and accounting software",
    description:
      "Accounting, invoicing, management: reliable software for companies in Niger and Belgium.",
    url: `${SITE_URL}/en`,
    siteName: "Latiforge",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Latiforge — business and accounting software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latiforge — Custom business and accounting software",
    description:
      "Accounting, invoicing, management: reliable software for companies in Niger and Belgium.",
    images: ["/og-image.png"],
  },
};

const WHATSAPP_EN = whatsappUrl(
  "Hello Latiforge, I would like to discuss a software project."
);
const ANTELOPEPAY_WHATSAPP_EN = whatsappUrl(
  "Hello Latiforge, I would like to learn more about AntelopePay and discuss my use case."
);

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
            Business & accounting software agency
          </Badge>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Your operations and accounting,{" "}
            <span className="text-gradient-forge">forged to fit.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Latiforge builds business and accounting software for companies
            in Niger and Belgium: invoicing, accounting, inventory and
            reporting, adapted to your country&apos;s rules.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="btn-shine h-12 px-7 text-base font-semibold">
              <a href="#contact">
                Discuss your project
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base"
            >
              <a href="#services">See our solutions</a>
            </Button>
          </div>

          {/* Quick proof: understood in under ten seconds */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {[
              "SYSCOHADA and Belgian PCMN",
              "Niger and Belgium VAT",
              "Quote configured online",
            ].map((proof) => (
              <li key={proof} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" aria-hidden />
                {proof}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted-foreground">
            Based in Niamey, serving Niger and Belgium, and then the
            world.
          </p>
        </div>

        {/* Visual: animated monogram reveal (poster = static lockup) */}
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
    title: "Accounting software",
    description:
      "Journal entries, ledgers and financial statements, designed around your framework: SYSCOHADA in Niger, the Belgian chart of accounts (PCMN) in Belgium.",
  },
  {
    icon: FileText,
    title: "Custom business software",
    description:
      "Sales, inventory, activity tracking and administration: tools that follow your real processes.",
  },
  {
    icon: ReceiptText,
    title: "Invoicing and VAT",
    description:
      "Quotes, invoices, reminders and per-country VAT, with structured e-invoicing (Peppol) readiness for Belgium.",
  },
  {
    icon: AppWindow,
    title: "Web applications and SaaS",
    description:
      "Browser-based applications with user accounts, permissions and subscriptions.",
  },
  {
    icon: Layers,
    title: "Integrations and data migration",
    description:
      "Connection to your existing tools, import from Excel or legacy software, exports for your accountant.",
  },
  {
    icon: Smartphone,
    title: "Mobile applications",
    description:
      "Android and iOS apps with Flutter, or installable web apps (PWA) for your field teams.",
  },
  {
    icon: Sparkles,
    title: "Automation and AI",
    description:
      "Automated data entry and checks, data analysis and smart assistants.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance and security",
    description:
      "Fixes, updates, backups and security hardening: your software stays reliable over time.",
  },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Services"
        title="What we build"
        subtitle="Business and accounting software designed around your company's real needs."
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

/* ══════════════════ 4. OUR PRODUCTS (single section) ══════════════════ */
/* Real, verifiable statuses:
   - Fakti: deployed and available online (public demo).
   - AntelopePay: deployed as a demo, progressive rollout.
   - Bakery & Clinic: built by Latiforge, not deployed — no screenshots
     or features shown without verification. */
function Products() {
  return (
    <section id="produits" className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          label="Products"
          title="Our products"
          subtitle="Software solutions built to meet the concrete needs of businesses and professionals."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Produit : Le Baobab — application de restaurant en ligne. */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/50 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/baobab-capture.png"
                alt="Menu of the Le Baobab restaurant app"
                width={1280}
                height={800}
                className="h-auto w-full rounded-xl ring-1 ring-border/60"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary">
                  Business software · Food service
                </Badge>
                <Badge variant="outline" className="gap-2 border-primary/40 bg-primary/10 text-primary">
                  <span className="pulse-dot" aria-hidden />
                  Online
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">Le Baobab — online ordering for restaurants</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Customers browse the menu, order and track their delivery. The restaurant and the driver each have their own space.
              </p>
              <ul aria-label="Features of the Le Baobab app" className="mt-4 flex flex-wrap gap-2">
                {["Menu by category", "Cart and ordering", "Order tracking", "Restaurant space", "Driver space", "Delivery zones", "Euro and FCFA", "WhatsApp"].map((feature) => (
                  <li key={feature} className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                    {feature}
                  </li>
                ))}
              </ul>
              <figure className="mt-5 border-l-2 border-primary pl-4">
                <blockquote className="text-sm font-medium italic leading-relaxed">
                  “Honestly, this restaurant app has become a daily habit. Orders go through in seconds, real-time tracking is reliable and the dishes always arrive hot. I recommend it without hesitation!”
                </blockquote>
                <figcaption className="mt-1.5 text-xs text-muted-foreground">
                  The owner of La Caverne restaurant, Toulouse · translated from French
                </figcaption>
              </figure>
              <div className="mt-auto pt-7">
                <Button asChild className="btn-shine">
                  <a href={BAOBAB_URL} target="_blank" rel="noopener noreferrer">
                    View the app
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
              </div>
            </div>
          </article>

          {/* Product 2: AntelopePay — demo online, progressive rollout */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/antelopepay-capture.png"
                alt="Screenshot of the AntelopePay demo — payment collection management"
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
                  Fintech · Payment management
                </Badge>
                <Badge
                  variant="outline"
                  className="gap-2 border-border bg-muted/60 text-muted-foreground"
                >
                  Progressive rollout
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">AntelopePay</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                AntelopePay is a payment collection and financial tracking
                solution. It aims to centralise payment operations and
                improve visibility over cash flows.
              </p>
              <ul
                aria-label="AntelopePay main features"
                className="mt-4 flex flex-wrap gap-2"
              >
                {[
                  "Multichannel collection",
                  "Reconciliation",
                  "History & reports",
                  "Financial dashboard",
                  "Operations tracking",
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
                Built with the studio stack: Next.js · TypeScript ·
                PostgreSQL · Prisma
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a
                    href={ANTELOPEPAY_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try the demo
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Rolling out progressively —{" "}
                  <a
                    href={ANTELOPEPAY_WHATSAPP_EN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-2 transition-opacity hover:opacity-80"
                  >
                    tell us about your use case
                  </a>
                  .
                </p>
              </div>
            </div>
          </article>

          {/* Product 3: Bakery & pastry — built, not deployed.
              No screenshot (no public deployment): identity panel,
              never presented as a real capture. */}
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
                  Business software · Retail
                </Badge>
                <Badge
                  variant="outline"
                  className="border-border bg-muted/60 text-muted-foreground"
                >
                  Built · Not deployed
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">
                Bakery &amp; pastry management software
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A business application designed to support the day-to-day
                management of a bakery and pastry shop. This project shows
                our ability to build solutions tailored to the specific needs
                of retail businesses.
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a href="#contact">Contact us</a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Built by Latiforge — demo available on request.
                </p>
              </div>
            </div>
          </article>

          {/* Product 4: Clinic & patients — built, not deployed.
              Health data: no real data, no public screenshots. */}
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
                  Business software · Healthcare
                </Badge>
                <Badge
                  variant="outline"
                  className="border-border bg-muted/60 text-muted-foreground"
                >
                  Built · Not deployed
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">
                Clinic &amp; patient management software
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A business application designed to help a clinic organise its
                activities and manage patient information. This project
                reflects our experience building software adapted to the
                healthcare sector.
              </p>
              <div className="mt-auto pt-7">
                <Button asChild variant="outline">
                  <a href="#contact">Contact us</a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Built by Latiforge — demo available on request.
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
    detail: "The fastest channel",
    href: WHATSAPP_EN,
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    detail: CONTACT_EMAIL,
    href: MAILTO,
    external: false,
  },
  {
    icon: Phone,
    title: "Phone",
    detail: CONTACT_PHONE_DISPLAY,
    href: `tel:${CONTACT_PHONE_DISPLAY.replace(/\s/g, "")}`,
    external: false,
  },
  {
    icon: Video,
    title: "Video call",
    detail: "Online meeting on request",
    href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Video call appointment request",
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
          title="Let's talk about your next project."
          subtitle="You want to build an application, modernise your management or automate certain tasks? Tell us about your need. Together we'll work out a solution that fits your objectives."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="btn-shine h-12 px-7 text-base font-semibold">
            <a href="#contact-form">
              Request a quote
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
            <a
              href={WHATSAPP_EN}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" aria-hidden />
              Discuss on WhatsApp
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

/* ══════════════════ 9. PROJECT CONFIGURATOR ══════════════════ */
function ConfiguratorSection() {
  return (
    <section id="configurateur" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Smart configurator"
        title="Configure your project in 2 minutes"
        subtitle="Industry, project type, features, budget and timeline: describe your need in a few clicks, and we will work out the rest with you."
      />
      <ProjectConfigurator locale="en" />
    </section>
  );
}

/* ══════════════════ PAGE ══════════════════ */
export default function PageEn() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav home locale="en" />
      <main className="flex-1">
        <Hero />
        <Scene locale="en" />
        <Markets locale="en" />
        <Services />
        <Products />
        <InteractiveLab locale="en" />
        <Founder locale="en" />
        <ConfiguratorSection />
        <FaqSection
          questions={QUESTIONS_EN}
          titre="Frequently asked questions"
          sousTitre="Everything people ask us before starting a project. Something is missing? Write to us."
        />
        <Contact />
      </main>
      <SiteFooter locale="en" />
    </div>
  );
}

/* ══════════════════ 9. FAQ (EN) ══════════════════ */
const QUESTIONS_EN = [
  {
    question: "Do you work with European clients?",
    reponse:
      "Yes. We work remotely and are available for projects in Belgium, France and elsewhere in Europe. We communicate in English or French (video calls, email, WhatsApp), and the one-to-two-hour time difference makes regular check-ins easy.",
  },
  {
    question: "How does a remote project work?",
    reponse:
      "Much like a local one: a first conversation to understand your needs, a written proposal, then development broken into milestones. At each milestone you try a usable version and validate before we continue. You follow progress continuously, with no surprises at the end.",
  },
  {
    question: "How are quotes established?",
    reponse:
      "After an initial scoping conversation, we send a detailed quote: exact scope, deliverables, timeline and price. Quotes are free and carry no obligation. If it changes along the way, it changes with your agreement — never after the fact.",
  },
  {
    question: "What kind of software do you build?",
    reponse:
      "Accounting software, business software (invoicing, inventory, activity tracking), web applications, SaaS platforms, automation and dashboards.",
  },
  {
    question: "How do payments work?",
    reponse:
      "Usually a deposit to start, then instalments tied to validated milestones, by bank transfer. Exact terms (schedule, currency, invoicing) are written in the quote and documented for every payment.",
  },
  {
    question: "Who owns the source code?",
    reponse:
      "You do. On delivery, the complete documented source code is yours, in a repository you control. Your data is exportable at any time: no lock-in.",
  },
  {
    question: "Do you offer maintenance?",
    reponse:
      "Yes. Fixes, security updates, backups and progressive improvements. We agree on a format together (a retainer or on-demand work), and every addition is quoted before it is built.",
  },
  {
    question: "How do you protect data?",
    reponse:
      "We apply industry best practices: encrypted communication (HTTPS), access protected by individual accounts, passwords stored in hashed form, regular backups and export of your data. We claim no certification; if your activity has specific requirements (health data, GDPR), we discuss them at the scoping stage.",
  },
  {
    question: "Can we test your products?",
    reponse:
      "Yes. The Le Baobab restaurant app and AntelopePay are available online. For a custom business application, we arrange a personalised demo on request.",
  },
  {
    question: "How do we start a project?",
    reponse:
      "Describe your need in a few lines — through the contact form, by email or on WhatsApp. We set up a first call, then you receive a clear proposal: scope, timeline, budget. Nothing is binding until the quote is validated.",
  },
];
