import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  // Id of the title that names the section.
  titleId: string;
  // Background of the page while the section is in view: 1 cream, 2 mist.
  tone: 1 | 2;
  className?: string;
  children: ReactNode;
};

// Section of a page, on the width of the shell.
export function Section({
  id,
  titleId,
  tone,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`shell ${className}`}
      data-section-tone={tone}
    >
      {children}
    </section>
  );
}
