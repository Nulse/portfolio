import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";

type StudySectionProps = { id: string; title: string; children: ReactNode };

export function StudySection({ id, title, children }: StudySectionProps) {
  return (
    <section aria-labelledby={id} className="grid gap-fluid-md">
      <Heading as="h2" size="title" id={id} className="max-w-[18ch]">
        {title}
      </Heading>
      {children}
    </section>
  );
}
