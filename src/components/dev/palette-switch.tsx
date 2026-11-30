"use client";

import { useEffect, useState } from "react";

const PALETTES = {
  actuelle: "Actuelle",
  figma: "Figma",
  "figma-contraste": "Figma, corail 3:1",
};
const STORAGE_KEY = "palette";

type Palette = keyof typeof PALETTES;

function isPalette(value: string | null): value is Palette {
  return value !== null && value in PALETTES;
}

// Development only: switches between the colours on trial, in place. The choice
// is kept from page to page. ⌘G hides the panel.
export function PaletteSwitch() {
  const [palette, setPalette] = useState<Palette>("actuelle");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("p");
    const stored = isPalette(fromUrl)
      ? fromUrl
      : sessionStorage.getItem(STORAGE_KEY);
    if (isPalette(stored)) setPalette(stored);

    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "g") return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    sessionStorage.setItem(STORAGE_KEY, palette);
  }, [palette]);

  if (!open) return null;

  return (
    <aside className="fixed right-4 bottom-4 z-70 flex gap-2 rounded-lg border border-rule bg-cream p-2 text-sm shadow-lg">
      {Object.entries(PALETTES).map(([key, label]) => (
        <button
          key={key}
          type="button"
          className="cursor-pointer rounded-md px-3 py-1 aria-pressed:bg-ink aria-pressed:text-cream"
          aria-pressed={palette === key}
          onClick={() => isPalette(key) && setPalette(key)}
        >
          {label}
        </button>
      ))}
    </aside>
  );
}
