import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";

type ProjectProps = {
  title: string;
  meta: string;
  children: ReactNode;
  notes?: ReactNode;
  visual: ReactNode;
  heading?: "h1" | "h3";
};

// Title and notes on the left, text on the last five columns, the visual across
// the full width underneath. Columns are counted from the end, so the text lines
// up whether the project sits beside the rail or not.
export function Project({
  title,
  meta,
  children,
  notes,
  visual,
  heading = "h3",
}: ProjectProps) {
  return (
    <article className="grid gap-fluid-md">
      <div className="reveal page-grid grid-rows-[auto_1fr] gap-y-fluid-sm">
        <header className="col-span-full grid content-start gap-5 lg:-col-end-6 lg:pr-fluid-sm">
          <Heading as={heading} size="title">
            {title}
          </Heading>
          <Label as="p" tone="muted">
            {meta}
          </Label>
        </header>
        <div className="col-span-full grid max-w-[60ch] content-start gap-9 lg:-col-start-6 lg:row-span-2 lg:row-start-1">
          {children}
        </div>
        {notes && (
          <div className="col-span-full grid max-w-[52ch] gap-5 self-start lg:-col-end-6 lg:pr-fluid-sm">
            {notes}
          </div>
        )}
      </div>
      <div className="reveal relative z-35">{visual}</div>
    </article>
  );
}

type NoteProps = { label: string; children: ReactNode };

export function Note({ label, children }: NoteProps) {
  return (
    <p className="text-sm text-muted">
      <Label tone="ink" className="mr-[0.35em]">
        {label}
      </Label>
      {children}
    </p>
  );
}
