import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { tieLastWords } from "@/lib/text";

const lede = cva("font-display text-pretty", {
  variants: {
    size: { lg: "max-w-[34ch] text-2xl", md: "text-xl" },
  },
  defaultVariants: { size: "lg" },
});

type LedeProps = VariantProps<typeof lede> & {
  className?: string;
  children: ReactNode;
};

// Opening paragraph of a section, in the title family.
export function Lede({ size, className, children }: LedeProps) {
  return (
    <p className={lede({ size, className })}>
      {typeof children === "string" ? tieLastWords(children) : children}
    </p>
  );
}
