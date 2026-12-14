import { CountUp } from "@/components/study/count-up";
import { Label } from "@/components/ui/label";

// A figure, what it counts, and the note that tells what became of it.
export type Count = {
  label: string;
  value: number;
  unit: string;
  detail: string;
};

// A few figures side by side, counted when seen: beside the text of a
// section, under a line whose accent is drawn in turn.
export function Counts({ counts }: { counts: Count[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-gutter">
      {counts.map(({ label, value, unit, detail }, index) => (
        <div key={label} className="drawn-rule grid content-start gap-3 pt-4">
          <Label as="dt" tone="muted">
            {label}
          </Label>
          <dd>
            <CountUp value={value} order={index} note={detail}>
              <span className="mt-2 block font-display text-xl">{unit}</span>
            </CountUp>
          </dd>
        </div>
      ))}
    </dl>
  );
}
