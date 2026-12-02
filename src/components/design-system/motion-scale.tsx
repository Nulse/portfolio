import type { CSSProperties } from "react";
import { PlayInView } from "@/components/media/play-in-view";
import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

type MotionScaleProps = {
  curves: Token[];
  durations: Token[];
  labels: { curves: string; durations: string };
};

// Each curve moves a dot across its track, each duration fills its bar, in a
// loop, while on screen.
export function MotionScale({ curves, durations, labels }: MotionScaleProps) {
  return (
    <PlayInView>
      <div className="page-grid gap-y-fluid-lg">
        <Group label={labels.curves} className="lg:col-span-6">
          {curves.map(({ name, value }) => (
            <Row key={name} name={`ease-${name}`} value={value}>
              <div
                className="motion-demo motion-curve"
                style={
                  { "--demo-ease": `var(--ease-${name})` } as CSSProperties
                }
              />
            </Row>
          ))}
        </Group>
        <Group
          label={labels.durations}
          className="lg:col-start-8 lg:-col-end-1"
        >
          {durations.map(({ name, value }) => (
            <Row key={name} name={`duration-${name}`} value={value}>
              <div
                className="motion-demo motion-duration"
                style={
                  {
                    "--demo-duration": `var(--duration-${name})`,
                  } as CSSProperties
                }
              />
            </Row>
          ))}
        </Group>
      </div>
    </PlayInView>
  );
}

type GroupProps = {
  label: string;
  className: string;
  children: React.ReactNode;
};

function Group({ label, className, children }: GroupProps) {
  return (
    <div className={`col-span-full grid content-start gap-6 ${className}`}>
      <Label as="h3" tone="muted">
        {label}
      </Label>
      <ul className="grid gap-6">{children}</ul>
    </div>
  );
}

type RowProps = { name: string; value: string; children: React.ReactNode };

function Row({ name, value, children }: RowProps) {
  return (
    <li className="grid gap-3 border-t border-rule pt-4">
      {children}
      <p className="flex flex-wrap gap-x-4 text-xs text-muted">
        <span className="font-medium text-ink">{name}</span>
        <code>{value}</code>
      </p>
    </li>
  );
}
