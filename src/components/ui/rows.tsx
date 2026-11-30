import { Children, isValidElement, type ReactNode } from "react";
import { Label } from "@/components/ui/label";

const ROW = "page-grid reveal items-start gap-y-2";
const LABEL = "trim-caps col-span-full lg:col-span-3";

type DetailRowProps = { label: string; lead: string; detail: string };

// Rows on the columns of the rail: label, main text, detail.
export function DetailList({ rows }: { rows: DetailRowProps[] }) {
  return (
    <dl className="grid gap-fluid-sm">
      {rows.map(({ label, lead, detail }) => (
        <div key={label} className={ROW}>
          <Label as="dt" tone="muted" className={LABEL}>
            {label}
          </Label>
          {/* Raised a little: at this size, caps that line up exactly look lower. */}
          <dd className="display trim-caps col-span-full text-2xl text-balance lg:col-start-4 lg:col-end-9 lg:-mt-[0.09em]">
            {lead}
          </dd>
          <dd className="trim-caps col-span-full text-sm text-muted lg:col-start-9 lg:-col-end-1">
            {detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type TextRowProps = { label?: string; children: ReactNode };

// Label and text. Without a label, the text stays on its column.
export function TextRow({ label, children }: TextRowProps) {
  return (
    <div className={ROW}>
      {label && (
        <Label tone="muted" className={LABEL}>
          {label}
        </Label>
      )}
      <p className="trim-caps col-span-full lg:col-start-4 lg:col-end-11">
        {children}
      </p>
    </div>
  );
}

export function TextList({ children }: { children: ReactNode }) {
  return (
    <ul className="grid gap-fluid-sm">
      {Children.map(children, (child) =>
        isValidElement(child) ? <li key={child.key}>{child}</li> : null,
      )}
    </ul>
  );
}
