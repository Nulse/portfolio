import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

// The display family sets the titles; the others set the text and the labels.
const TEXT: Record<string, string> = {
  label: "font-label uppercase",
  item: "font-label uppercase",
  xs: "font-sans",
  sm: "font-sans",
  base: "font-sans",
  lg: "font-sans",
};

type TypeScaleProps = {
  sizes: Token[];
  labels: { titles: string; text: string };
  specimens: { title: string; text: string };
};

// Two columns: the sizes of the titles, then those of the text.
export function TypeScale({ sizes, labels, specimens }: TypeScaleProps) {
  const titles = sizes.filter(({ name }) => !TEXT[name]).reverse();
  const text = sizes.filter(({ name }) => TEXT[name]).reverse();

  return (
    <div className="page-grid gap-y-fluid-lg">
      <Column
        label={labels.titles}
        sizes={titles}
        specimen={specimens.title}
        className="lg:col-span-7"
      />
      <Column
        label={labels.text}
        sizes={text}
        specimen={specimens.text}
        className="lg:col-start-9 lg:-col-end-1"
      />
    </div>
  );
}

type ColumnProps = {
  label: string;
  sizes: Token[];
  specimen: string;
  className: string;
};

function Column({ label, sizes, specimen, className }: ColumnProps) {
  return (
    <div className={`col-span-full grid content-start gap-8 ${className}`}>
      <Label as="h3" tone="muted">
        {label}
      </Label>
      <ul className="grid gap-8">
        {sizes.map(({ name, value }) => (
          <li key={name} className="grid gap-2 border-t border-rule pt-4">
            <p
              className={`text-pretty ${TEXT[name] ?? "display"}`}
              style={{
                fontSize: `var(--text-${name})`,
                lineHeight: `var(--text-${name}--line-height, 1.2)`,
                letterSpacing: `var(--text-${name}--letter-spacing)`,
              }}
            >
              {specimen}
            </p>
            <p className="flex flex-wrap gap-x-4 text-xs text-muted">
              <span className="font-medium text-ink">{`text-${name}`}</span>
              <code>{value}</code>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
