import { Children, isValidElement, type ReactNode } from "react";
import { Label } from "@/components/ui/label";

const ROW = "page-grid reveal items-start gap-y-2";
const LABEL = "trim-caps col-span-full lg:col-span-3";

export type DetailRow = {
  label: string;
  lead: string;
  // First line of the detail, darker: a company, a school.
  name?: string;
  // One line per piece of information.
  detail: string;
};

// Rows on the columns of the rail: label, main text, detail.
export function DetailList({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="grid gap-fluid-md lg:gap-fluid-sm">
      {rows.map(({ label, lead, name, detail }) => (
        <div key={lead} className={ROW}>
          {/* Lowered a little: beside the raised lead, small caps read as too high. */}
          <Label as="dt" tone="muted" className={`${LABEL} lg:mt-1.5`}>
            {label}
          </Label>
          {/* Raised a little: at this size, caps that line up exactly look lower. */}
          <dd className="display trim-caps col-span-full text-2xl text-balance lg:col-start-4 lg:col-end-9 lg:-mt-[0.09em]">
            {lead}
          </dd>
          <dd className="trim-caps col-span-full text-sm text-muted whitespace-pre-line lg:col-start-9 lg:-col-end-1">
            {/* On small screens, the name opens the first line of the detail. */}
            {name && (
              <>
                <span className="font-medium text-ink lg:block">{name}</span>
                <span className="lg:hidden" aria-hidden="true">
                  {" · "}
                </span>
              </>
            )}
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
      <p className="trim-caps col-span-full text-pretty lg:col-start-4 lg:col-end-11">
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
