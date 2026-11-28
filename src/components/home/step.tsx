import type { ReactNode } from "react";

type StepProps = {
  id: string;
  label: string;
  children: ReactNode;
};

// A step of the work. The label is plain text, not a numbered card:
// the projects carry the step.
export function Step({ id, label, children }: StepProps) {
  const headingId = `step-${id}`;

  return (
    <section id={id} aria-labelledby={headingId} className="step">
      <h2 id={headingId} className="step-label">
        {label}
      </h2>
      <div className="step-body">{children}</div>
    </section>
  );
}
