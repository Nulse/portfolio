import type { ReactNode } from "react";

type StepProps = {
  id: string;
  label: string;
  children: ReactNode;
};

// A step of the work. Beside the rail, which carries the step names, the heading
// stays for assistive technologies only.
export function Step({ id, label, children }: StepProps) {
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
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
