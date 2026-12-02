import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";

type StudySectionProps = {
  id: string;
  title: string;
  // Under the title, on its column: what follows has its own.
  intro?: string;
  // Without it, the section is its title and its introduction.
  children?: ReactNode;
};

export function StudySection({
  id,
  title,
  intro,
  children,
}: StudySectionProps) {
  return (
    <section aria-labelledby={id} className="grid gap-fluid-md">
      <header className="grid gap-fluid-sm">
        <Heading as="h2" size="title" id={id} className="max-w-[18ch]">
          {title}
        </Heading>
        {intro && <p className="max-w-[60ch] text-pretty">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
