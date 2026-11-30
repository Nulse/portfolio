"use client";

import { useEffect, useState } from "react";

// Development only: choices on trial, written to html[data-*], kept from page to
// page and readable from the URL (?motif=relief). ⌘G hides the panel.
const AXES = {
  motif: {
    label: "Motif",
    options: {
      relief: "Relief",
      gravure: "Gravure",
      points: "Points",
      courants: "Courants",
    },
  },
  souris: {
    label: "Souris",
    options: {
      poussee: "Poussée (actuelle)",
      releve: "Relevé",
      derive: "Dérive",
      lumiere: "Lumière",
      aucun: "Aucune",
    },
  },
  accroche: {
    label: "Accroche",
    options: { avec: "De l’intérieur", sans: "Sans" },
  },
  favicon: {
    label: "Favicon",
    options: { initiale: "A crème", sceau: "A marine", trait: "Trait" },
  },
} as const;

type Axis = keyof typeof AXES;
type Choices = Record<Axis, string>;

const AXIS_NAMES = Object.keys(AXES) as Axis[];

function readChoices(): Choices {
  const query = new URLSearchParams(window.location.search);
  return Object.fromEntries(
    AXIS_NAMES.map((axis) => {
      const options = Object.keys(AXES[axis].options);
      const wanted = query.get(axis) ?? sessionStorage.getItem(axis) ?? "";
      return [axis, options.includes(wanted) ? wanted : options[0]];
    }),
  ) as Choices;
}

function showFavicon(name: string) {
  for (const link of document.querySelectorAll('link[rel="icon"]')) {
    link.remove();
  }
  const link = document.createElement("link");
  link.rel = "icon";
  link.href = `/favicons/${name}.png`;
  document.head.append(link);
}

export function TrialPanel() {
  const [choices, setChoices] = useState<Choices | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setChoices(readChoices());
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "g") return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!choices) return;
    for (const axis of AXIS_NAMES) {
      document.documentElement.dataset[axis] = choices[axis];
      sessionStorage.setItem(axis, choices[axis]);
    }
    showFavicon(choices.favicon);
  }, [choices]);

  if (!choices || !open) return null;

  return (
    <aside className="fixed right-4 bottom-4 z-70 grid gap-2 rounded-lg border border-rule bg-cream p-3 text-sm shadow-lg">
      {AXIS_NAMES.map((axis) => (
        <div key={axis} className="flex items-center gap-1">
          <span className="w-18 text-muted">{AXES[axis].label}</span>
          {Object.entries(AXES[axis].options).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-0.5 aria-pressed:bg-ink aria-pressed:text-cream"
              aria-pressed={choices[axis] === key}
              onClick={() => setChoices({ ...choices, [axis]: key })}
            >
              {axis === "favicon" && (
                // biome-ignore lint/performance/noImgElement: development only
                <img
                  src={`/favicons/${key}.png`}
                  alt=""
                  width={16}
                  height={16}
                />
              )}
              {label}
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
