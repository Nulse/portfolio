import type { ReactNode } from "react";
import { Claim } from "@/components/home/claim";

type StepProps = {
  id: string;
  // Place among the steps, from 1.
  number: number;
  label: string;
  // What the step means, above the project that shows it.
  claim: string;
  children: ReactNode;
};

// A step of the work. On small screens, the heading opens the step like a
// chapter: its number on a rule, as in the steps at the bottom of the screen,
// then its name, larger than the project under it. Beside the rail, which
// carries the step names, it stays for assistive technologies only.
export function Step({ id, number, label, claim, children }: StepProps) {
  const headingId = `step-${id}`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-fluid-md py-fluid-lg"
    >
      <h2 id={headingId} className="grid gap-5 lg:sr-only">
        <span className="flex items-center gap-4 font-label text-label text-muted">
          {String(number).padStart(2, "0")}
          <span className="h-px flex-1 bg-rule" aria-hidden="true" />
        </span>
        <span className="display text-4xl">{label}</span>
      </h2>
      <Claim>{claim}</Claim>
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
