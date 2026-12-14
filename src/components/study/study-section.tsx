import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { tieLastWords } from "@/lib/text";

// Where the aside sits: a drawing in the middle of the text, or figures that
// start with the title and take more room.
const ASIDE = {
  middle: {
    row: "items-center",
    header: "lg:col-span-7",
    aside: "lg:col-start-9",
  },
  top: { row: "items-start", header: "lg:col-span-6", aside: "lg:col-start-8" },
} as const;

type StudySectionProps = {
  id: string;
  title: string;
  // Under the title, on its column: what follows has its own.
  intro?: string;
  // Beside the title and the introduction, on large screens.
  aside?: ReactNode;
  asidePlace?: keyof typeof ASIDE;
  // Without it, the section is its title and its introduction.
  children?: ReactNode;
};

export function StudySection({
  id,
  title,
  intro,
  aside,
  asidePlace = "middle",
  children,
}: StudySectionProps) {
  const place = ASIDE[asidePlace];
  // Its columns only beside an aside: in the section itself, a span would add
  // implicit columns and squeeze what follows.
  const header = (
    <header
      className={`grid gap-fluid-sm ${aside ? `col-span-full ${place.header}` : ""}`}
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
        <div className={`page-grid gap-y-fluid-md ${place.row}`}>
          {header}
          <div className={`col-span-full lg:-col-end-1 ${place.aside}`}>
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
