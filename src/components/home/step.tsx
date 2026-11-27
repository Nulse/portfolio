import type { ReactNode } from "react";

type StepProps = {
  index: number;
  label: string;
  children: ReactNode;
};

export function Step({ index, label, children }: StepProps) {
  const headingId = `step-${index}`;

  return (
    <section aria-labelledby={headingId} className="space-y-6">
      <h2 id={headingId} className="text-sm uppercase tracking-wide">
        <span className="tabular-nums">0{index}</span> {label}
      </h2>
      {children}
    </section>
  );
}
