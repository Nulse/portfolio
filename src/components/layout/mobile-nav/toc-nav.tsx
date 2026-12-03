"use client";

import { useId, useState } from "react";
import { ChevronIcon } from "@/components/icons";
import { Contents, TOP } from "./contents";
import { Sheet } from "./sheet";
import type { VariantProps } from "./types";
import { useScrollState } from "./use-scroll-state";

// Variant C. A thin bar stays at the top like the running head of a book: the
// section, the step under it, a line for the progress through the page. It
// unrolls into the contents.
export function TocNav({ language, labels, position }: VariantProps) {
  const sheetId = useId();
  const [open, setOpen] = useState(false);
  const { past } = useScrollState(140);
  const { sections, section, title } = position;
  // In the projects, the title is the step and the section goes above it.
  const kicker = section === "projects" ? sections[0]?.label : labels.contents;

  return (
    <>
      <div className="mnav-toc glass" data-shown={past}>
        <button
          className="mnav-toc-button"
          type="button"
          aria-expanded={open}
          aria-controls={sheetId}
          onClick={() => setOpen(true)}
        >
          <span className="mnav-toc-text">
            <span className="font-label text-label uppercase text-muted">
              {kicker}
            </span>
            <span className="display text-lg">{title}</span>
          </span>
          <span className="mnav-toc-chevron">
            <ChevronIcon size={16} />
          </span>
        </button>
        <a
          className="mnav-toc-language font-label text-label uppercase"
          href={language.href}
          lang={language.locale}
          hrefLang={language.locale}
        >
          {language.code} <span className="sr-only">{language.name}</span>
        </a>
        <span className="mnav-progress" aria-hidden="true" />
      </div>

      <Sheet
        id={sheetId}
        label={labels.contents}
        placement="top"
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="mnav-toc-head">
          <span className="font-label text-label uppercase text-muted">
            {labels.contents}
          </span>
          <button
            className="mnav-icon-button"
            type="button"
            aria-label={labels.close}
            onClick={() => setOpen(false)}
          >
            <span className="mnav-toc-chevron" data-open>
              <ChevronIcon size={16} />
            </span>
          </button>
        </div>
        <nav aria-label={labels.contents}>
          <Contents position={position} size="md" onGo={() => setOpen(false)} />
        </nav>
        <div className="mnav-sheet-foot">
          <a className="link" href={TOP} onClick={() => setOpen(false)}>
            {labels.top}
          </a>
        </div>
      </Sheet>
    </>
  );
}
