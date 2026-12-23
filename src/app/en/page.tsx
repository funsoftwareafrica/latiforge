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
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  FAKTI_URL,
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
  title: "Latiforge — Software studio: fintech, SaaS & business tools",
  description:
    "Latiforge designs web applications, SaaS platforms and custom business software. An independent software studio based in Niamey, Niger — available for remote projects across Europe and worldwide.",
  alternates: { canonical: "/en", languages: { fr: "/fr", en: "/en", "x-default": "/" } },
  openGraph: {
    title: "Latiforge — Reliable software, built to last",
    description:
      "Reliable, scalable, easy-to-use web applications, SaaS platforms and custom business software. Independent software studio — remote projects in Europe and worldwide.",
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
        alt: "Latiforge — software studio: fintech, SaaS & business tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latiforge — Reliable software, built to last",
    description:
      "Web applications, SaaS platforms and custom business software. Independent software studio — remote projects in Europe and worldwide.",
    images: ["/og-image.png"],
  },
};

const WHATSAPP_EN = whatsappUrl(
  "Hello Latiforge, I would like to discuss a software project."
);
const ANTELOPEPAY_WHATSAPP_EN = whatsappUrl(
  "Hello Latiforge, I would like to learn more about AntelopePay and discuss my use case."
);

/* Étincelles montantes du hero — valeurs fixes (déterministes). */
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
            Independent software studio
          </Badge>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Reliable software,{" "}
            <span className="text-gradient-forge">built to last.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Latiforge designs web applications, SaaS platforms and custom
            business software for companies that want to streamline their
            operations and accelerate their digital transformation.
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
              <a href="#produits">Explore our products</a>
            </Button>
          </div>

          {/* Quick proof: understood in under ten seconds */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {[
              "4 products built in-house",
              "Interactive demos to try",
              "Quote configured online",
            ].map((proof) => (
              <li key={proof} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" aria-hidden />
                {proof}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted-foreground">
            Based in Niamey, Niger. Available for remote projects in Europe
            and worldwide.
          </p>
        </div>

        {/* Visual: animated monogram reveal (poster = static lockup) */}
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

/* ══════════════════ 2. WHY LATIFORGE ══════════════════ */
const VALUE_PROPS = [
  {
    title: "Concrete products",
    text: "We build our own applications, which lets us apply our methods to real projects before offering them to other companies.",
  },
  {
    title: "A structured approach",
    text: "Every project starts with understanding your needs, followed by clear design, progressive development and testing.",
  },
  {
    title: "Lasting support",
    text: "We favour maintainable, documented solutions that can evolve with your business needs.",
  },
];

function ValueProp() {
  return (
    <section aria-label="Why Latiforge" className="border-b border-border/60">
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
    title: "Professional website creation",
    description:
      "Fast, elegant showcase and e-commerce websites, designed to build trust and turn your visitors into clients.",
  },
  {
    icon: AppWindow,
    title: "Web application development",
    description:
      "Professional applications tailored to your business processes, accessible from a browser and simple to use.",
  },
  {
    icon: Smartphone,
    title: "Android and iOS mobile apps",
    description:
      "Cross-platform apps built with Flutter, or installable web apps (PWA): your tools in the pocket of your teams and clients.",
  },
  {
    icon: FileText,
    title: "Custom management software",
    description:
      "Invoicing, sales management, inventory, activity tracking and administrative organisation: tools that fit the way you work.",
  },
  {
    icon: Layers,
    title: "SaaS platforms",
    description:
      "Online platforms with user accounts, permissions, subscriptions and the features your business needs.",
  },
  {
    icon: CreditCard,
    title: "Fintech solutions",
    description:
      "Tools for payment collection, reconciliation and financial reporting, designed around each project's needs.",
  },
  {
    icon: Sparkles,
    title: "Artificial intelligence and automation",
    description:
      "Automating repetitive tasks, data analysis and smart assistants: AI applied where it genuinely saves you time.",
  },
  {
    icon: ShieldCheck,
    title: "App maintenance and security",
    description:
      "Fixes, updates, backups and security hardening: your application stays reliable over time.",
  },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Services"
        title="What we build"
        subtitle="Digital solutions designed around your company's real needs."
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
          {/* Product 1: Fakti — deployed, public demo */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
            <div className="border-b border-border/60 bg-muted/40 p-4">
              <Image
                src="/produits/fakti-capture.png"
                alt="Screenshot of the Fakti demo — invoicing interface"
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
                  SaaS · Invoicing
                </Badge>
                <Badge
                  variant="outline"
                  className="gap-2 border-primary/40 bg-primary/10 text-primary"
                >
                  <span className="pulse-dot" aria-hidden />
                  Live
                </Badge>
              </div>
              <h3 className="mt-5 text-2xl font-bold">Fakti</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Fakti simplifies quote, invoice and payment management. Built
                for small and medium-sized businesses, it helps you organise
                invoicing and keep track of payments.
              </p>
              <ul
                aria-label="Fakti main features"
                className="mt-4 flex flex-wrap gap-2"
              >
                {[
                  "Quotes & PDF invoices",
                  "Payment tracking",
                  "Automatic reminders",
                  "Configurable taxes",
                  "Data export",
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
                Built with the studio stack: Next.js · React · TypeScript ·
                PostgreSQL · PWA
              </p>
              <div className="mt-auto pt-7">
                <Button asChild className="btn-shine">
                  <a href={FAKTI_URL} target="_blank" rel="noopener noreferrer">
                    Try the demo
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  No signup required · Full interactive demo
                </p>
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

/* ══════════════════ 5. TECHNOLOGY (official logos) ══════════════════ */
const TECH_GROUPS: Array<{ label: string; slugs: TechSlug[] }> = [
  { label: "Frontend", slugs: ["nextdotjs", "react", "typescript", "javascript", "tailwindcss"] },
  { label: "Backend & databases", slugs: ["nodedotjs", "postgresql", "prisma"] },
  { label: "Mobile & desktop", slugs: ["flutter", "dart"] },
];

/* PWA and Applied AI: generic pictograms (not brands), same visual
   treatment as the official logos. */
const TECH_PICTOGRAMS = [
  { name: "PWA", icon: MonitorSmartphone },
  { name: "Applied AI", icon: Sparkles },
];

function TechSection() {
  return (
    <section id="technologies" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="Technology"
        title="The technology behind our solutions"
        subtitle="Proven technologies for building reliable, performant and maintainable applications."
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
            Other
          </p>
          <ul className="mt-4 flex flex-wrap gap-4" aria-label="Other skills">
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
        No trendy tech for show: every choice is justified by stability,
        speed and maintenance cost over three to five years. The logos shown
        are the official identities of each technology; PWA and Applied AI
        are represented by generic pictograms.
      </p>
    </section>
  );
}

/* ══════════════════ 6. OUR APPROACH (differentiation) ══════════════════ */
const ADVANTAGES = [
  {
    title: "Tailor-made solutions",
    text: "Every application is designed around the project's needs — no imposed template: features follow your real processes.",
  },
  {
    title: "Direct communication",
    text: "Clear exchanges with the person responsible for development. No middleman, no jargon: you talk to whoever builds.",
  },
  {
    title: "Transparent quotes",
    text: "Scope and costs defined before the project starts. You know what you pay, and for what.",
  },
  {
    title: "Step-by-step development",
    text: "Milestones that let you follow progress: what's delivered, what remains, what comes next.",
  },
  {
    title: "Maintainable code",
    text: "An organised, documented architecture that makes evolution easy — by us, or by any developer who takes over.",
  },
  {
    title: "Ongoing support",
    text: "Maintenance and improvements available after delivery: your tool keeps evolving with your business.",
  },
];

function Approche() {
  return (
    <section id="approche" className="border-y border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          label="Our approach"
          title="Why work with Latiforge?"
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

          {/* 7th argument, full-width highlight */}
          <SpotlightCard className="rounded-2xl border border-primary/40 bg-card p-6 sm:col-span-2 lg:col-span-3">
            <span aria-hidden className="font-mono text-xs tabular-nums text-primary">
              07
            </span>
            <h3 className="mt-3 font-semibold">Remote collaboration</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              We work from Niamey with clients in Niger, Belgium, France and
              beyond: regular video-call check-ins, online demos at every
              milestone, day-to-day exchanges over WhatsApp or email. Distance
              doesn&apos;t compromise clarity or pace — and a test account
              lets you follow the product while it is being built.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ 7. ABOUT ══════════════════ */
const PILLARS = [
  {
    icon: FileText,
    title: "Craftsmanship",
    text: "Every screen, every request, every error message is worked on. Detail isn't a luxury: it's what separates a tool you tolerate from a tool you like using.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability before the demo",
    text: "We run our own products. When something breaks, we fix it — weekends included. That responsibility shapes the way we code.",
  },
  {
    icon: MessageCircle,
    title: "Human answers",
    text: "No unanswered ticket, no fog of jargon. You talk directly to the person building your software.",
  },
];

function About() {
  return (
    <section id="apropos" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        label="About"
        title="An independent studio with a demanding standard."
      />
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Latiforge is an independent software studio based in Niamey,
          Niger. We build web applications, SaaS platforms and business
          software with particular attention to reliability, ease of use and
          maintainability.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Our approach rests on one conviction: good software solves a
          concrete problem and remains useful over time.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          The studio is backed by a software-engineering background and an
          entrepreneurial vision: mastering every layer — data, backend,
          interface — to design, build and evolve products ourselves, with no
          dependencies. Our ambition: forge software from Niamey that is used
          far beyond our borders.
        </p>
        <p className="text-lg leading-relaxed text-muted-foreground">
          We work remotely, with clear communication and follow-up adapted
          to each client&apos;s needs — in Niger, in Europe and
          internationally.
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
        Based in Niamey, Niger · Remote projects in Europe and worldwide
      </p>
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
        <ValueProp />
        <Services />
        <Products />
        <CaseStudies locale="en" />
        <InteractiveLab locale="en" />
        <TechSection />
        <Founder locale="en" />
        <Offers locale="en" />
        <Approche />
        <ConfiguratorSection />
        <About />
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
      "Custom web applications, SaaS platforms, management software (invoicing, inventory, activity tracking), automation tools, dashboards and financial tracking solutions. Our own products, Fakti and AntelopePay, illustrate these areas.",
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
      "Yes. Fakti and AntelopePay are available online as free demos, no signup required. For a custom business application, we arrange a personalised demo on request.",
  },
  {
    question: "How do we start a project?",
    reponse:
      "Describe your need in a few lines — through the contact form, by email or on WhatsApp. We set up a first call, then you receive a clear proposal: scope, timeline, budget. Nothing is binding until the quote is validated.",
  },
];
