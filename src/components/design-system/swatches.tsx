import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

type SwatchesProps = { colors: Token[]; uses: Record<string, string> };

// The colours of the theme, each with its name, its value and where it serves.
export function Swatches({ colors, uses }: SwatchesProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-gutter gap-y-10 lg:grid-cols-5">
      {colors.map(({ name, value }) => (
        <li key={name} className="grid content-start gap-3">
          <div
            className="aspect-4/3 border border-rule"
            style={{ background: `var(--color-${name})` }}
          />
          <Label>{name}</Label>
          <p className="text-sm text-pretty">{uses[name]}</p>
          <code className="text-xs break-words text-muted">{value}</code>
        </li>
      ))}
    </ul>
  );
}
