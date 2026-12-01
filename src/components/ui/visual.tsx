import { Label } from "@/components/ui/label";

type VisualProps = {
  label: string;
  // Placement only.
  className?: string;
};

// Place of a screenshot still to come.
export function Visual({ label, className = "" }: VisualProps) {
  return (
    <div
      className={`grid aspect-video place-items-center bg-surface text-muted ${className}`}
      role="img"
      aria-label={label}
    >
      <Label>{label}</Label>
    </div>
  );
}
