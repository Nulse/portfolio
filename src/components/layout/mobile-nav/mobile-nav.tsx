"use client";

import type { Locale } from "next-intl";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { linkedSection } from "@/lib/sections";
import { Contents, type NavEntry } from "./contents";
import { Sheet } from "./sheet";

type Language = { href: string; locale: Locale; code: string; name: string };

type MobileNavProps = {
  name: string;
  sections: NavEntry[];
  // The steps of the projects, home page only.
  steps?: NavEntry[];
  // Sections without a link, named in the bar while they are in view.
  unlinked?: NavEntry[];
  stepsLabel?: string;
  // Path of the home page, empty on the home page itself.
  base: string;
  back?: { href: string; label: string };
  language: Language;
  labels: { menu: string; close: string; contents: string };
  // At the foot of the menu: how to reach me.
  links: ReactNode;
};

// Navigation on small screens. A bar stays at the top: the name, the section
// in view, the other language, and the menu, ringed by the progress through
// the page. In the projects, the four steps float at the bottom, the current
// one spelled out. The menu opens over the whole screen; its head is the bar,
// in the same place, the menu turned into a cross.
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
  links,
}: MobileNavProps) {
  const sheetId = useId();
  const [open, setOpen] = useState(false);
  // Once closed, the cross turns back into the menu.
  const [opened, setOpened] = useState(false);
  const [section, selectSection] = useScrollSpy([
    ...sections.map((entry) => entry.id),
    ...unlinked.map((entry) => entry.id),
  ]);
  const [step, selectStep] = useScrollSpy(
    steps.map((entry) => entry.id),
    steps[0]?.id,
  );
  const where =
    [...sections, ...unlinked].find((entry) => entry.id === section)?.label ??
    "";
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
  const show = () => {
    setOpen(true);
    setOpened(true);
  };
  const close = () => setOpen(false);

  return (
    <>
      <div className="mnav-bar glass">
        <a className="display text-lg" href={`${base}#top`}>
          {name}
        </a>
        <SectionName label={where} />
        <LanguageLink language={language} />
        <button
          className="mnav-menu-button"
          type="button"
          aria-label={labels.menu}
          aria-expanded={open}
          aria-controls={sheetId}
          data-state={open ? "open" : opened ? "closed" : undefined}
          onClick={show}
        >
          <MenuMark />
        </button>
      </div>

      {steps.length > 0 && (
        <nav
          className="mnav-steps"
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
          <LanguageLink language={language} />
          <button
            className="mnav-menu-button"
            type="button"
            aria-label={labels.close}
            onClick={close}
          >
            <MenuMark />
          </button>
        </div>
        <nav aria-label={labels.contents} className="mnav-full-nav">
          <Contents
            sections={sections}
            steps={steps}
            section={linkedSection(section)}
            step={step}
            base={base}
            back={back}
            go={go}
            onGo={close}
          />
        </nav>
        <div className="mnav-full-foot">{links}</div>
      </Sheet>
    </>
  );
}

function LanguageLink({ language }: { language: Language }) {
  return (
    <a
      className="mnav-language font-label text-label uppercase"
      href={language.href}
      lang={language.locale}
      hrefLang={language.locale}
    >
      {language.code} <span className="sr-only">{language.name}</span>
    </a>
  );
}

// An ink disc ringed by the progress through the page, with the two lines of
// the menu. In the open menu, the lines cross.
function MenuMark() {
  return (
    <>
      <svg className="mnav-progress" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="21" pathLength={1} />
        <circle cx="22" cy="22" r="21" pathLength={1} />
      </svg>
      <span className="mnav-burger" aria-hidden="true" />
    </>
  );
}

type Names = {
  current: string;
  previous: string;
  // Where the page went: the new name comes from there.
  direction: "down" | "up";
  // Restarts the animations at each change.
  key: number;
};

// The name of the section in view. A new name slides in from the side the page
// scrolls towards, and pushes the previous one out the other side.
function SectionName({ label }: { label: string }) {
  const [names, setNames] = useState<Names>({
    current: label,
    previous: "",
    direction: "down",
    key: 0,
  });
  const lastY = useRef(0);

  useEffect(() => {
    const y = window.scrollY;
    setNames((names) =>
      names.current === label
        ? names
        : {
            current: label,
            previous: names.current,
            direction: y >= lastY.current ? "down" : "up",
            key: names.key + 1,
          },
    );
    lastY.current = y;
  }, [label]);

  return (
    <span
      className="mnav-where font-label text-label uppercase"
      data-direction={names.direction}
      data-empty={names.current === "" || undefined}
    >
      {names.previous && (
        <span key={`out-${names.key}`} data-leaving aria-hidden="true">
          {names.previous}
        </span>
      )}
      <span key={`in-${names.key}`}>{names.current}</span>
    </span>
  );
}
