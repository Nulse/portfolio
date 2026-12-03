"use client";

import { useId, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { Contents, TOP } from "./contents";
import { Sheet } from "./sheet";
import type { VariantProps } from "./types";
import { useScrollState } from "./use-scroll-state";

// Variant A. A bar comes back as soon as the reader scrolls up; in the
// projects, the four steps stay pinned under it, the current one spelled out.
// The menu opens over the whole screen.
export function BarNav({
  name,
  stepsLabel,
  language,
  labels,
  position,
}: VariantProps) {
  const sheetId = useId();
  const [open, setOpen] = useState(false);
  const { past, up } = useScrollState(140);
  const { steps, section, step, go } = position;
  const inProjects = section === "projects";
  const current = position.sections.find((entry) => entry.id === section);

  return (
    <>
      <div
        className="mnav-bar"
        data-main={past && (up || open) ? "shown" : "hidden"}
        data-strip={past && inProjects ? "shown" : "hidden"}
      >
        <div className="mnav-bar-main glass">
          <a className="display text-lg" href={TOP}>
            {name}
          </a>
          <span className="mnav-bar-where font-label text-label uppercase">
            {current?.label}
          </span>
          <button
            className="mnav-menu-button font-label text-label uppercase"
            type="button"
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => setOpen(true)}
          >
            {labels.menu}
            <span className="mnav-burger" aria-hidden="true" />
          </button>
        </div>

        <nav className="mnav-strip glass" aria-label={stepsLabel}>
          <ol>
            {steps.map((entry, index) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  aria-current={step === entry.id ? "step" : undefined}
                  onClick={() => go(entry.id)}
                >
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mnav-strip-label">
                    <span>{entry.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <Sheet
        id={sheetId}
        label={labels.menu}
        placement="full"
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="mnav-full-head">
          <a
            className="display text-lg"
            href={TOP}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
          <button
            className="mnav-icon-button"
            type="button"
            aria-label={labels.close}
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={labels.contents} className="mnav-full-nav">
          <Contents position={position} size="lg" onGo={() => setOpen(false)} />
        </nav>
        <div className="mnav-full-foot">
          <a
            className="link"
            href={language.href}
            lang={language.locale}
            hrefLang={language.locale}
          >
            {language.name}
          </a>
        </div>
      </Sheet>
    </>
  );
}
