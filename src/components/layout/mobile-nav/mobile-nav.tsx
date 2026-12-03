"use client";

import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { BarNav } from "./bar-nav";
import { NavLab } from "./nav-lab";
import { PillNav } from "./pill-nav";
import { TocNav } from "./toc-nav";
import type { NavEntry, NavLabels, NavLanguage, NavPosition } from "./types";

type MobileNavProps = {
  name: string;
  sections: NavEntry[];
  steps: NavEntry[];
  // Sections without a link, named when the reader is in them.
  unlinked: NavEntry[];
  stepsLabel: string;
  language: NavLanguage;
  labels: NavLabels;
};

// Navigation of the home page on small screens. TEMPORARY: three variants,
// one shown at a time by <NavLab>.
export function MobileNav({
  name,
  sections,
  steps,
  unlinked,
  stepsLabel,
  language,
  labels,
}: MobileNavProps) {
  const [section, selectSection] = useScrollSpy([
    ...sections.map((entry) => entry.id),
    ...unlinked.map((entry) => entry.id),
  ]);
  const [step, selectStep] = useScrollSpy(
    steps.map((entry) => entry.id),
    steps[0]?.id,
  );

  const go = (id: string) => {
    if (steps.some((entry) => entry.id === id)) {
      selectSection("projects");
      selectStep(id);
    } else {
      selectSection(id);
    }
  };

  const named = [...sections, ...unlinked];
  const title =
    section === "projects"
      ? (steps.find((entry) => entry.id === step)?.label ?? "")
      : (named.find((entry) => entry.id === section)?.label ?? "");

  const position: NavPosition = { sections, steps, section, step, title, go };
  const props = { name, stepsLabel, language, labels, position };

  return (
    <>
      <div className="mnav-variant" data-variant="a">
        <BarNav {...props} />
      </div>
      <div className="mnav-variant" data-variant="b">
        <PillNav {...props} />
      </div>
      <div className="mnav-variant" data-variant="c">
        <TocNav {...props} />
      </div>
      <NavLab />
    </>
  );
}
