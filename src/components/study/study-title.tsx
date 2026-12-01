import { Heading } from "@/components/ui/heading";

type StudyTitleProps = {
  as: "h1" | "span";
  title: string;
  // What it is, then when.
  summary?: string;
  date?: string;
  className?: string;
};

// Title of a study, and what it names on its last line. Spans: it is also the
// content of a link.
export function StudyTitle({
  as,
  title,
  summary,
  date,
  className = "",
}: StudyTitleProps) {
  return (
    <span
      className={`flex flex-wrap items-baseline-last gap-x-fluid-sm gap-y-4 ${className}`}
    >
      <Heading as={as} size="section" className="max-w-[12ch]">
        {title}
      </Heading>
      {summary && (
        <span>
          <span className="block font-medium">{summary}</span>
          {date && <span className="block text-muted">{date}</span>}
        </span>
      )}
    </span>
  );
}
