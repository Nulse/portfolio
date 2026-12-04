import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { tieLastWords } from "@/lib/text";

type StudySectionProps = {
  id: string;
  title: string;
  // Under the title, on its column: what follows has its own.
  intro?: string;
  // Beside the title and the introduction, on large screens.
  aside?: ReactNode;
  // Without it, the section is its title and its introduction.
  children?: ReactNode;
};

export function StudySection({
  id,
  title,
  intro,
  aside,
  children,
}: StudySectionProps) {
  // Its columns only beside an aside: in the section itself, a span would add
  // implicit columns and squeeze what follows.
  const header = (
    <header
      className={`grid gap-fluid-sm ${aside ? "col-span-full lg:col-span-7" : ""}`}
    >
      <Heading as="h2" size="title" id={id} className="max-w-[18ch]">
        {title}
      </Heading>
      {intro && (
        <p className="max-w-[52ch] text-pretty whitespace-pre-line">
          {tieLastWords(intro)}
        </p>
      )}
    </header>
  );

  return (
    <section aria-labelledby={id} className="grid gap-fluid-md">
      {aside ? (
        <div className="page-grid items-center gap-y-fluid-md">
          {header}
          <div className="col-span-full lg:col-start-9 lg:-col-end-1">
            {aside}
          </div>
        </div>
      ) : (
        header
      )}
      {children}
    </section>
  );
}
