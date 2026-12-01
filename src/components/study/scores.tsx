import { Column, Columns } from "@/components/study/columns";
import { CountUp } from "@/components/study/count-up";

// The note says what holds a score back.
export type Score = { label: string; value: number; note?: string };

// Figures read at a glance, one per column.
export function Scores({ scores }: { scores: Score[] }) {
  return (
    <Columns>
      {scores.map(({ label, value, note }, index) => (
        <Column key={label} label={label} width="half">
          <CountUp value={value} order={index}>
            <span className="text-muted"> / 100</span>
          </CountUp>
          {note && (
            <span className="mt-3 block text-sm text-pretty text-muted">
              {note}
            </span>
          )}
        </Column>
      ))}
    </Columns>
  );
}
