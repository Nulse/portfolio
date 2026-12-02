import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

// Up to four columns under a line that starts in the accent: a label, then what it
// names.
export function Columns({ children }: { children: ReactNode }) {
  return <dl className="page-grid gap-y-8">{children}</dl>;
}

const column = cva("drawn-rule grid content-start gap-3 pt-4 lg:col-span-3", {
  variants: {
    // On small screens: alone on its row, or two by two.
    width: { full: "col-span-full", half: "col-span-6" },
  },
  defaultVariants: { width: "full" },
});

type ColumnProps = VariantProps<typeof column> & {
  label: string;
  children: ReactNode;
};

export function Column({ label, width, children }: ColumnProps) {
  return (
    <div className={column({ width })}>
      <Label as="dt" tone="muted">
        {label}
      </Label>
      <dd>{children}</dd>
    </div>
  );
}
