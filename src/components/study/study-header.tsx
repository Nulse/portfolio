import type { ReactNode } from "react";
import { Column, Columns } from "@/components/study/columns";
import { StudyTitle } from "@/components/study/study-title";
import { Lede } from "@/components/ui/lede";
import { TextLink } from "@/components/ui/text-link";
import type { ExternalLink } from "@/lib/site";

// A line can open on a name: a company, a person.
export type Fact = {
  label: string;
  lines: (string | { name: string; text: string })[];
};

type StudyLinks = {
  label: string;
  items: { href: string | ExternalLink; label: string }[];
};

type StudyHeaderProps = {
  title: string;
  lede: ReactNode;
  // What it is, then when.
  summary?: string;
  date?: string;
  // Four columns at most, links included.
  facts?: Fact[];
  links?: StudyLinks;
  visual?: ReactNode;
};

// Opening of a study: title and what it names, summary, who did it with what.
export function StudyHeader({
  title,
  lede,
  summary,
  date,
  facts = [],
  links,
  visual,
}: StudyHeaderProps) {
  return (
    <header className="grid gap-fluid-md">
      <StudyTitle as="h1" title={title} summary={summary} date={date} />
      <Lede className="whitespace-pre-line">{lede}</Lede>
      {(facts.length > 0 || links) && (
        <Columns>
          {facts.map(({ label, lines }) => (
            <Column key={label} label={label}>
              <ul className="grid gap-1 text-sm">
                {lines.map((line) =>
                  typeof line === "string" ? (
                    <li key={line}>{line}</li>
                  ) : (
                    <li key={line.name} className="text-muted">
                      <span className="font-semibold text-ink">
                        {line.name}
                      </span>{" "}
                      {line.text}
                    </li>
                  ),
                )}
              </ul>
            </Column>
          ))}
          {links && (
            <Column label={links.label}>
              <ul className="grid gap-3 text-sm">
                {links.items.map(({ href, label }) => (
                  <li key={label}>
                    <TextLink href={href}>{label}</TextLink>
                  </li>
                ))}
              </ul>
            </Column>
          )}
        </Columns>
      )}
      {visual}
    </header>
  );
}
