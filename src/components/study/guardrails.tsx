import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";

export type Guardrail = {
  title: string;
  body: string;
  // What makes the rule hold, written as it is in the code.
  guard: string;
};

type GuardrailsProps = { label: string; rules: Guardrail[] };

// Rules of a project, each with the check that enforces it set apart on the
// panel tint: two by two, under a rule whose accent is drawn in turn.
export function Guardrails({ label, rules }: GuardrailsProps) {
  return (
    <ul className="grid gap-x-gutter gap-y-fluid-md lg:grid-cols-2">
      {rules.map(({ title, body, guard }) => (
        <li key={title} className="drawn-rule grid content-start gap-4 pt-5">
          <Heading as="h3" size="item">
            {title}
          </Heading>
          <p className="max-w-[52ch] text-pretty">{body}</p>
          <div className="panel grid gap-2 rounded-lg p-5 text-sm text-pretty text-muted">
            <Label tone="muted">{label}</Label>
            <p className="whitespace-pre-line">{guard}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
