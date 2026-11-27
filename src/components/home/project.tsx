import type { ReactNode } from "react";

type ProjectProps = {
  title: string;
  meta: string;
  children: ReactNode;
  placeholder?: string;
  size?: "main" | "short";
};

// Main project (h3, with a visual) or short card (h4, text only).
export function Project({
  title,
  meta,
  children,
  placeholder,
  size = "main",
}: ProjectProps) {
  const Heading = size === "main" ? "h3" : "h4";

  return (
    <article className={`project project--${size} reveal`}>
      <header className="project-header">
        <Heading className="project-title">{title}</Heading>
        <p className="label project-meta">{meta}</p>
      </header>
      {placeholder && (
        <div className="project-visual" role="img" aria-label={placeholder}>
          <span className="label">{placeholder}</span>
        </div>
      )}
      <div className="project-text">{children}</div>
    </article>
  );
}

type NoteProps = { label: string; children: ReactNode };

export function Note({ label, children }: NoteProps) {
  return (
    <p className="note">
      <span className="label">{label}</span> {children}
    </p>
  );
}
