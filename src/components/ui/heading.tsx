import { cva, type VariantProps } from "class-variance-authority";
import { type CSSProperties, Fragment, type ReactNode } from "react";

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

// The level of a title (`as`) and its size are chosen apart. The largest come
// in word by word (.words).
export function Heading({
  as: Tag,
  size,
  id,
  className,
  children,
}: HeadingProps) {
  const byWord = size === "section" && typeof children === "string";

  return (
    <Tag
      id={id}
      className={heading({ size, className: [byWord && "words", className] })}
    >
      {byWord ? <Words text={children} /> : children}
    </Tag>
  );
}

// Splits on plain spaces only: a non-breaking space keeps its words together.
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the words of a fixed text, in order
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="word" style={{ "--word": index } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}
