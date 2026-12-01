import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const heading = cva("text-balance", {
  variants: {
    size: {
      section: "display text-5xl",
      title: "display text-3xl",
      item: "font-label text-item uppercase",
    },
  },
});

type HeadingProps = VariantProps<typeof heading> & {
  as: "h1" | "h2" | "h3" | "p" | "span";
  size: "section" | "title" | "item";
  id?: string;
  // Placement only: the look belongs to the sizes.
  className?: string;
  children: ReactNode;
};

// The level of a title (`as`) and its size are chosen apart.
export function Heading({
  as: Tag,
  size,
  id,
  className,
  children,
}: HeadingProps) {
  return (
    <Tag id={id} className={heading({ size, className })}>
      {children}
    </Tag>
  );
}
