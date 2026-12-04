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
      lg: "quote-lg display grid gap-fluid-sm text-3xl leading-tight text-pretty",
    },
  },
  defaultVariants: { size: "md" },
});

type QuoteProps = VariantProps<typeof quote> & {
  source: string;
  children: ReactNode;
};

// Someone else's words, with their source. The large size has its own drawn
// mark, so it sets the text without quotation marks.
export function Quote({ size, source, children }: QuoteProps) {
  const marks =
    size === "lg"
      ? undefined
      : "before:content-[open-quote] after:content-[close-quote]";
  return (
    <figure className={quote({ size })}>
      <blockquote>
        <p className={marks}>{children}</p>
      </blockquote>
      <Label as="figcaption" tone="muted" className="font-label">
        {source}
      </Label>
    </figure>
  );
}
