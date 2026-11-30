import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

const CALLOUT =
  "border-l-2 border-accent pl-5 font-display text-xl text-pretty";

// A result or a notice, set apart from the text.
export function Callout({ children }: { children: ReactNode }) {
  return <p className={CALLOUT}>{children}</p>;
}

type QuoteProps = { source: string; children: ReactNode };

// Someone else's words, with their source.
export function Quote({ source, children }: QuoteProps) {
  return (
    <figure className={`${CALLOUT} grid gap-4`}>
      <blockquote>
        <p className="before:content-[open-quote] after:content-[close-quote]">
          {children}
        </p>
      </blockquote>
      <Label as="figcaption" tone="muted" className="font-label">
        {source}
      </Label>
    </figure>
  );
}
