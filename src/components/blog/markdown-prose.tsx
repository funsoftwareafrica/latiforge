import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Rendu markdown du blog v1.4 — styles cohérents avec le thème « Braise »
 * (pas de plugin prose : classes tailwind simples, mappées élément par
 * élément pour un contrôle total du design). remark-gfm active les
 * tableaux, indispensables pour les articles TVA / facturation.
 */
export function MarkdownProse({ contenu }: { contenu: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: (props: ComponentPropsWithoutRef<"h2">) => (
          <h2
            className="mt-12 scroll-mt-24 text-2xl font-bold tracking-tight text-foreground first:mt-0 sm:text-[1.7rem]"
            {...props}
          />
        ),
        h3: (props: ComponentPropsWithoutRef<"h3">) => (
          <h3
            className="mt-8 scroll-mt-24 text-lg font-semibold text-foreground sm:text-xl"
            {...props}
          />
        ),
        p: (props: ComponentPropsWithoutRef<"p">) => (
          <p
            className="mt-5 leading-relaxed text-muted-foreground first:mt-0"
            {...props}
          />
        ),
        ul: (props: ComponentPropsWithoutRef<"ul">) => (
          <ul
            className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed text-muted-foreground marker:text-primary"
            {...props}
          />
        ),
        ol: (props: ComponentPropsWithoutRef<"ol">) => (
          <ol
            className="mt-5 list-decimal space-y-2.5 pl-5 leading-relaxed text-muted-foreground marker:font-semibold marker:text-primary"
            {...props}
          />
        ),
        li: (props: ComponentPropsWithoutRef<"li">) => (
          <li className="pl-1" {...props} />
        ),
        strong: (props: ComponentPropsWithoutRef<"strong">) => (
          <strong className="font-semibold text-foreground" {...props} />
        ),
        a: (props: ComponentPropsWithoutRef<"a">) => (
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
          />
        ),
        blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
          <blockquote
            className="mt-6 rounded-r-xl border-l-2 border-primary/60 bg-primary/5 py-4 pl-5 pr-4 text-foreground/90"
            {...props}
          />
        ),
        table: (props: ComponentPropsWithoutRef<"table">) => (
          <div className="mt-6 overflow-x-auto rounded-xl border border-border/70">
            <table
              className="w-full border-collapse text-sm tabular-nums"
              {...props}
            />
          </div>
        ),
        thead: (props: ComponentPropsWithoutRef<"thead">) => (
          <thead className="bg-muted/50" {...props} />
        ),
        th: (props: ComponentPropsWithoutRef<"th">) => (
          <th
            className="border-b border-border/70 px-4 py-3 text-left font-semibold text-foreground"
            {...props}
          />
        ),
        td: (props: ComponentPropsWithoutRef<"td">) => (
          <td
            className="border-b border-border/50 px-4 py-3 text-muted-foreground last:border-b-0"
            {...props}
          />
        ),
      }}
    >
      {contenu}
    </ReactMarkdown>
  );
}
