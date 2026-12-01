import { Column, Columns } from "@/components/study/columns";

export type Score = { label: string; value: string };

// Figures read at a glance, one per column.
export function Scores({ scores }: { scores: Score[] }) {
  return (
    <Columns>
      {scores.map(({ label, value }) => (
        <Column key={label} label={label} width="half">
          <span className="display text-5xl">{value}</span>
        </Column>
      ))}
    </Columns>
  );
}
