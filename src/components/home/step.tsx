import type { ReactNode } from "react";
import { Claim } from "@/components/home/claim";

type StepProps = {
  id: string;
  label: string;
  // What the step means, above the project that shows it.
  claim: ReactNode;
  children: ReactNode;
};

// A step of the work. On small screens, the heading opens the step like a
// chapter: its name, larger than the project under it. Its number is in the
// steps at the bottom of the screen. Beside the rail, which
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

export function Step({ id, label, claim, children }: StepProps) {
  const headingId = `step-${id}`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-fluid-md py-fluid-lg lg:py-fluid-md"
    >
      {/* On a screen narrowed by a large zoom, the longest word still fits. */}
      <h2
        id={headingId}
        className="display text-5xl max-lg:text-[length:min(var(--text-5xl),15vw)] lg:sr-only"
      >
        <FirstWordAlone label={label} />
      </h2>
      <Claim>{claim}</Claim>
      <div className="grid gap-fluid-xl">{children}</div>
    </section>
  );
}
