import { Column, Columns } from "@/components/study/columns";
import { CountUp } from "@/components/study/count-up";

export type Score = { label: string; value: number };

// Figures read at a glance, one per column.
export function Scores({ scores }: { scores: Score[] }) {
  return (
    <Columns>
      {scores.map(({ label, value }, index) => (
        <Column key={label} label={label} width="half">
          <CountUp value={value} order={index}>
            <span className="text-muted"> / 100</span>
          </CountUp>
        </Column>
      ))}
    </Columns>
  );
}
