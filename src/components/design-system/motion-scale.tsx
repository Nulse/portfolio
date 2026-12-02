import type { CSSProperties } from "react";
import { MotionLoop } from "@/components/design-system/motion-loop";
import { Label } from "@/components/ui/label";
import type { Token } from "@/lib/tokens";

type MotionScaleProps = {
  curves: Token[];
  durations: Token[];
  labels: { curves: string; durations: string };
};

// Each curve moves a dot across its track and back; each duration draws its
// ring once, then holds. On a shared tick, while on screen.
export function MotionScale({ curves, durations, labels }: MotionScaleProps) {
  return (
    <MotionLoop>
      <div className="page-grid gap-y-fluid-lg">
        <Group label={labels.curves} className="lg:col-span-6">
          {curves.map(({ name, value }) => (
            <Row key={name} name={`ease-${name}`} value={value}>
              <div
                className="motion-curve"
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
          <li className="grid grid-cols-2 gap-x-gutter gap-y-8 border-t border-rule pt-4 sm:grid-cols-4">
            {durations.map(({ name, value }) => (
              <div key={name} className="grid justify-items-start gap-3">
                <svg
                  viewBox="0 0 40 40"
                  className="motion-ring size-12"
                  aria-hidden="true"
                  style={
                    {
                      "--demo-duration": `var(--duration-${name})`,
                    } as CSSProperties
                  }
                >
                  <circle cx="20" cy="20" r="18" className="track" />
                  <circle
                    cx="20"
                    cy="20"
                    r="18"
                    pathLength={1}
                    className="progress"
                  />
                </svg>
                <p className="grid text-xs text-muted">
                  <span className="font-medium text-ink">{`duration-${name}`}</span>
                  <code>{value}</code>
                </p>
              </div>
            ))}
          </li>
        </Group>
      </div>
    </MotionLoop>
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
