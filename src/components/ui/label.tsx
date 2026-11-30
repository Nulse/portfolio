import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const label = cva("font-label text-label uppercase", {
  variants: {
    tone: { ink: "text-ink", muted: "text-muted", inherit: "" },
  },
  defaultVariants: { tone: "inherit" },
});

type LabelProps = VariantProps<typeof label> & {
  as?: "span" | "p" | "dt" | "figcaption" | "h3";
  // Placement only.
  className?: string;
  children: ReactNode;
};

// Small uppercase text: dates, roles, captions.
export function Label({
  as: Tag = "span",
  tone,
  className,
  children,
}: LabelProps) {
  return <Tag className={label({ tone, className })}>{children}</Tag>;
}
