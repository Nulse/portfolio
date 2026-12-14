import { Label } from "@/components/ui/label";

export type Miss = { label: string; body: string };

// Tint of each witness, in the order they first appear: the first, me, in the
// accent; a false alarm last, only outlined.
const TINTS = [
  "bg-accent",
  "bg-ink",
  "bg-ink/70",
  "bg-muted/60",
  "bg-muted/35",
  "border border-muted",
];

// What was missed, grouped by who saw it, under a bar with one mark per miss in
// the tint of its witness: the share of each is seen before it is read.
export function Witnesses({ misses }: { misses: Miss[] }) {
  const groups: { label: string; items: string[] }[] = [];
  for (const { label, body } of misses) {
    const group = groups.find((existing) => existing.label === label);
    if (group) group.items.push(body);
    else groups.push({ label, items: [body] });
  }
  const tint = (label: string) =>
    TINTS[groups.findIndex((group) => group.label === label)] ?? TINTS[0];

  return (
    <div className="grid gap-fluid-md">
      <div aria-hidden="true" className="flex h-3 gap-1">
        {misses.map(({ label, body }) => (
          <span key={body} className={`grow rounded-full ${tint(label)}`} />
        ))}
      </div>
      <ul className="page-grid gap-y-fluid-sm">
        {groups.map(({ label, items }) => (
          <li
            key={label}
            className="drawn-rule col-span-full grid content-start gap-3 pt-4 lg:col-span-4"
          >
            <Label as="p" tone="muted" className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-full ${tint(label)}`}
              />
              {label}
            </Label>
            <ul className="grid gap-3">
              {items.map((item) => (
                <li key={item} className="text-pretty">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
