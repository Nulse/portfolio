import type { ReactNode } from "react";

type ProjectProps = {
  title: string;
  meta: string;
  children: ReactNode;
  notes?: ReactNode;
  placeholder: string;
  heading?: "h1" | "h3";
};

// Title and notes on the left, text on the right, the visual across the
// full width underneath.
export function Project({
  title,
  meta,
  children,
  notes,
  placeholder,
  heading: Heading = "h3",
}: ProjectProps) {
  return (
    <article className="project reveal">
      <header className="project-header">
        <Heading className="project-title">{title}</Heading>
        <p className="label project-meta">{meta}</p>
      </header>
      <div className="project-text">{children}</div>
      {notes && <div className="project-notes">{notes}</div>}
      <div className="project-visual" role="img" aria-label={placeholder}>
        <span className="label">{placeholder}</span>
      </div>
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
