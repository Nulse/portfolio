import { Column, Columns } from "@/components/study/columns";
import { CountUp } from "@/components/study/count-up";

export type Score = { label: string; value: number };

// Figures read at a glance, one per column.
export function Scores({ scores }: { scores: Score[] }) {
  return (
    <Columns>
      {scores.map(({ label, value }) => (
        <Column key={label} label={label} width="half">
          <span className="display text-5xl">
            <CountUp value={value} />
          </span>
          <span className="text-muted"> / 100</span>
        </Column>
      ))}
    </Columns>
  );
}
