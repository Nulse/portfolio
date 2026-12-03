"use client";

import { useEffect, useId, useState } from "react";
import { ArrowIcon, ChevronIcon } from "@/components/icons";
import { Contents, TOP } from "./contents";
import { Sheet } from "./sheet";
import type { NavEntry, VariantProps } from "./types";
import { useScrollState } from "./use-scroll-state";

// Variant B. Everything under the thumb: a pill at the bottom says where the
// reader is; in the projects, arrows go to the step before or after. The pill
// opens the contents from the bottom.
export function PillNav({ language, labels, position }: VariantProps) {
  const sheetId = useId();
  const [open, setOpen] = useState(false);
  const threshold = useViewportThreshold();
  const { past } = useScrollState(threshold);
  const { sections, steps, section, step, title, go } = position;
  const inProjects = section === "projects";
  const stepIndex = steps.findIndex((entry) => entry.id === step);
  const sectionIndex = sections.findIndex((entry) => entry.id === section);
  const previous = inProjects ? steps[stepIndex - 1] : undefined;
  const next = inProjects ? steps[stepIndex + 1] : undefined;
  const kicker = inProjects
    ? `${sections[0]?.label} · ${stepIndex + 1}/${steps.length}`
    : sectionIndex >= 0
      ? `${sectionIndex + 1}/${sections.length}`
      : labels.contents;

  return (
    <>
      <div className="mnav-pill" data-shown={past && !open}>
        <StepArrow
          entry={previous}
          label={labels.previous}
          direction="back"
          go={go}
        />
        <button
          className="mnav-pill-main glass"
          type="button"
          aria-expanded={open}
          aria-controls={sheetId}
          onClick={() => setOpen(true)}
        >
          <span className="mnav-pill-text">
            <span className="font-label text-label uppercase text-muted">
              {kicker}
            </span>
            <span className="display text-lg">{title}</span>
          </span>
          <span className="mnav-pill-chevron">
            <ChevronIcon size={16} />
          </span>
        </button>
        <StepArrow
          entry={next}
          label={labels.next}
          direction="forward"
          go={go}
        />
      </div>

      <Sheet
        id={sheetId}
        label={labels.contents}
        placement="bottom"
        open={open}
        onClose={() => setOpen(false)}
      >
        <span className="mnav-handle" aria-hidden="true" />
        <nav aria-label={labels.contents}>
          <Contents position={position} size="md" onGo={() => setOpen(false)} />
        </nav>
        <div className="mnav-sheet-foot">
          <a
            className="link"
            href={language.href}
            lang={language.locale}
            hrefLang={language.locale}
          >
            {language.name}
          </a>
          <a className="link" href={TOP} onClick={() => setOpen(false)}>
            {labels.top}
          </a>
        </div>
      </Sheet>
    </>
  );
}

type StepArrowProps = {
  entry: NavEntry | undefined;
  label: string;
  direction: "back" | "forward";
  go: (id: string) => void;
};

// The step before or after; an empty place keeps the pill centred.
function StepArrow({ entry, label, direction, go }: StepArrowProps) {
  if (!entry) return <span className="mnav-pill-arrow" data-empty />;
  return (
    <a
      className="mnav-pill-arrow glass"
      data-direction={direction}
      href={`#${entry.id}`}
      aria-label={`${label}, ${entry.label}`}
      onClick={() => go(entry.id)}
    >
      <ArrowIcon size={16} />
    </a>
  );
}

// The pill appears once the opening screen is behind.
function useViewportThreshold() {
  const [threshold, setThreshold] = useState(600);
  useEffect(() => setThreshold(window.innerHeight * 0.7), []);
  return threshold;
}
