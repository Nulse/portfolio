import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

// Families and cases follow the site: label, text, then the display family.
const FAMILIES: Record<string, string> = {
  label: "font-label uppercase",
  item: "font-label uppercase",
  sm: "font-sans",
  base: "font-sans",
  lg: "font-sans",
};

type TypeScaleProps = { sizes: Token[]; specimen: string };

export function TypeScale({ sizes, specimen }: TypeScaleProps) {
  return (
    <ul className="grid gap-fluid-sm">
      {sizes.map(({ name, value }) => (
        <li key={name} className="page-grid items-baseline gap-y-2">
          <div className="col-span-full grid gap-1 lg:col-span-3">
            <Label>{`text-${name}`}</Label>
            <code className="text-sm text-muted">{value}</code>
          </div>
          <p
            className={`col-span-full truncate py-1 lg:col-start-4 ${FAMILIES[name] ?? "display"}`}
            style={{
              fontSize: `var(--text-${name})`,
              lineHeight: 1.2,
              letterSpacing: `var(--text-${name}--letter-spacing)`,
            }}
          >
            {specimen}
          </p>
        </li>
      ))}
    </ul>
  );
}
