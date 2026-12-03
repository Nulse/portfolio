"use client";

import { useEffect, useState } from "react";

// TEMPORARY: picks one of the mobile navigation variants to compare them.
// Shown in development, or with ?navlab in the address. Removed once one is
// chosen.

const VARIANTS = [
  { id: "current", short: "0", name: "Actuel" },
  { id: "a", short: "A", name: "Barre" },
  { id: "b", short: "B", name: "Pouce" },
  { id: "c", short: "C", name: "Sommaire" },
] as const;

type Variant = (typeof VARIANTS)[number]["id"];

const STORAGE_KEY = "nav-lab";

export function NavLab() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("a");

  useEffect(() => {
    const on =
      process.env.NODE_ENV === "development" ||
      new URLSearchParams(window.location.search).has("navlab");
    setEnabled(on);
    if (on) setVariant(read() ?? "a");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.dataset.mnav = variant;
    write(variant);
  }, [enabled, variant]);

  if (!enabled) return null;

  const active = VARIANTS.find((entry) => entry.id === variant);

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring a border and a legend to style away.
    <div className="nav-lab glass" role="group" aria-label="Variantes de nav">
      <span className="nav-lab-name font-label uppercase">{active?.name}</span>
      {VARIANTS.map((entry) => (
        <button
          key={entry.id}
          type="button"
          aria-pressed={variant === entry.id}
          title={entry.name}
          onClick={() => setVariant(entry.id)}
        >
          {entry.short}
        </button>
      ))}
    </div>
  );
}

function read(): Variant | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return VARIANTS.find((entry) => entry.id === stored)?.id ?? null;
  } catch {
    return null;
  }
}

function write(variant: Variant) {
  try {
    localStorage.setItem(STORAGE_KEY, variant);
  } catch {
    // Nothing to keep.
  }
}
