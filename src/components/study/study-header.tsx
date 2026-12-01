import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { TextLink } from "@/components/ui/text-link";

export type Fact = { label: string; lines: string[] };

type StudyHeaderProps = {
  title: string;
  lede: string;
  links?: { label: string; items: { href: string; label: string }[] };
  // Four at most: one column each.
  facts?: Fact[];
  visual?: ReactNode;
};

// Opening of a study: title, summary and links, then who, when and with what.
// The links stand on the last of the four columns of facts.
export function StudyHeader({
  title,
  lede,
  links,
  facts,
  visual,
}: StudyHeaderProps) {
  return (
    <header className="grid gap-fluid-md">
      <Heading as="h1" size="section" className="max-w-[12ch]">
        {title}
      </Heading>
      <div className="page-grid gap-y-8">
        <Lede className="col-span-full lg:col-span-8">{lede}</Lede>
        {links && (
          <div className="col-span-full grid content-start gap-3 lg:col-start-10">
            <Label as="p" tone="muted">
              {links.label}
            </Label>
            <ul className="grid gap-3 font-medium">
              {links.items.map(({ href, label }) => (
                <li key={href}>
                  <TextLink href={href}>{label}</TextLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {facts && <Facts facts={facts} />}
      {visual}
    </header>
  );
}

function Facts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="page-grid gap-y-8">
      {facts.map(({ label, lines }) => (
        <div
          key={label}
          className="col-span-full grid content-start gap-3 border-t border-rule pt-4 lg:col-span-3"
        >
          <Label as="dt" tone="muted">
            {label}
          </Label>
          <dd>
            <ul className="grid gap-1 text-sm">
              {lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
