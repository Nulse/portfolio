"use client";

import type { Locale } from "next-intl";
import { useId, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { Contents, type NavEntry } from "./contents";
import { Sheet } from "./sheet";

type Language = { href: string; locale: Locale; code: string; name: string };

type MobileNavProps = {
  name: string;
  sections: NavEntry[];
  // The steps of the projects, home page only.
  steps?: NavEntry[];
  // Sections without a link: the bar names none while they are in view.
  unlinked?: string[];
  stepsLabel?: string;
  // Path of the home page, empty on the home page itself.
  base: string;
  back?: { href: string; label: string };
  language: Language;
  labels: { menu: string; close: string; contents: string };
};

// Navigation on small screens. A bar stays at the top: the name, the section
// in view, the other language, and the menu, ringed by the progress through
// the page. In the projects, the four steps float at the bottom, the current
// one spelled out. The menu opens over the whole screen.
export function MobileNav({
  name,
  sections,
  steps = [],
  unlinked = [],
  stepsLabel,
  base,
  back,
  language,
  labels,
}: MobileNavProps) {
  const sheetId = useId();
  const [open, setOpen] = useState(false);
  const [section, selectSection] = useScrollSpy([
    ...sections.map((entry) => entry.id),
    ...unlinked,
  ]);
  const [step, selectStep] = useScrollSpy(
    steps.map((entry) => entry.id),
    steps[0]?.id,
  );
  const current = sections.find((entry) => entry.id === section);
  const inProjects = section === "projects" && steps.length > 0;

  const go = (id: string) => {
    if (base) return;
    if (steps.some((entry) => entry.id === id)) {
      selectSection("projects");
      selectStep(id);
    } else {
      selectSection(id);
    }
  };
  const close = () => setOpen(false);

  return (
    <>
      <div className="mnav-bar glass">
        <a className="display text-lg" href={`${base}#top`}>
          {name}
        </a>
        <span className="mnav-where font-label text-label uppercase">
          {current?.label}
        </span>
        <a
          className="mnav-language font-label text-label uppercase"
          href={language.href}
          lang={language.locale}
          hrefLang={language.locale}
        >
          {language.code} <span className="sr-only">{language.name}</span>
        </a>
        <button
          className="mnav-menu-button"
          type="button"
          aria-label={labels.menu}
          aria-expanded={open}
          aria-controls={sheetId}
          onClick={() => setOpen(true)}
        >
          <svg className="mnav-progress" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="21" pathLength={1} />
            <circle cx="22" cy="22" r="21" pathLength={1} />
          </svg>
          <span className="mnav-burger" aria-hidden="true" />
        </button>
      </div>

      {steps.length > 0 && (
        <nav
          className="mnav-steps glass"
          aria-label={stepsLabel}
          data-shown={inProjects}
          inert={!inProjects}
        >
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
                  <span className="mnav-steps-label">
                    <span>{entry.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <Sheet id={sheetId} label={labels.menu} open={open} onClose={close}>
        <div className="mnav-full-head">
          <a className="display text-lg" href={`${base}#top`} onClick={close}>
            {name}
          </a>
          <button
            className="mnav-icon-button"
            type="button"
            aria-label={labels.close}
            onClick={close}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={labels.contents} className="mnav-full-nav">
          <Contents
            sections={sections}
            steps={steps}
            section={section}
            step={step}
            base={base}
            back={back}
            go={go}
            onGo={close}
          />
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
