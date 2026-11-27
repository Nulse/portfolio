import type { ReactNode } from "react";

type ProjectProps = {
  title: string;
  meta: string;
  children: ReactNode;
  headingLevel?: "h3" | "h4";
};

// One project inside a step: main project (h3) or short card (h4).
export function Project({
  title,
  meta,
  children,
  headingLevel = "h3",
}: ProjectProps) {
  const Heading = headingLevel;
  const isMain = headingLevel === "h3";

  return (
    <article className={isMain ? "space-y-3" : "space-y-2 border-t pt-4"}>
      <header>
        <Heading
          className={isMain ? "text-2xl font-semibold" : "font-semibold"}
        >
          {title}
        </Heading>
        <p className="text-sm opacity-70">{meta}</p>
      </header>
      {children}
    </article>
  );
}

type NoteProps = { label: string; children: ReactNode };

export function Note({ label, children }: NoteProps) {
  return (
    <p className="text-sm">
      <span className="font-medium">{label}</span> {children}
    </p>
  );
}
