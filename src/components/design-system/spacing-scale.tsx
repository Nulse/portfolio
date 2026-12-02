import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

const CLAMP = /clamp\(([\d.]+)rem,\s*[^,]+,\s*([\d.]+)rem\)/;
const ROOT = 16;

// The range of a fluid spacing, in pixels, from its smallest to its largest.
function range(value: string) {
  const match = CLAMP.exec(value);
  if (!match) return null;
  const [min, max] = [match[1], match[2]].map((rem) => Number(rem) * ROOT);
  return `${min}–${max}`;
}

// Squares at their real size, side by side: they grow with the window.
export function SpacingScale({ spacings }: { spacings: Token[] }) {
  const fluid = spacings.filter(({ value }) => range(value));

  return (
    <ul className="flex flex-wrap items-end gap-x-gutter gap-y-fluid-md">
      {fluid.map(({ name, value }) => (
        <li key={name} className="grid justify-items-start gap-3">
          <div
            className="relative border border-rule bg-surface before:absolute before:-top-px before:-left-px before:h-0.5 before:w-3 before:bg-accent"
            style={{
              width: `var(--spacing-${name})`,
              height: `var(--spacing-${name})`,
            }}
          />
          <Label>{name}</Label>
          <p className="display text-xl tabular-nums">
            {range(value)}
            <span className="ml-1 font-sans text-xs text-muted">px</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
