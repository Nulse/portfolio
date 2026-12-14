import type { CSSProperties } from "react";

export type CareerItem = {
  label: string;
  lead: string;
  name: string;
  detail: string;
};

const years = (label: string) => {
  const found = label.match(/\d{4}/g) ?? [];
  return { isSpan: found.length > 1, end: Number(found.at(-1)) };
};

// Where the dots sit: beside the years on small screens, beside the lead on
// large ones. The rail starts at the fourth column, where the leads start.
const PLACE =
  "[--dot:0.6rem] lg:[--dot:calc(var(--text-2xl)*var(--text-2xl--line-height)/2)] [--rail:0px] lg:[--rail:calc(25%+var(--spacing-gutter)/4)]";

// The career as a line through its steps: a dot per job, a ring per diploma,
// the current job in the accent. The years sit on the left on large screens,
// above each step below.
export function CareerTimeline({ items }: { items: CareerItem[] }) {
  const last = items.length - 1;
  const latest = Math.max(...items.map(({ label }) => years(label).end));

  return (
    <ol className="grid">
      {items.map(({ label, lead, name, detail }, index) => {
        const { isSpan, end } = years(label);
        const line: CSSProperties = {
          top: index === 0 ? "var(--dot)" : 0,
          bottom: index === last ? "calc(100% - var(--dot))" : 0,
        };
        const dot =
          end === latest
            ? "bg-accent"
            : isSpan
              ? "bg-ink"
              : "border border-ink bg-page";
        return (
          <li
            key={lead}
            className={`relative grid gap-y-2 pb-fluid-md last:pb-0 lg:grid-cols-12 lg:gap-x-gutter ${PLACE}`}
          >
            <span
              aria-hidden="true"
              className="absolute left-(--rail) w-px bg-muted/40"
              style={line}
            />
            <span
              aria-hidden="true"
              className={`absolute top-(--dot) left-(--rail) size-2.5 -translate-1/2 rounded-full ${dot}`}
            />
            <p className="pl-7 font-label text-label text-muted uppercase tabular-nums lg:col-span-3 lg:pt-1.5 lg:pl-0 lg:font-display lg:text-xl lg:normal-case lg:tracking-normal">
              {label}
            </p>
            <div className="grid gap-2 pl-7 lg:col-start-4 lg:col-end-10 lg:pl-8">
              <p className="display text-2xl text-balance">{lead}</p>
              <p className="text-sm whitespace-pre-line text-muted">
                <span className="font-medium text-ink">{name}</span>
                {" · "}
                {detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
