"use client";

import { useEffect, useState } from "react";

const VARIANTS = {
  pastille: "Pastille",
  discret: "Sans filet",
  bascule: "FR EN",
  nom: "Près du nom",
};
const STORAGE_KEY = "language-variant";

type Variant = keyof typeof VARIANTS;

function isVariant(value: string | null): value is Variant {
  return value !== null && value in VARIANTS;
}

// Development only: places of the language link on trial. The choice is kept from
// page to page. ⌘G hides the panel.
export function LanguagePanel() {
  const [variant, setVariant] = useState<Variant>("pastille");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("l");
    const stored = isVariant(fromUrl)
      ? fromUrl
      : sessionStorage.getItem(STORAGE_KEY);
    if (isVariant(stored)) setVariant(stored);

    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "g") return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.language = variant;
    sessionStorage.setItem(STORAGE_KEY, variant);
  }, [variant]);

  if (!open) return null;

  return (
    <aside className="fixed right-4 bottom-4 z-70 flex gap-2 rounded-lg border border-rule bg-cream p-2 text-sm shadow-lg">
      {Object.entries(VARIANTS).map(([key, label]) => (
        <button
          key={key}
          type="button"
          className="cursor-pointer rounded-md px-3 py-1 aria-pressed:bg-ink aria-pressed:text-cream"
          aria-pressed={variant === key}
          onClick={() => isVariant(key) && setVariant(key)}
        >
          {label}
        </button>
      ))}
    </aside>
  );
}
