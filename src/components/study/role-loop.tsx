import { ArrowIcon } from "@/components/icons";
import { Label } from "@/components/ui/label";

export type Role = { label: string; lead: string; detail: string };

// Middle of the line of a verb: where the arrows meet it.
const VERB_MIDDLE = "calc(var(--text-2xl) * var(--text-2xl--line-height) / 2)";

// Who does what, as the loop it is: each verb leads to the next, and a line
// over them brings the last back to the first. The line is drawn on large
// screens only; below, arrows lead down.
export function RoleLoop({ roles }: { roles: Role[] }) {
  const last = roles.length - 1;
  return (
    <div className="relative lg:pt-12">
      <div aria-hidden="true" className="hidden lg:block">
        <span className="absolute top-0 right-8 left-2 h-8 rounded-tl-2xl border-t border-l border-muted/40" />
        <span
          className="absolute top-0 right-0 w-8 rounded-r-2xl border-y border-r border-muted/40"
          style={{ height: `calc(3rem + ${VERB_MIDDLE} + 0.5px)` }}
        />
        <span className="absolute top-[1.875rem] left-[calc(0.5rem-7.5px)] rotate-90 text-muted">
          <ArrowIcon />
        </span>
      </div>
      <ol className="page-grid gap-y-6 lg:gap-y-3">
        {roles.map(({ label, lead, detail }, index) => (
          <li
            key={lead}
            className="relative col-span-full grid content-start gap-3 lg:col-span-3 lg:row-span-3 lg:grid-rows-subgrid"
          >
            <p className="display flex items-center gap-3 text-2xl">
              <span className="text-balance">{lead}</span>
              {index === last && (
                <span
                  aria-hidden="true"
                  className="mr-8 hidden h-px grow bg-muted/40 lg:block"
                />
              )}
            </p>
            <Label as="p" tone="muted">
              {label}
            </Label>
            <p className="max-w-[40ch] text-sm text-pretty text-muted">
              {detail}
            </p>
            {index < last && (
              <span aria-hidden="true" className="text-accent">
                <span
                  className="absolute -right-[calc(var(--spacing-gutter)/2+0.5rem)] hidden -translate-y-1/2 lg:block"
                  style={{ top: VERB_MIDDLE }}
                >
                  <ArrowIcon />
                </span>
                <span className="mt-1 block w-fit rotate-90 lg:hidden">
                  <ArrowIcon />
                </span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
