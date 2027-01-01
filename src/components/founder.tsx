import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/spotlight-card";
import { GithubIcon, LinkedinIcon } from "@/components/site-footer";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

/* ════════════════════════════════════════════════════════════
   LE FONDATEUR — Hamadou Ali Abdoul Latif.
   « Derrière chaque logiciel, une vision humaine. »
   La marque reste LATIFORGE ; ici, on montre la personne qui se
   trouve derrière les logiciels : interlocuteur direct, parcours
   réel, contacts professionnels vérifiables (LinkedIn, GitHub).
   ════════════════════════════════════════════════════════════ */

const TEXTE = {
  fr: {
    label: "Le fondateur",
    title: "Derrière chaque logiciel, une vision humaine.",
    photoAlt: "Portrait de Hamadou Ali Abdoul Latif, fondateur de Latiforge",
    nom: "Hamadou Ali Abdoul Latif",
    titre: "Fondateur de Latiforge · Développeur logiciel",
    etudes: "Actuellement en Master 2 génie logiciel",
    promesse:
      "Un interlocuteur direct. Une expertise technique. Des solutions construites avec exigence.",
    paragraphes: [
      "Je suis le fondateur de Latiforge, une agence de logiciels métier et comptables basée à Niamey, au Niger.",
      "Actuellement en Master 2 génie logiciel, je conçois et développe des applications web, des plateformes SaaS et des logiciels métier.",
      "À travers Latiforge, mon ambition est de créer des solutions numériques fiables, intuitives et durables, capables de répondre aux besoins réels des entreprises, au Niger, en Belgique et ailleurs.",
      "Je privilégie une approche fondée sur la qualité technique, la transparence et la collaboration directe avec chaque client.",
    ],
    expertiseLabel: "Domaines d'expertise",
    expertises: [
      "Applications web — Next.js · React",
      "Plateformes SaaS & logiciels métier",
      "Fintech & suivi des encaissements",
      "Applications mobiles — Flutter · PWA",
      "Intelligence artificielle appliquée",
    ],
    cta: "Discuter de mon projet",
  },
  en: {
    label: "The founder",
    title: "Behind every software, a human vision.",
    photoAlt: "Portrait of Hamadou Ali Abdoul Latif, founder of Latiforge",
    nom: "Hamadou Ali Abdoul Latif",
    titre: "Founder of Latiforge · Software developer",
    etudes: "Currently completing a Master's in software engineering",
    promesse:
      "A direct point of contact. Technical expertise. Solutions built with care.",
    paragraphes: [
      "I am the founder of Latiforge, a business and accounting software agency based in Niamey, Niger.",
      "Currently completing a Master's degree in software engineering, I design and build web applications, SaaS platforms and business software.",
      "Through Latiforge, my ambition is to create reliable, intuitive and long-lasting digital solutions that meet the real needs of businesses, in Niger, Belgium and beyond.",
      "I favour an approach built on technical quality, transparency and direct collaboration with every client.",
    ],
    expertiseLabel: "Areas of expertise",
    expertises: [
      "Web applications — Next.js · React",
      "SaaS platforms & business software",
      "Fintech & payment tracking",
      "Mobile apps — Flutter · PWA",
      "Applied artificial intelligence",
    ],
    cta: "Discuss my project",
  },
} as const;

export function Founder({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const t = TEXTE[locale];
  return (
    <section id="fondateur" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {t.label}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.title}
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Carte identité : photo, nom, titre, réseaux */}
        <SpotlightCard className="rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <Image
            src="/hamadou-fondateur.jpg"
            alt={t.photoAlt}
            width={800}
            height={1000}
            className="h-auto w-full rounded-xl object-cover ring-1 ring-border/60"
          />
          <h3 className="mt-5 text-xl font-bold">{t.nom}</h3>
          <p className="mt-1 text-sm font-medium text-primary">{t.titre}</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <GraduationCap className="size-4 text-primary" aria-hidden />
            {t.etudes}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline" size="sm">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon className="size-4" aria-hidden />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="size-4" aria-hidden />
                GitHub
              </a>
            </Button>
          </div>
        </SpotlightCard>

        {/* Carte présentation : promesse, parcours, vision, CTA */}
        <SpotlightCard className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <blockquote className="border-l-2 border-primary pl-4 text-sm font-semibold leading-relaxed">
            {t.promesse}
          </blockquote>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            {t.paragraphes.map((paragraphe) => (
              <p key={paragraphe.slice(0, 24)}>{paragraphe}</p>
            ))}
          </div>
          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {t.expertiseLabel}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label={t.expertiseLabel}>
            {t.expertises.map((expertise) => (
              <li
                key={expertise}
                className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
              >
                {expertise}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-7">
            <Button asChild className="btn-shine">
              <a href="#contact">
                {t.cta}
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
