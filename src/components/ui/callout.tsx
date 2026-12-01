import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

const CALLOUT =
  "border-l-2 border-accent pl-5 font-display text-xl text-pretty";

// A result or a notice, set apart from the text.
export function Callout({ children }: { children: ReactNode }) {
  return <p className={CALLOUT}>{children}</p>;
}

const quote = cva("", {
  variants: {
    size: {
      md: `${CALLOUT} grid gap-4`,
      lg: "display grid gap-fluid-sm text-3xl leading-tight text-pretty [&_p]:before:text-signal [&_p]:after:text-signal",
    },
  },
  defaultVariants: { size: "md" },
});

type QuoteProps = VariantProps<typeof quote> & {
  source: string;
  children: ReactNode;
};

// Someone else's words, with their source.
export function Quote({ size, source, children }: QuoteProps) {
  return (
    <figure className={quote({ size })}>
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
