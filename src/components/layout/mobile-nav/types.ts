export type NavEntry = { id: string; label: string };

export type NavLanguage = {
  href: string;
  locale: string;
  code: string;
  name: string;
};

export type NavLabels = {
  menu: string;
  close: string;
  contents: string;
  previous: string;
  next: string;
  top: string;
};

// Where the reader is, and how to send them elsewhere. Shared by the variants.
export type NavPosition = {
  sections: NavEntry[];
  steps: NavEntry[];
  // Id of the section in view, and of the step when it is the projects.
  section: string | null;
  step: string | null;
  // Label of the step in view, or of the section.
  title: string;
  go: (id: string) => void;
};

export type VariantProps = {
  name: string;
  stepsLabel: string;
  language: NavLanguage;
  labels: NavLabels;
  position: NavPosition;
};
