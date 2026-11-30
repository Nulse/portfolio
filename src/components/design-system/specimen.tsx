import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

type SpecimenProps = {
  name: string;
  rule: string;
  code: string;
  children: ReactNode;
};

// A component as the site renders it, with its rule and the code that gives it.
export function Specimen({ name, rule, code, children }: SpecimenProps) {
  return (
    <li className="page-grid gap-y-6 border-t border-rule pt-fluid-sm">
      <div className="col-span-full grid content-start gap-3 lg:col-span-3">
        <Label as="h3">{name}</Label>
        <p className="text-sm text-muted">{rule}</p>
      </div>
      <div className="col-span-full grid justify-items-start gap-8 lg:col-start-4 lg:-col-end-1">
        {children}
        {/* Focusable: long lines scroll sideways on small screens. */}
        <pre
          className="w-full overflow-x-auto bg-surface p-4 text-sm"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reached with the keyboard
          tabIndex={0}
        >
          <code>{code}</code>
        </pre>
      </div>
    </li>
  );
}
