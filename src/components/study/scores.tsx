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
          <CountUp value={value} order={index} note={note}>
            <span className="text-muted"> / 100</span>
          </CountUp>
        </Column>
      ))}
    </Columns>
  );
}
