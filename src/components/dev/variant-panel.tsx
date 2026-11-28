"use client";

import { useEffect, useState } from "react";
import { AXES, type Axis, defaultValue, VARIANT_AXES } from "./variants";

// Development-only switcher between visual variants. Each choice lives in
// the URL so a combination can be shared as a link. Never rendered in
// production builds.

type Settings = Record<Axis, string>;

function readSettings(): Settings {
  const dataset = document.documentElement.dataset;
  return Object.fromEntries(
    AXES.map((axis) => [axis, dataset[axis] ?? defaultValue(axis)]),
  ) as Settings;
}

function applySettings(settings: Settings) {
  const root = document.documentElement;
  const url = new URL(window.location.href);
  for (const axis of AXES) {
    root.dataset[axis] = settings[axis];
    url.searchParams.set(VARIANT_AXES[axis].param, settings[axis]);
  }
  window.history.replaceState(null, "", url);
}

export function VariantPanel() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setSettings(readSettings());

    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "g") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!settings || !open) return null;

  const update = (axis: Axis, value: string) => {
    const next = { ...settings, [axis]: value };
    applySettings(next);
    setSettings(next);
  };

  return (
    <aside className="variant-panel" aria-label="Variantes (développement)">
      {AXES.map((axis) => (
        <fieldset key={axis}>
          <legend>{VARIANT_AXES[axis].label}</legend>
          {Object.entries(VARIANT_AXES[axis].options).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={settings[axis] === value}
              onClick={() => update(axis, value)}
            >
              {label}
            </button>
          ))}
        </fieldset>
      ))}
      <p>⌘G / Ctrl+G : masquer</p>
    </aside>
  );
}
