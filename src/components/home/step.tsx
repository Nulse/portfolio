import type { ReactNode } from "react";
import { Claim } from "@/components/home/claim";

type StepProps = {
  id: string;
  // Place among the steps, from 1.
  number: number;
  label: string;
  // What the step means, above the project that shows it.
  claim: ReactNode;
  children: ReactNode;
};

// A step of the work. On small screens, the heading opens the step like a
// chapter: its name, larger than the project under it, and its number, as in
// the steps at the bottom of the screen. Beside the rail, which
// carries the step names, it stays for assistive technologies only.
// In a name of several words, the first one keeps a line to itself on small
// screens: « Comprendre / un métier ».
function FirstWordAlone({ label }: { label: string }) {
  const [first, ...rest] = label.split(" ");
  if (rest.length === 0) return label;
  return (
    <>
      {first}
      <br className="lg:hidden" /> {rest.join(" ")}
    </>
  );
}

export function Step({ id, number, label, claim, children }: StepProps) {
  const headingId = `step-${id}`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-fluid-md py-fluid-lg lg:py-fluid-md"
    >
      <h2
        id={headingId}
        className="flex items-baseline justify-between gap-4 lg:sr-only"
      >
        {/* On a screen narrowed by a large zoom, the longest word still fits. */}
        <span className="display text-5xl max-lg:text-[length:min(var(--text-5xl),13.3vw)]">
          <FirstWordAlone label={label} />
        </span>
        <span className="font-label text-label text-muted">
          {String(number).padStart(2, "0")}
        </span>
      </h2>
      <Claim>{claim}</Claim>
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
