import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

// The colours of the theme, each with its name and its value.
export function Swatches({ colors }: { colors: Token[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-gutter gap-y-8 lg:grid-cols-5">
      {colors.map(({ name, value }) => (
        <li key={name} className="grid content-start gap-3">
          <div
            className="aspect-4/3 border border-rule"
            style={{ background: `var(--color-${name})` }}
          />
          <Label>{name}</Label>
          <code className="text-sm break-words text-muted">{value}</code>
        </li>
      ))}
    </ul>
  );
}
