import type { NavLabels } from "./types";

// TEMPORARY: the labels move to messages/ once a variant is chosen.
export const LAB_LABELS: Record<"fr" | "en", NavLabels> = {
  fr: {
    menu: "Menu",
    close: "Fermer",
    contents: "Sommaire",
    previous: "Étape précédente",
    next: "Étape suivante",
    top: "Haut de page",
  },
  en: {
    menu: "Menu",
    close: "Close",
    contents: "Contents",
    previous: "Previous step",
    next: "Next step",
    top: "Back to top",
  },
};
