import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

// Bars at their real size: they follow the width of the window.
export function SpacingScale({ spacings }: { spacings: Token[] }) {
  return (
    <ul className="grid gap-6">
      {spacings.map(({ name, value }) => (
        <li key={name} className="page-grid items-center gap-y-2">
          <div className="col-span-full grid gap-1 lg:col-span-3">
            <Label>{name}</Label>
            <code className="text-sm text-muted">{value}</code>
          </div>
          <div className="col-span-full lg:col-start-4">
            <div
              className="h-3 bg-accent"
              style={{ width: `var(--spacing-${name})` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
