"use client";

import { useEffect, useState } from "react";
import { MOTIFS, type Motif } from "@/components/graphics/motif-field";

// Development-only switcher between visual directions. The choice lives in
// the URL (?v=a|b|c&m=topo|flow|rings) so a variant can be shared as a link.
// Never rendered in production builds.

const DIRECTIONS = [
  { id: "a", label: "A · Papier" },
  { id: "b", label: "B · Nuit" },
  { id: "c", label: "C · Échelle" },
] as const;

const MOTIF_LABELS: Record<Motif, string> = {
  topo: "Topographie",
  flow: "Flux",
  rings: "Anneaux",
};

type Settings = { variant: string; motif: string };

function applySettings(settings: Settings) {
  const root = document.documentElement;
  root.dataset.variant = settings.variant;
  root.dataset.motif = settings.motif;
  const url = new URL(window.location.href);
  url.searchParams.set("v", settings.variant);
  url.searchParams.set("m", settings.motif);
  url.searchParams.delete("p");
  window.history.replaceState(null, "", url);
}

export function VariantPanel() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const { variant = "a", motif = "topo" } = document.documentElement.dataset;
    setSettings({ variant, motif });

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
            onClick={() => update({ ...settings, variant: direction.id })}
          >
            {direction.label}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Motif</legend>
        {MOTIFS.map((motif) => (
          <button
            key={motif}
            type="button"
            aria-pressed={settings.motif === motif}
            onClick={() => update({ ...settings, motif })}
          >
            {MOTIF_LABELS[motif]}
          </button>
        ))}
      </fieldset>
      <p>⌘G / Ctrl+G : masquer</p>
    </aside>
  );
}
