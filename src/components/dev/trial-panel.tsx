"use client";

import { useEffect, useState } from "react";
import {
  DEFAULTS,
  type Settings,
  settings,
} from "@/components/graphics/settings";

// Development only: the settings of the relief and the second background, kept
// in the browser, copied as JSON. ⌘G hides the panel.
const FONDS = {
  actuel: "Actuel",
  azur: "Azur",
  pervenche: "Pervenche",
  lavande: "Lavande",
  poudre: "Poudré",
};

const COLORS = {
  Marine: "var(--color-ink)",
  Bleu: "var(--color-muted)",
  Corail: "var(--color-accent)",
};

type Key = keyof Settings;
type Range = {
  key: Key;
  label: string;
  min: number;
  max: number;
  step: number;
};
type Control = Range | { key: "thinColor" | "thickColor"; label: string };

const GROUPS: Record<string, Control[]> = {
  "Lignes fines": [
    { key: "thinColor", label: "Couleur" },
    { key: "thinOpacity", label: "Opacité", min: 0, max: 1, step: 0.02 },
    { key: "thinWeight", label: "Épaisseur", min: 0.25, max: 4, step: 0.25 },
  ],
  "Lignes maîtresses": [
    { key: "thickColor", label: "Couleur" },
    { key: "thickOpacity", label: "Opacité", min: 0, max: 1, step: 0.02 },
    { key: "thickWeight", label: "Épaisseur", min: 0.25, max: 6, step: 0.25 },
    { key: "thickEvery", label: "Une sur…", min: 1, max: 12, step: 1 },
  ],
  Relief: [
    { key: "levels", label: "Nombre de lignes", min: 6, max: 80, step: 1 },
    { key: "speed", label: "Vitesse", min: 0, max: 0.2, step: 0.005 },
    { key: "scale", label: "Finesse du dessin", min: 0.3, max: 3, step: 0.05 },
    {
      key: "largeWaves",
      label: "Grandes formes",
      min: 0,
      max: 1.5,
      step: 0.05,
    },
    {
      key: "mediumWaves",
      label: "Formes moyennes",
      min: 0,
      max: 1,
      step: 0.02,
    },
    {
      key: "smallWaves",
      label: "Petits détails",
      min: 0,
      max: 0.5,
      step: 0.01,
    },
    {
      key: "hillHeight",
      label: "Hauteur du sommet",
      min: 0,
      max: 2,
      step: 0.05,
    },
    { key: "hillSlope", label: "Pente", min: 0, max: 5, step: 0.1 },
  ],
  Souris: [
    { key: "riseHeight", label: "Amplitude", min: -1, max: 1, step: 0.02 },
    { key: "riseRadius", label: "Rayon", min: 40, max: 500, step: 10 },
    { key: "followTime", label: "Retard (ms)", min: 20, max: 1000, step: 20 },
    {
      key: "presenceTime",
      label: "Apparition (ms)",
      min: 50,
      max: 2000,
      step: 50,
    },
  ],
  "Place dans le hero": [
    {
      key: "portraitX",
      label: "Sommet, horizontal",
      min: 0,
      max: 1,
      step: 0.02,
    },
    { key: "portraitY", label: "Sommet, vertical", min: 0, max: 1, step: 0.02 },
    {
      key: "portraitSolid",
      label: "Zone nette (%)",
      min: 0,
      max: 100,
      step: 1,
    },
  ],
  "Place au contact": [
    {
      key: "contactX",
      label: "Sommet, horizontal",
      min: 0,
      max: 1,
      step: 0.02,
    },
    { key: "contactY", label: "Sommet, vertical", min: 0, max: 1, step: 0.02 },
    {
      key: "contactSolid",
      label: "Zone nette (%)",
      min: 0,
      max: 100,
      step: 1,
    },
  ],
};

const STORAGE_KEY = "relief-trial";

type Trial = { fond: string; values: Settings };

function readTrial(): Trial {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      fond: stored.fond ?? "actuel",
      values: { ...DEFAULTS, ...stored.values },
    };
  } catch {
    return { fond: "actuel", values: { ...DEFAULTS } };
  }
}

export function TrialPanel() {
  const [trial, setTrial] = useState<Trial | null>(null);
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTrial(readTrial());
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "g") return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!trial) return;
    Object.assign(settings, trial.values);
    document.documentElement.dataset.fond = trial.fond;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trial));
    setCopied(false);
  }, [trial]);

  if (!trial) return null;
  const { fond, values } = trial;

  const change = (key: Key, value: string | number) =>
    setTrial({ fond, values: { ...values, [key]: value } });

  const copy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(trial, null, 2));
    setCopied(true);
  };

  return (
    <>
      <style>{`
        .motif-portrait { --motif-x: ${values.portraitX}; --motif-y: ${values.portraitY}; --motif-solid: ${values.portraitSolid}%; }
        .motif-contact { --motif-x: ${values.contactX}; --motif-y: ${values.contactY}; --motif-solid: ${values.contactSolid}%; }
      `}</style>
      {open && (
        <aside className="fixed right-4 bottom-4 z-70 grid max-h-[85svh] w-80 gap-3 overflow-y-auto overscroll-contain rounded-lg border border-rule bg-cream p-4 text-sm shadow-lg">
          <div className="sticky -top-4 z-1 -m-4 mb-0 flex gap-2 border-b border-rule bg-cream p-4">
            <button
              type="button"
              className="grow cursor-pointer rounded-md bg-ink px-3 py-1 text-cream"
              onClick={copy}
            >
              {copied ? "Copié" : "Copier les valeurs"}
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-md border border-rule px-3 py-1"
              onClick={() => setTrial({ fond, values: { ...DEFAULTS } })}
            >
              Remettre à zéro
            </button>
          </div>
          <fieldset className="flex flex-wrap gap-1">
            <legend className="font-medium">Deuxième fond</legend>
            {Object.entries(FONDS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className="cursor-pointer rounded-md px-2 py-0.5 aria-pressed:bg-ink aria-pressed:text-cream"
                aria-pressed={fond === key}
                onClick={() => setTrial({ fond: key, values })}
              >
                {label}
              </button>
            ))}
          </fieldset>
          {Object.entries(GROUPS).map(([title, controls]) => (
            <details key={title} open={!title.startsWith("Place")}>
              <summary className="cursor-pointer font-medium">{title}</summary>
              {controls.map((control) =>
                "min" in control ? (
                  <label
                    key={control.key}
                    className="grid grid-cols-[1fr_auto] gap-x-2"
                  >
                    <span className="text-muted">{control.label}</span>
                    <output>{values[control.key]}</output>
                    <input
                      type="range"
                      className="col-span-2"
                      min={control.min}
                      max={control.max}
                      step={control.step}
                      value={values[control.key]}
                      onChange={(event) =>
                        change(control.key, event.target.valueAsNumber)
                      }
                    />
                  </label>
                ) : (
                  <div key={control.key} className="flex items-center gap-1">
                    {Object.entries(COLORS).map(([label, color]) => (
                      <button
                        key={label}
                        type="button"
                        className="cursor-pointer rounded-md px-2 py-0.5 aria-pressed:bg-ink aria-pressed:text-cream"
                        aria-pressed={values[control.key] === color}
                        onClick={() => change(control.key, color)}
                      >
                        {label}
                      </button>
                    ))}
                    <input
                      type="color"
                      aria-label="Autre couleur"
                      className="ml-auto"
                      value={
                        values[control.key].startsWith("#")
                          ? values[control.key]
                          : "#8899cc"
                      }
                      onChange={(event) =>
                        change(control.key, event.target.value)
                      }
                    />
                  </div>
                ),
              )}
            </details>
          ))}
        </aside>
      )}
    </>
  );
}
