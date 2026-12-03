import type { ReactNode } from "react";
import { Lede } from "@/components/ui/lede";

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
      <Lede size="md" className="step-claim reveal max-w-[30ch] text-balance">
        {claim}
      </Lede>
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
