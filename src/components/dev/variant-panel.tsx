"use client";

import { useEffect, useState } from "react";

// Development-only switcher between visual directions. The choice lives in
// the URL (?v=a|b|c&p=cutout|photo) so a variant can be shared as a link.
// Never rendered in production builds.

const DIRECTIONS = [
  { id: "a", label: "A · Papier", portrait: "cutout" },
  { id: "b", label: "B · Nuit", portrait: "photo" },
  { id: "c", label: "C · Échelle", portrait: "photo" },
] as const;

const PORTRAITS = [
  { id: "cutout", label: "Détouré" },
  { id: "photo", label: "Photo" },
] as const;

type Settings = { variant: string; portrait: string };

function applySettings(settings: Settings) {
  const root = document.documentElement;
  root.dataset.variant = settings.variant;
  root.dataset.portrait = settings.portrait;
  const url = new URL(window.location.href);
  url.searchParams.set("v", settings.variant);
  url.searchParams.set("p", settings.portrait);
  window.history.replaceState(null, "", url);
}

export function VariantPanel() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const { variant = "a", portrait = "cutout" } =
      document.documentElement.dataset;
    setSettings({ variant, portrait });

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

  const update = (next: Settings) => {
    applySettings(next);
    setSettings(next);
  };

  return (
    <aside className="variant-panel" aria-label="Variantes (développement)">
      <fieldset>
        <legend>Direction</legend>
        {DIRECTIONS.map((direction) => (
          <button
            key={direction.id}
            type="button"
            aria-pressed={settings.variant === direction.id}
            onClick={() =>
              update({ variant: direction.id, portrait: direction.portrait })
            }
          >
            {direction.label}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Portrait</legend>
        {PORTRAITS.map((portrait) => (
          <button
            key={portrait.id}
            type="button"
            aria-pressed={settings.portrait === portrait.id}
            onClick={() => update({ ...settings, portrait: portrait.id })}
          >
            {portrait.label}
          </button>
        ))}
      </fieldset>
      <p>⌘G / Ctrl+G : masquer</p>
    </aside>
  );
}
