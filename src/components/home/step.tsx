import type { ReactNode } from "react";
import { Claim } from "@/components/home/claim";

type StepProps = {
  id: string;
  label: string;
  // What the step means, above the project that shows it.
  claim: string;
  children: ReactNode;
};

// A step of the work. Beside the rail, which carries the step names, the heading
// stays for assistive technologies only.
export function Step({ id, label, claim, children }: StepProps) {
  const headingId = `step-${id}`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-fluid-md py-fluid-lg"
    >
      <h2 id={headingId} className="display text-2xl text-muted lg:sr-only">
        {label}
      </h2>
      <Claim>{claim}</Claim>
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
